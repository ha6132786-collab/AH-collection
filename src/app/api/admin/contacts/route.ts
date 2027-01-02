import { NextRequest } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/db";
import Contact from "@/models/Contact";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { protectAdmin } from "@/lib/auth";

// POST: Naya message receive karna (Public)
export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const { firstName, lastName, phone, email, message } = await req.json();

    if (!firstName || !lastName || !phone || !email || !message) {
      return errorResponse("Please provide all required fields", 400);
    }

    const newContact = await Contact.create({ firstName, lastName, phone, email, message });
    return successResponse(newContact, "Message sent successfully", 201);
  } catch (error: any) {
    return errorResponse("Failed to send message", 500, error.message);
  }
}

// GET: Saare messages (Sirf Admin)
export async function GET(req: NextRequest) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const messages = await Contact.find({}).sort({ createdAt: -1 });
    return successResponse(messages, "Messages fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch messages", 500, error.message);
  }
}

// PUT: Message ko read mark karna (Sirf Admin)
export async function PUT(req: NextRequest) {
  const auth = await protectAdmin(req);
  if (auth.error) return auth.error;

  try {
    await connectToDatabase();
    const { messageId } = await req.json();
    if (typeof messageId !== "string" || !mongoose.isValidObjectId(messageId)) {
      return errorResponse("Invalid message id", 400);
    }

    // strict: false, taake model mein isRead na ho to bhi save ho
    const updated = await Contact.findByIdAndUpdate(messageId, { isRead: true }, { new: true, strict: false });
    if (!updated) return errorResponse("Message not found", 404);

    return successResponse(updated, "Message marked as read");
  } catch (error: any) {
    return errorResponse("Failed to update message", 500, error.message);
  }
}