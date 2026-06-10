import { prisma } from "@/lib/db";
import { putEvent } from "@/lib/dynamo";
import { NextResponse } from "next/server";

const DEMO_MERCHANT_ID = process.env.NEXT_PUBLIC_DEFAULT_MERCHANT_ID ?? "merch_001";

// GET /api/reviews — paginated reviews from Aurora
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get("page") ?? "1"));
    const limit = Math.min(100, parseInt(searchParams.get("limit") ?? "20"));
    const skip = (page - 1) * limit;

    const where = { merchantId: DEMO_MERCHANT_ID };

    const [reviews, total] = await Promise.all([
      prisma.review.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
        include: { customer: true },
      }),
      prisma.review.count({ where }),
    ]);

    return NextResponse.json({
      success: true,
      data: reviews,
      meta: {
        page,
        pageSize: limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}

// POST /api/reviews — store review in Aurora + write DynamoDB event
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerId, rating, comment, transactionId } = body as {
      customerId?: string;
      rating?: number;
      comment?: string;
      transactionId?: string;
    };

    if (!customerId || !rating) {
      return NextResponse.json(
        { success: false, error: "customerId and rating are required" },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { success: false, error: "rating must be between 1 and 5" },
        { status: 400 }
      );
    }

    // Verify customer belongs to merchant
    const customer = await prisma.customer.findFirst({
      where: { id: customerId, merchantId: DEMO_MERCHANT_ID },
    });

    if (!customer) {
      return NextResponse.json(
        { success: false, error: "Customer not found" },
        { status: 404 }
      );
    }

    const review = await prisma.review.create({
      data: {
        customerId,
        merchantId: DEMO_MERCHANT_ID,
        rating,
        comment,
        ...(transactionId ? {} : {}),
      },
    });

    // Write DynamoDB event (non-blocking)
    putEvent({
      type: "REVIEW_SUBMITTED",
      customerId,
      merchantId: DEMO_MERCHANT_ID,
      transactionId,
      timestamp: new Date().toISOString(),
    }).catch(() => {
      // DynamoDB write failure should not break review creation
    });

    return NextResponse.json({ success: true, data: review }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to create review";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
