import crypto from "crypto";
import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { sendPasswordResetEmail } from "@/lib/mailer";

const MESSAGE = "If this is an admin email, a reset link has been sent.";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const { email } = await req.json();
    if (typeof email !== "string" || !email) return errorResponse("Email is required", 400);

    const user = await User.findOne({ email: email.trim().toLowerCase(), role: "admin" });

    if (user) {
      const token = crypto.randomBytes(32).toString("hex");
      user.resetPasswordToken = crypto.createHash("sha256").update(token).digest("hex");
      user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
      await user.save();

      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
      await sendPasswordResetEmail(user.email, `${baseUrl}/admin/reset-password?token=${token}`);
    }

    return successResponse(null, MESSAGE);
  } catch (error) {
    console.error("ADMIN_FORGOT_PASSWORD_ERROR:", error);
    return errorResponse("Failed to process request", 500);
  }
}