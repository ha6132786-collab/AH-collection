import { NextRequest } from "next/server";
import { connectToDatabase } from "@/lib/db";
import Contact from "@/models/Contact";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

// GET: Fetch all contact messages (Admin Only)
export async function GET(req: NextRequest) {
  // 1. Verify Admin
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();

    // 2. Fetch all messages, sorted by latest first
    const messages = await Contact.find({}).sort({ createdAt: -1 });

    return successResponse(messages, "Messages fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch messages", 500, error.message);
  }
}

// PUT: Mark message as read (Admin Only)
export async function PUT(req: NextRequest) {
  // 1. Verify Admin
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const body = await req.json();
    const { messageId } = body;

    if (!messageId) {
      return errorResponse("Message ID is required", 400);
    }

    const updatedMessage = await Contact.findByIdAndUpdate(
      messageId,
      { isRead: true },
      { new: true }
    );

    if (!updatedMessage) {
      return errorResponse("Message not found", 404);
    }

    return successResponse(updatedMessage, "Message marked as read");
  } catch (error: any) {
    return errorResponse("Failed to update message", 500, error.message);
  }
}