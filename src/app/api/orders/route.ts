import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";
import { sendOrderConfirmationEmail, sendAdminOrderNotification } from "@/lib/mailer";

// GET: Saare orders fetch karna (Sirf Admin)
export async function GET(req: NextRequest) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const orders = await Order.find({}).sort({ createdAt: -1 });
    return successResponse(orders, "Orders fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch orders", 500, error.message);
  }
}

// POST: Naya Order place karna (Checkout)
export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { customerName, customerEmail, customerPhone, shippingAddress, items, totalAmount, paymentMethod } = body;

    if (!customerName || !customerEmail || !customerPhone || !shippingAddress || !Array.isArray(items) || items.length === 0) {
      return errorResponse("Please provide all required fields", 400);
    }

    // Har item ki ID aur quantity check karein
    const validItems = items.every(
      (item: any) =>
        mongoose.isValidObjectId(item?.productId) &&
        Number.isInteger(item?.quantity) &&
        item.quantity > 0
    );
    if (!validItems) {
      return errorResponse("Invalid cart items. Please add the products again.", 400);
    }

    // Asal products database se lein
    const products = await Product.find({ _id: { $in: items.map((item: any) => item.productId) } });
    const productMap = new Map(products.map((p: any) => [p._id.toString(), p]));

    const orderItems = [];
    for (const item of items) {
      const product: any = productMap.get(String(item.productId));
      if (!product) {
        return errorResponse("A product in your cart is no longer available. Please remove it and try again.", 400);
      }
      if (product.inStock === false) {
        return errorResponse(`${product.name} is out of stock. Please remove it from your cart.`, 400);
      }
      orderItems.push({
        productId: item.productId,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
        image: product.images[0],
      });
    }

    // Total server par calculate hota hai (shipping free)
    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    // Cart mein purani price ho to customer ko batayein
    if (Number(totalAmount) !== total) {
      return errorResponse("Prices have changed. Please remove the items from your cart and add them again.", 409);
    }

    const newOrder = await Order.create({
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items: orderItems,
      totalAmount: total,
      paymentMethod,
    });

    // Email fail ho to bhi order successful rahe (warna customer dobara order karega)
    try {
      await sendOrderConfirmationEmail(customerEmail, customerName, {
        orderId: newOrder._id.toString(),
        items: orderItems,
        totalAmount: total,
        shippingAddress,
        paymentMethod: paymentMethod || "Cash on Delivery",
      });

      await sendAdminOrderNotification({
        orderId: newOrder._id.toString(),
        customerName,
        customerEmail,
        customerPhone,
        items: orderItems,
        totalAmount: total,
        shippingAddress,
        paymentMethod: paymentMethod || "Cash on Delivery",
      });
    } catch (emailError) {
      console.error("Order email failed", emailError);
    }

    return successResponse(newOrder, "Order placed successfully", 201);
  } catch (error: any) {
    return errorResponse("Failed to place order", 500, error.message);
  }
}