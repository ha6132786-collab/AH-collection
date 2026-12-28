import { connectToDatabase } from "@/lib/db";
import Contact from "@/models/Contact";
import { successResponse, errorResponse } from "@/lib/apiResponse";
import { NextRequest } from "next/server";

// POST: Naya message receive karna
export async function POST(req: Request) {
  try {
    await connectToDatabase();
    const body = await req.json();
    const { firstName, lastName, phone, email, message } = body;

    if (!firstName || !lastName || !phone || !email || !message) {
      return errorResponse("Please provide all required fields", 400);
    }

    const newContact = await Contact.create({
      firstName,
      lastName,
      phone,
      email,
      message,
    });

    return successResponse(newContact, "Message sent successfully", 201);
  } catch (error: any) {
    return errorResponse("Failed to send message", 500, error.message);
  }
}

// GET: Admin ke liye saare messages dekhna (optional, baad ke liye)
export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();
    const messages = await Contact.find({}).sort({ createdAt: -1 });
    return successResponse(messages, "Messages fetched successfully");
  } catch (error: any) {
    return errorResponse("Failed to fetch messages", 500, error.message);
  }
}