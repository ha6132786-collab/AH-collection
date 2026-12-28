import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import Order from "@/models/Order";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

// GET: Saare customers fetch karna (Sirf Admin ke liye)
export async function GET(req: NextRequest) {
  // 1. Check Auth
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();

    // 2. Fetch all users with role 'customer'
    const customers = await User.find({ role: "customer" }).select("-password").sort({ createdAt: -1 });

    // 3. Get order count for each customer
    const customersWithOrders = await Promise.all(
      customers.map(async (customer) => {
        const orderCount = await Order.countDocuments({ customerEmail: customer.email });
        return {
          ...customer.toObject(),
          totalOrders: orderCount,
        };
      })
    );

    return successResponse(customersWithOrders, "Customers fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch customers", 500, error.message);
  }
}