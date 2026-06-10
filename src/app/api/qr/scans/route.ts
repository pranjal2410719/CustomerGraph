import { mockQRScanEvents } from "@/lib/mock-data";
import { NextResponse } from "next/server";

export async function GET() {
  // In production: query DynamoDB ScanEvents table
  return NextResponse.json({
    success: true,
    data: mockQRScanEvents,
  });
}
