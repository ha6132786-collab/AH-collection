import bcrypt from "bcryptjs";
import User from "@/models/User";
import { connectToDatabase } from "@/lib/db";
import { successResponse, errorResponse } from "@/lib/apiResponse";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const { name, email, password, phone, address } = await req.json();

    if (typeof name !== "string" || typeof email !== "string" || typeof password !== "string" || !name || !email) {
      return errorResponse("Name, email, and password are required", 400);
    }
    if (password.length < 6) {
      return errorResponse("Password must be at least 6 characters", 400);
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return errorResponse("User already exists with this email", 400);

    const newUser = await User.create({
      name,
      email,
      password: await bcrypt.hash(password, 10),
      phone: phone || "",
      address: address || {},
    });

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