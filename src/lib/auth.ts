import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";
import { errorResponse } from "./apiResponse";

export async function protectAdmin(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return { error: errorResponse("Not authorized, no token provided", 401) };
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
    
    if (decoded.role !== "admin") {
      return { error: errorResponse("Not authorized as an admin", 403) };
    }

    return { user: decoded };
  } catch (error: any) {
    return { error: errorResponse("Not authorized, invalid token", 401) };
  }
}