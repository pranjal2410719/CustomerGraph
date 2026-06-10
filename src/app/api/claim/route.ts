import { prisma } from "@/lib/db";
import { putEvent } from "@/lib/dynamo";
import { NextResponse } from "next/server";

interface ClaimBody {
  transactionId: string;
  token: string;
  customer: {
    name: string;
    email: string;
    phone?: string;
  };
}

// POST /api/claim — validate QR, create customer, award points
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { transactionId, token, customer } = body as ClaimBody;

    // ── 1. Validate payload ────────────────────────────────────────────────
    if (!transactionId || !token) {
      return NextResponse.json(
        { success: false, error: "transactionId and token are required" },
        { status: 400 }
      );
    }

    if (!customer?.email) {
      return NextResponse.json(
        { success: false, error: "Email is required to claim a reward" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customer.email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    // ── 2. Fetch transaction ───────────────────────────────────────────────
    const txn = await prisma.transaction.findUnique({
      where: { id: transactionId },
      select: {
        id: true,
        merchantId: true,
        amount: true,
        qrToken: true,
        qrExpiresAt: true,
        claimedAt: true,
        customerId: true,
      },
    });

    if (!txn) {
      return NextResponse.json(
        { success: false, error: "Transaction not found" },
        { status: 404 }
      );
    }

    // ── 3. Prevent double claim ────────────────────────────────────────────
    if (txn.claimedAt) {
      return NextResponse.json(
        { success: false, error: "This QR has already been claimed" },
        { status: 409 }
      );
    }

    // ── 4. Validate token ─────────────────────────────────────────────────
    if (!txn.qrToken || txn.qrToken !== token) {
      return NextResponse.json(
        { success: false, error: "Invalid QR token" },
        { status: 401 }
      );
    }

    // ── 5. Validate expiry ────────────────────────────────────────────────
    if (!txn.qrExpiresAt || new Date() > new Date(txn.qrExpiresAt)) {
      return NextResponse.json(
        { success: false, error: "QR code has expired" },
        { status: 410 }
      );
    }

    // ── 6. Upsert customer ────────────────────────────────────────────────
    const upsertedCustomer = await prisma.customer.upsert({
      where: {
        email_merchantId: {
          email: customer.email,
          merchantId: txn.merchantId,
        },
      },
      create: {
        merchantId: txn.merchantId,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        points: 0,
      },
      update: {
        name: customer.name,
        ...(customer.phone ? { phone: customer.phone } : {}),
      },
    });

    // ── 7. Calculate points (₹10 = 1 point) ──────────────────────────────
    const pointsEarned = Math.floor(txn.amount / 10);
    const now = new Date();

    // ── 8. Atomic Aurora writes ───────────────────────────────────────────
    await prisma.$transaction([
      // Link transaction to customer and mark claimed
      prisma.transaction.update({
        where: { id: txn.id },
        data: {
          customerId: upsertedCustomer.id,
          claimedAt: now,
        },
      }),
      // Increment customer points
      prisma.customer.update({
        where: { id: upsertedCustomer.id },
        data: { points: { increment: pointsEarned } },
      }),
      // Upsert loyalty balance
      prisma.loyaltyBalance.upsert({
        where: { customerId: upsertedCustomer.id },
        create: {
          customerId: upsertedCustomer.id,
          points: pointsEarned,
          tier: "Bronze",
        },
        update: { points: { increment: pointsEarned } },
      }),
      // Write Aurora event record
      prisma.event.create({
        data: {
          type: "CLAIM",
          transactionId: txn.id,
          customerId: upsertedCustomer.id,
          points: pointsEarned,
        },
      }),
    ]);

    // ── 9. Write DynamoDB events ──────────────────────────────────────────
    const claimTimestamp = now.toISOString();
    const pointsTimestamp = new Date(now.getTime() + 1).toISOString();

    await Promise.allSettled([
      putEvent({
        type: "CLAIM",
        customerId: upsertedCustomer.id,
        merchantId: txn.merchantId,
        transactionId: txn.id,
        timestamp: claimTimestamp,
      }),
      putEvent({
        type: "POINTS_AWARDED",
        customerId: upsertedCustomer.id,
        merchantId: txn.merchantId,
        transactionId: txn.id,
        points: pointsEarned,
        timestamp: pointsTimestamp,
      }),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        customerId: upsertedCustomer.id,
        customerName: upsertedCustomer.name,
        pointsEarned,
        totalPoints: (upsertedCustomer.points ?? 0) + pointsEarned,
        transactionId: txn.id,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Claim failed";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
