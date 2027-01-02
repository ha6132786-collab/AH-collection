import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import crypto from "crypto";
import { sendPasswordResetEmail } from "@/lib/mailer";

const MESSAGE = "If an account with that email exists, a password reset link has been sent.";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const { email } = await req.json();

    if (typeof email !== "string" || !email) return errorResponse("Email is required", 400);

    const user = await User.findOne({ email });
    if (!user) return successResponse(null, MESSAGE);

    const resetToken = crypto.randomBytes(20).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/account/reset-password?token=${resetToken}`;
    await sendPasswordResetEmail(email, resetUrl);

    return successResponse(null, MESSAGE);
  } catch (error) {
    console.error("FORGOT_PASSWORD_ERROR:", error);
    return errorResponse("Failed to process request", 500);
  }
}