import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

const DEMO_MERCHANT_ID = process.env.NEXT_PUBLIC_DEFAULT_MERCHANT_ID ?? "merch_001";

// GET /api/transactions — paginated transaction history
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const customerId = searchParams.get("customerId") ?? undefined;
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
    const limit = Math.min(100, parseInt(searchParams.get("limit") ?? "20"));
    const skip = (page - 1) * limit;

    const where = {
      merchantId: DEMO_MERCHANT_ID,
      ...(customerId ? { customerId } : {}),
    };

    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
        include: { customer: true },
      }),
      prisma.transaction.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: transactions,
      meta: {
        page,
        pageSize: limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch transactions" },
      { status: 500 }
    );
  }
}

// POST /api/transactions — create a new transaction
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { amount, location, merchantId } = body as {
      amount?: number;
      location?: string;
      merchantId?: string;
    };

    if (!amount || !location) {
      return NextResponse.json(
        { success: false, error: "amount and location are required" },
        { status: 400 }
      );
    }

    if (typeof amount !== "number" || amount <= 0) {
      return NextResponse.json(
        { success: false, error: "amount must be a positive number" },
        { status: 400 }
      );
    }

    const transaction = await prisma.transaction.create({
      data: {
        merchantId: merchantId ?? DEMO_MERCHANT_ID,
        amount: Math.round(amount), // store in whole rupees
        location,
      },
    });

    return NextResponse.json(
      { success: true, data: { transactionId: transaction.id, ...transaction } },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create transaction";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
