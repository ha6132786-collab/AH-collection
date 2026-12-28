import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  try {
    // 1. Token Verify karein
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return errorResponse("Not authorized, no token provided", 401);
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    const userId = decoded.userId;

    // 2. Request Body se passwords nikaalein
    const body = await req.json();
    const { currentPassword, newPassword } = body;

    if (!currentPassword || !newPassword) {
      return errorResponse("Please provide current and new password", 400);
    }

    await connectToDatabase();

    // 3. Database se User dhoondein
    const user = await User.findById(userId);
    if (!user) {
      return errorResponse("User not found", 404);
    }

    // 4. Current Password check karein (bcrypt.compare)
    const isPasswordMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordMatch) {
      return errorResponse("Current password is incorrect", 400);
    }

    // 5. Naya Password hash karein
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    // 6. Database mein update karein
    user.password = hashedPassword;
    await user.save();

    return successResponse(null, "Password changed successfully");
    
  } catch (error: any) {
    return errorResponse("Failed to change password", 500, error.message);
  }
}