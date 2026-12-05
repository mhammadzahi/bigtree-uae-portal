import { existsSync } from "node:fs";
import { defineConfig, env } from "prisma/config";

// The Prisma CLI does not read Next.js env files. Load .env.local in development;
// in production DATABASE_URL comes from the systemd EnvironmentFile.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: { url: env("DATABASE_URL") },
});
