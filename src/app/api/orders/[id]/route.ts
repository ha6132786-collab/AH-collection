import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Order from "@/models/Order";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

// GET: Single order ki details (Sirf Admin)
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const { id } = await params;
    const order = await Order.findById(id);
    if (!order) return errorResponse("Order not found", 404);
    return successResponse(order, "Order fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch order", 500, error.message);
  }
}

// PUT: Order status update karna (Sirf Admin)
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const { id } = await params;
    const body = await req.json();
    const { status } = body;

    if (!["pending", "processing", "shipped", "delivered", "cancelled"].includes(status)) {
      return errorResponse("Invalid status", 400);
    }

    const updatedOrder = await Order.findByIdAndUpdate(id, { status }, { new: true });
    if (!updatedOrder) return errorResponse("Order not found", 404);
    return successResponse(updatedOrder, "Order status updated successfully");
  } catch (error: any) {
    return errorResponse("Failed to update order", 500, error.message);
  }
}