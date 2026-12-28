import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import cloudinary from "@/lib/cloudinary";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

export async function POST(req: NextRequest) {
  // 1. Check Admin Auth
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return errorResponse("No file uploaded", 400);
    }

    // 2. File ko Buffer mein convert karein
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // 3. Cloudinary par upload karein
    const result = await new Promise<any>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            folder: "ah-collection/products",
            resource_type: "image",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        )
        .end(buffer);
    });

    // 4. Secure URL return karein
    return successResponse(
      { url: result.secure_url, publicId: result.public_id },
      "Image uploaded successfully"
    );
  } catch (error: any) {
    console.error("UPLOAD ERROR:", error);
    return errorResponse("Failed to upload image", 500, error.message);
  }
}