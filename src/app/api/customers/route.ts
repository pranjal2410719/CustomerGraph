import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

const DEMO_MERCHANT_ID = process.env.NEXT_PUBLIC_DEFAULT_MERCHANT_ID ?? "merch_001";

// GET /api/customers — paginated, searchable customer list from Aurora
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q") ?? undefined;
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
    const limit = Math.min(100, parseInt(searchParams.get("limit") ?? "20"));
    const skip = (page - 1) * limit;

    const where = {
      merchantId: DEMO_MERCHANT_ID,
      ...(query
        ? {
            OR: [
              { name: { contains: query, mode: "insensitive" as const } },
              { email: { contains: query, mode: "insensitive" as const } },
              { phone: { contains: query } },
            ],
          }
        : {}),
    };

    const [customers, total] = await Promise.all([
      prisma.customer.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
        include: { loyaltyBalance: true },
      }),
      prisma.customer.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: customers,
      meta: {
        page,
        pageSize: limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch customers" },
      { status: 500 }
    );
  }
}

// POST /api/customers — create customer manually (separate from claim flow)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone } = body as {
      name?: string;
      email?: string;
      phone?: string;
    };

    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: "name and email are required" },
        { status: 400 }
      );
    }

    const customer = await prisma.customer.upsert({
      where: {
        email_merchantId: {
          email,
          merchantId: DEMO_MERCHANT_ID,
        },
      },
      create: {
        merchantId: DEMO_MERCHANT_ID,
        name,
        email,
        phone,
        points: 0,
      },
      update: { name, ...(phone ? { phone } : {}) },
    });

    return NextResponse.json({ success: true, data: customer }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create customer";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
