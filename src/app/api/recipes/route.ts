import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";

// TODO(recipes): implement GET/POST per US stories in spec section 7.
export async function GET() {
  await connectDB();
  return NextResponse.json({ message: "recipes endpoint - not yet implemented" });
}
