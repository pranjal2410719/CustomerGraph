import { getCustomerTimeline } from "@/lib/dynamo";
import { NextResponse } from "next/server";

// GET /api/customers/[id]/timeline — customer activity timeline from DynamoDB
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Customer ID is required" },
        { status: 400 }
      );
    }

    const events = await getCustomerTimeline(id);

    return NextResponse.json({ success: true, data: events });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch timeline";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
