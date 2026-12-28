import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");

    if (!token) return errorResponse("Token is required", 400);

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return errorResponse("Password reset token is invalid or has expired", 400);
    }

    return successResponse({ email: user.email }, "Token is valid");
  } catch (error: any) {
    return errorResponse("Failed to verify token", 500, error.message);
  }
}