import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Category from "@/models/Category";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

// GET: Fetch single category (Public)
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await connectToDatabase();
    const { id } = await params;
    
    const category = await Category.findById(id);
    
    if (!category) {
      return errorResponse("Category not found", 404);
    }
    
    return successResponse(category, "Category fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch category", 500, error.message);
  }
}

// PUT: Update a category (Admin Only)
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const { id } = await params;
    const body = await req.json();
    const { name, description, image, isActive } = body;

    const updateData: any = { description, image, isActive };
    
    if (name) {
      updateData.name = name;
      updateData.slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");
    }

    const updatedCategory = await Category.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedCategory) {
      return errorResponse("Category not found", 404);
    }

    return successResponse(updatedCategory, "Category updated successfully");
  } catch (error: any) {
    return errorResponse("Failed to update category", 500, error.message);
  }
}

// DELETE: Delete a category (Admin Only)
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const { id } = await params;

    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
      return errorResponse("Category not found", 404);
    }

    return successResponse(null, "Category deleted successfully");
  } catch (error: any) {
    return errorResponse("Failed to delete category", 500, error.message);
  }
}