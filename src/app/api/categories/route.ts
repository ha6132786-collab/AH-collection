import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Category from "@/models/Category";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

export async function GET() {
  try {
    await connectToDatabase();
    const categories = await Category.find({}).sort({ createdAt: -1 });
    return successResponse(categories, "Categories fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch categories", 500, error.message);
  }
}

export async function POST(req: NextRequest) {
  try {
    // 1. Check Auth
    const auth = await protectAdmin(req);
    if (auth.error) return auth.error;

    // 2. Create Category
    await connectToDatabase();
    const body = await req.json();
    const { name, description, image } = body;

    if (!name) {
      return errorResponse("Category name is required", 400);
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

    const existingCategory = await Category.findOne({ $or: [{ name }, { slug }] });
    if (existingCategory) {
      return errorResponse("Category with this name already exists", 400);
    }

    const newCategory = await Category.create({
      name,
      slug,
      description,
      image,
    });

    return successResponse(newCategory, "Category created successfully", 201);
  } catch (error: any) {
    console.error("CATEGORY POST ERROR:", error); // Ye error terminal mein print karega
    return errorResponse("Failed to create category", 500, error.message);
  }
}