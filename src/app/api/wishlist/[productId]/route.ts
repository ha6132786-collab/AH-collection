import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import jwt from "jsonwebtoken";

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ productId: string }> }) {
  try {
    // 1. Token se userId nikaalein
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse("Not authorized", 401);
    }
    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const userId = decoded.userId;

    await connectToDatabase();
    const { productId } = await params;

    if (!productId) {
      return errorResponse("Product ID is required", 400);
    }

    // 2. MongoDB $pull operator se wishlist se product remove karein
    const result = await User.updateOne(
      { _id: userId },
      { $pull: { wishlist: productId } }
    );

    if (result.modifiedCount === 0) {
      // Iska matlab product pehle se wishlist mein nahi tha ya user nahi mila
      return errorResponse("Product not found in wishlist", 404);
    }

    return successResponse(null, "Removed from wishlist");
  } catch (error: any) {
    console.error("WISHLIST DELETE ERROR:", error);
    return errorResponse("Failed to remove from wishlist", 500, error.message);
  }
}