import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Order from "@/models/Order";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import jwt from "jsonwebtoken";

export async function GET(req: NextRequest) {
  try {
    // 1. Check Auth
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse("Not authorized, no token provided", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const userEmail = decoded.email; 

    if (!userEmail) {
      return errorResponse("User email not found in token", 400);
    }

    await connectToDatabase();

    // 2. Fetch Orders for this customer
    const orders = await Order.find({ customerEmail: userEmail }).sort({ createdAt: -1 });

    // 3. Latest Order ka Address nikaalein (agar order mojood hai)
    let latestAddress = null;
    if (orders.length > 0) {
      latestAddress = orders[0].shippingAddress;
    }

    // 4. Response mein orders aur address dono bhejein
    return successResponse(
      { orders, latestAddress }, 
      "My orders and address fetched successfully"
    );

  } catch (error: any) {
    return errorResponse("Failed to fetch orders", 500, error.message);
  }
}