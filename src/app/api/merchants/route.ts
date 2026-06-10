import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

// GET /api/merchants — list all merchants
export async function GET() {
  try {
    const merchants = await prisma.merchant.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ success: true, data: merchants });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch merchants" },
      { status: 500 }
    );
  }
}

// POST /api/merchants — create a new merchant
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, category, location, email } = body as {
      name?: string;
      category?: string;
      location?: string;
      email?: string;
    };

    if (!name || !category || !location || !email) {
      return NextResponse.json(
        {
          success: false,
          error: "name, category, location and email are required",
        },
        { status: 400 }
      );
    }

    const merchant = await prisma.merchant.create({
      data: { name, category, location, email },
    });

    return NextResponse.json({ success: true, data: merchant }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create merchant";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
