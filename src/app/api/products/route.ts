import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Product from "@/models/Product";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const categoryParam = searchParams.get("category");
    const search = searchParams.get("search");

    let query: any = {};

    // 1. Category Filter (Case-insensitive & URL-friendly)
    if (categoryParam) {
      // URL mein dashes (-) hain, unhe spaces mein badlein taake database se match ho
      // e.g., "2pc-unstitched-lawn" -> "2pc unstitched lawn"
      const normalizedCategory = categoryParam.replace(/-/g, " ");
      
      // Case-insensitive match ke liye regex use karein
      query.category = { $regex: new RegExp(`^${normalizedCategory}$`, "i") };
    }

    // 2. Search Filter (name ya category mein)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }

    const products = await Product.find(query).sort({ createdAt: -1 });
    return successResponse(products, "Products fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch products", 500, error.message);
  }
}

// POST wala function yahan waisa hi rahega (jo aapke paas pehle se hai)
export async function POST(req: NextRequest) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const body = await req.json();
    const { name, description, longDescription, price, compareAtPrice, images, category, fabric, work, inStock } = body;

    if (!name || !description || !price || !category) {
      return errorResponse("Name, description, price, and category are required", 400);
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

    const existingProduct = await Product.findOne({ slug });
    if (existingProduct) {
      return errorResponse("Product with this name already exists", 400);
    }

    const newProduct = await Product.create({
      name, slug, description, longDescription, price, compareAtPrice, images, category, fabric, work, inStock
    });

    return successResponse(newProduct, "Product created successfully", 201);
  } catch (error: any) {
    return errorResponse("Failed to create product", 500, error.message);
  }
}