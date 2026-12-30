import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Review from "@/models/Review";
import Product from "@/models/Product";
import { successResponse, errorResponse } from "@/lib/apiResponse";

// GET: Fetch reviews
// - ?productId=xyz  → us product ke saare reviews
// - productId nahi  → latest reviews (saare products ke across, Home/About page ke liye)
export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");
    const limit = searchParams.get("limit");

    // Case 1: Product-specific reviews
    if (productId) {
      const reviews = await Review.find({ productId }).sort({ createdAt: -1 });
      return successResponse(reviews, "Reviews fetched successfully");
    }

    // Case 2: Latest reviews across all products (Home/About page)
    const query = Review.find({}).sort({ createdAt: -1 });
    if (limit) query.limit(Number(limit));

    const reviews = await query;

    // Har review ke saath product ka name aur slug bhi attach karein
    const enrichedReviews = await Promise.all(
      reviews.map(async (review) => {
        const product = await Product.findById(review.productId).select("name slug");
        return {
          ...review.toObject(),
          productName: product?.name || "Product",
          productSlug: product?.slug || "",
        };
      })
    );

    return successResponse(enrichedReviews, "Latest reviews fetched successfully");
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