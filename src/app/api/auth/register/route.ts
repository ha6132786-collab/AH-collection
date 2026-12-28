import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/User";
import { connectToDatabase } from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/apiResponse";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { name, email, password, phone, address } = body;

    // Validation
    if (!name || !email || !password) {
      return errorResponse("Name, email, and password are required", 400);
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return errorResponse("User already exists with this email", 400);
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user with phone and address
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone: phone || "",
      address: address || {},
    });

    // Don't send password in response
    const userResponse = {
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      phone: newUser.phone,
      address: newUser.address,
    };

    return successResponse(userResponse, "User registered successfully", 201);
  } catch (error: any) {
    return errorResponse("Registration failed", 500, error.message);
  }
}