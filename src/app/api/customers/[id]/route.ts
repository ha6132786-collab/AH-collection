import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  // 1. Check Admin Auth
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const { id } = await params;
    const body = await req.json();
    const { isBlocked } = body;

    if (typeof isBlocked !== "boolean") {
      return errorResponse("isBlocked field must be true or false", 400);
    }

    const user = await User.findById(id);
    if (!user) return errorResponse("Customer not found", 404);

    // Admin ko block nahi kar sakte
    if (user.role === "admin") {
      return errorResponse("Cannot block an admin account", 403);
    }

    user.isBlocked = isBlocked;
    await user.save();

    return successResponse(
      { isBlocked: user.isBlocked },
      isBlocked ? "Customer blocked successfully" : "Customer unblocked successfully"
    );
  } catch (error: any) {
    return errorResponse("Failed to update customer status", 500, error.message);
  }
}