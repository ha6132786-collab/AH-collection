import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import crypto from "crypto";
import { sendPasswordResetEmail } from "@/lib/mailer";

export async function POST(req: Request) {
  console.log("📧 [FORGOT-PASSWORD] API called");
  
  try {
    await connectToDatabase();
    const { email } = await req.json();

    if (!email) return errorResponse("Email is required", 400);

    console.log("📧 [FORGOT-PASSWORD] Looking for user:", email);
    const user = await User.findOne({ email });
    
    if (!user) {
      console.log("📧 [FORGOT-PASSWORD] User not found (security: same response)");
      return successResponse(
        null, 
        "If an account with that email exists, a password reset link has been sent."
      );
    }

    console.log("📧 [FORGOT-PASSWORD] User found:", user.email);

    const resetToken = crypto.randomBytes(20).toString("hex");

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
    await user.save();

    const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/account/reset-password?token=${resetToken}`;
    console.log("📧 [FORGOT-PASSWORD] Reset URL:", resetUrl);

    await sendPasswordResetEmail(email, resetUrl);

    return successResponse(
      null, 
      "If an account with that email exists, a password reset link has been sent."
    );
  } catch (error: any) {
    console.error("❌ [FORGOT-PASSWORD] Error:", error);
    return errorResponse("Failed to process request", 500, error.message);
  }
}