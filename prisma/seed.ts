import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Seeding demo merchant…");

  const merchant = await prisma.merchant.upsert({
    where: { email: "demo@customergraph.io" },
    update: {},
    create: {
      id: "merch_001",
      name: "CustomerGraph Demo",
      category: "cafe",
      location: "Mumbai, India",
      email: "demo@customergraph.io",
    },
  });

  console.log(`✅ Merchant: ${merchant.name} (${merchant.id})`);
  console.log(
    "🌱 Done. Set NEXT_PUBLIC_DEFAULT_MERCHANT_ID=merch_001 in your .env.local"
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
