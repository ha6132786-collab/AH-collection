import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";

export async function GET() {
  try {
    await connectToDatabase();
    return NextResponse.json({ 
      success: true, 
      message: "MongoDB connected successfully!" 
    });
  } catch (error: any) {
    return NextResponse.json({ 
      success: false, 
      message: "Database connection failed", 
      error: error.message 
    }, { status: 500 });
  }
}