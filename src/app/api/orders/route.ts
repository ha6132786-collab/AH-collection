import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Order from "@/models/Order";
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

    if (!customerName || !customerEmail || !customerPhone || !shippingAddress || !items || !totalAmount) {
      return errorResponse("Please provide all required fields", 400);
    }

    const newOrder = await Order.create({
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      items,
      totalAmount,
      paymentMethod,
    });

    // ✅ Customer ko order confirmation email
    await sendOrderConfirmationEmail(customerEmail, customerName, {
      orderId: newOrder._id.toString(),
      items: items,
      totalAmount: totalAmount,
      shippingAddress: shippingAddress,
      paymentMethod: paymentMethod || "Cash on Delivery",
    });

    // ✅ Admin ko new order notification email
    await sendAdminOrderNotification({
      orderId: newOrder._id.toString(),
      customerName,
      customerEmail,
      customerPhone,
      items,
      totalAmount,
      shippingAddress,
      paymentMethod: paymentMethod || "Cash on Delivery",
    });

    return successResponse(newOrder, "Order placed successfully", 201);
  } catch (error: any) {
    return errorResponse("Failed to place order", 500, error.message);
  }
}