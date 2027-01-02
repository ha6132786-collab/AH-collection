import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Category from "@/models/Category";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

// GET: Public ko sirf Active, admin ko saari categories
export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const auth = await protectAdmin(req);
    const filter = auth.error ? { isActive: { $ne: false } } : {};
    const categories = await Category.find(filter).sort({ createdAt: -1 });
    return successResponse(categories, "Categories fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch categories", 500, error.message);
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await protectAdmin(req);
    if (auth.error) return auth.error;

    await connectToDatabase();
    const { name, description, image, isActive } = await req.json();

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
      isActive: typeof isActive === "boolean" ? isActive : true,
    });

    return successResponse(newCategory, "Category created successfully", 201);
  } catch (error: any) {
    console.error("CATEGORY POST ERROR:", error);
    return errorResponse("Failed to create category", 500, error.message);
  }
}