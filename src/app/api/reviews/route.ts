import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Review from "@/models/Review";
import { successResponse, errorResponse } from "@/lib/apiResponse";

// GET: Fetch all reviews for a specific product
export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");

    if (!productId) {
      return errorResponse("Product ID is required", 400);
    }

    const reviews = await Review.find({ productId }).sort({ createdAt: -1 });
    return successResponse(reviews, "Reviews fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch reviews", 500, error.message);
  }
}

// POST: Submit a new review
export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { productId, customerName, rating, comment } = body;

    if (!productId || !customerName || !rating || !comment) {
      return errorResponse("Please provide all required fields", 400);
    }

    const newReview = await Review.create({
      productId,
      customerName,
      rating,
      comment,
    });

    return successResponse(newReview, "Review submitted successfully", 201);
  } catch (error: any) {
    return errorResponse("Failed to submit review", 500, error.message);
  }
}