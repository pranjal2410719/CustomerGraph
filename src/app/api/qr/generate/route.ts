import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import QRCode from "qrcode";
import crypto from "crypto";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const QR_TTL_MINUTES = 15;

// POST /api/qr/generate — generate a secure, time-limited QR for a transaction
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { transactionId } = body as { transactionId?: string };

    if (!transactionId) {
      return NextResponse.json(
        { success: false, error: "transactionId is required" },
        { status: 400 }
      );
    }

    // Verify transaction exists and has not already been claimed
    const transaction = await prisma.transaction.findUnique({
      where: { id: transactionId },
    });

    if (!transaction) {
      return NextResponse.json(
        { success: false, error: "Transaction not found" },
        { status: 404 }
      );
    }

    if (transaction.claimedAt) {
      return NextResponse.json(
        { success: false, error: "Transaction already claimed" },
        { status: 409 }
      );
    }

    // Generate a cryptographically secure token
    const qrToken = crypto.randomUUID();
    const qrExpiresAt = new Date(Date.now() + QR_TTL_MINUTES * 60 * 1000);

    // Persist token to Aurora so claim route can validate it
    await prisma.transaction.update({
      where: { id: transactionId },
      data: { qrToken, qrExpiresAt },
    });

    // Build the claim URL that the QR encodes
    const claimUrl = `${APP_URL}/claim/${transactionId}?token=${qrToken}`;

    // Generate QR as a base-64 Data URL
    const qr = await QRCode.toDataURL(claimUrl, {
      width: 400,
      margin: 2,
      color: { dark: "#0f172a", light: "#ffffff" },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          qr,
          token: qrToken,
          expiresAt: qrExpiresAt.toISOString(),
          claimUrl,
          transactionId,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "QR generation failed";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
