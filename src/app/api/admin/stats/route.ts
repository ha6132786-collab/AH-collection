import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import { successResponse, errorResponse } from "@/lib/apiResponse";

export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { email } = body;

    if (!email) {
      return errorResponse("Email is required", 400);
    }

    const user = await User.findOne({ email });

    if (!user) {
      return errorResponse("User not found. Please register first.", 404);
    }

    user.role = "admin";
    await user.save();

    return successResponse(user, "User promoted to admin successfully");
    
  } catch (error: any) {
    console.error("MAKE_ADMIN_ERROR:", error);
    return errorResponse("Internal Server Error", 500, error.message);
  }
}