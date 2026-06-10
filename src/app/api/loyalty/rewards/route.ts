import { mockRewards } from "@/lib/mock-data";
import { NextResponse } from "next/server";

export async function GET() {
  // In production: query Aurora PostgreSQL rewards table
  return NextResponse.json({
    success: true,
    data: mockRewards.filter((r) => r.isActive),
  });
}
