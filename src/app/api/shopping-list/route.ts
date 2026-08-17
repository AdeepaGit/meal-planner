import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

// TODO(shopping-list): implement GET/POST per US stories in spec section 7.
export async function GET() {
  await connectDB();
  return NextResponse.json({ message: "shopping-list endpoint - not yet implemented" });
}
