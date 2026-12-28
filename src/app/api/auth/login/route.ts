import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "@/models/User";
import { connectToDatabase } from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/apiResponse";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return errorResponse("Please provide email and password", 400);
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return errorResponse("Invalid credentials", 401);
    }

    // Check if blocked
    if (user.isBlocked) {
      return errorResponse("Your account has been blocked. Please contact support.", 403);
    }

    // Check password
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return errorResponse("Invalid credentials", 401);
    }

    // Generate JWT Token
    const token = jwt.sign(
      { userId: user._id, role: user.role, email: user.email },
      process.env.JWT_SECRET!,
      { expiresIn: "7d" }
    );

    // Send full user info
    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      address: user.address,
    };

    return successResponse({ user: userResponse, token }, "Login successful");
  } catch (error: any) {
    return errorResponse("Login failed", 500, error.message);
  }
}