import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Product from "@/models/Product";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

// GET: Single Product by ID (Public - edit page aur frontend ke liye)
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    const product = await Product.findById(id);
    
    if (!product) {
      return errorResponse("Product not found", 404);
    }
    
    return successResponse(product, "Product fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch product", 500, error.message);
  }
}

// PUT: Update product (Admin Only)
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const { id } = await params;
    const body = await req.json();

    if (body.name) {
      body.slug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });

    if (!updatedProduct) return errorResponse("Product not found", 404);
    return successResponse(updatedProduct, "Product updated successfully");
  } catch (error: any) {
    return errorResponse("Failed to update product", 500, error.message);
  }
}

// DELETE: Delete product (Admin Only)
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const { id } = await params;
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) return errorResponse("Product not found", 404);
    return successResponse(null, "Product deleted successfully");
  } catch (error: any) {
    return errorResponse("Failed to delete product", 500, error.message);
  }
}