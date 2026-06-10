import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

const DEMO_MERCHANT_ID = process.env.NEXT_PUBLIC_DEFAULT_MERCHANT_ID ?? "merch_001";

// GET /api/dashboard — real Aurora aggregates
export async function GET() {
  try {
    const merchantId = DEMO_MERCHANT_ID;

    const [
      revenueResult,
      customerCount,
      transactionCount,
      reviewStats,
      loyaltyTotal,
      retentionResult,
      recentTransactions,
    ] = await Promise.all([
      // Total revenue
      prisma.transaction.aggregate({
        where: { merchantId },
        _sum: { amount: true },
        _count: true,
      }),
      // Active customers
      prisma.customer.count({ where: { merchantId } }),
      // Total transactions
      prisma.transaction.count({ where: { merchantId } }),
      // Review stats
      prisma.review.aggregate({
        where: { merchantId },
        _avg: { rating: true },
        _count: true,
      }),
      // Total points issued
      prisma.loyaltyBalance.aggregate({
        where: { customer: { merchantId } },
        _sum: { points: true },
      }),
      // Repeat customers (for retention)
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
      // Recent 5 transactions for activity preview
      prisma.transaction.findMany({
        where: { merchantId },
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { customer: true },
      }),
    ]);

    const totalRevenue = revenueResult._sum.amount ?? 0;
    const repeatCustomers = Number(retentionResult[0]?.count ?? 0);
    const retentionPct =
      customerCount > 0
        ? Math.round((repeatCustomers / customerCount) * 100)
        : 0;

    return NextResponse.json({
      success: true,
      data: {
        revenue: { total: totalRevenue },
        customers: { total: customerCount },
        transactions: { total: transactionCount },
        reviews: {
          total: reviewStats._count,
          averageRating: Number((reviewStats._avg.rating ?? 0).toFixed(1)),
        },
        loyalty: { totalPointsIssued: loyaltyTotal._sum.points ?? 0 },
        retention: { retentionPct, repeatCustomers },
        recentTransactions,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Dashboard query failed";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
