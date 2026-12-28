import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import jwt from "jsonwebtoken";

// Helper function: Token se userId nikaalna
const getUserIdFromToken = (req: NextRequest) => {
  const authHeader = req.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  
  try {
    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    return decoded.userId;
  } catch (error) {
    return null;
  }
};

// GET: Wishlist ke saare products fetch karna
export async function GET(req: NextRequest) {
  try {
    const userId = getUserIdFromToken(req);
    if (!userId) return errorResponse("Not authorized", 401);

    await connectToDatabase();
    const user = await User.findById(userId).populate("wishlist");
    
    if (!user) return errorResponse("User not found", 404);

    return successResponse(user.wishlist || [], "Wishlist fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch wishlist", 500, error.message);
  }
}

// POST: Wishlist mein product add karna
export async function POST(req: NextRequest) {
  try {
    const userId = getUserIdFromToken(req);
    if (!userId) return errorResponse("Not authorized", 401);

    await connectToDatabase();
    const { productId } = await req.json();

    if (!productId) return errorResponse("Product ID is required", 400);

    const user = await User.findById(userId);
    if (!user) return errorResponse("User not found", 404);

    // Agar wishlist undefined hai, toh initialize karein
    if (!user.wishlist) {
      user.wishlist = [];
    }

    // Check karein ke product pehle se wishlist mein toh nahi
    const isAlreadyInWishlist = user.wishlist.some(
      (id: any) => id.toString() === productId
    );

    if (isAlreadyInWishlist) {
      return errorResponse("Product already in wishlist", 400);
    }

    user.wishlist.push(productId);
    await user.save();

    return successResponse(null, "Added to wishlist");
  } catch (error: any) {
    console.error("WISHLIST POST ERROR:", error);
    return errorResponse("Failed to add to wishlist", 500, error.message);
  }
}