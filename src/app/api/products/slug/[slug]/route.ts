import { connectToDatabase } from "@/lib/db";
import Product from "@/models/Product";
import { successResponse, errorResponse } from "@/lib/apiResponse";

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    await connectToDatabase();
    const { slug } = await params;
    
    const product = await Product.findOne({ slug });
    
    if (!product) {
      return errorResponse("Product not found", 404);
    }
    
    return successResponse(product, "Product fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch product", 500, error.message);
  }
}