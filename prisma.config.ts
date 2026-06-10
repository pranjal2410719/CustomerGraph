import { defineConfig } from "prisma/config";
import { config } from "dotenv";
import { expand } from "dotenv-expand";
import path from "path";

// Load .env.local first (Next.js convention), then fall back to .env
expand(config({ path: path.resolve(process.cwd(), ".env.local") }));
expand(config({ path: path.resolve(process.cwd(), ".env") }));

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL is not set. Create a .env.local file with your database connection string."
  );
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: databaseUrl,
  },
  migrations: {
    seed: "npx ts-node --esm prisma/seed.ts",
  },
});
