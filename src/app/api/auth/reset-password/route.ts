import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const { token, newPassword } = await req.json();

    if (typeof token !== "string" || typeof newPassword !== "string" || !token || newPassword.length < 6) {
      return errorResponse("A valid token and a password of at least 6 characters are required", 400);
    }

    const user = await User.findOne({ resetPasswordToken: token, resetPasswordExpires: { $gt: Date.now() } });
    if (!user) return errorResponse("Password reset token is invalid or has expired", 400);

    user.password = await bcrypt.hash(newPassword, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    return successResponse(null, "Password has been reset successfully");
  } catch (error) {
    console.error("RESET_PASSWORD_ERROR:", error);
    return errorResponse("Failed to reset password", 500);
  }
}