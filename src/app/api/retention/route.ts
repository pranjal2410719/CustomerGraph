import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

const DEMO_MERCHANT_ID = process.env.NEXT_PUBLIC_DEFAULT_MERCHANT_ID ?? "merch_001";

// GET /api/retention — retention metric for the demo merchant
export async function GET() {
  try {
    const merchantId = DEMO_MERCHANT_ID;

    const [totalCustomers, repeatResult] = await Promise.all([
      prisma.customer.count({ where: { merchantId } }),
      prisma.$queryRaw<{ count: bigint }[]>`
        SELECT COUNT(*) AS count
        FROM (
          SELECT "customerId"
          FROM "Transaction"
          WHERE "merchantId" = ${merchantId}
            AND "customerId" IS NOT NULL
          GROUP BY "customerId"
          HAVING COUNT(*) > 1
        ) sub
      `,
    ]);

    const repeatCustomers = Number(repeatResult[0]?.count ?? 0);
    const retentionPct =
      totalCustomers > 0
        ? Math.round((repeatCustomers / totalCustomers) * 100)
        : 0;

    return NextResponse.json({
      success: true,
      data: { totalCustomers, repeatCustomers, retentionPct },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Retention query failed";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
