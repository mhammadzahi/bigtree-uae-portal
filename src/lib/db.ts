import "server-only";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/**
 * Prisma client over the MariaDB driver adapter. Created on first use, so builds
 * and pages that never touch the database don't require DATABASE_URL. Reused
 * across hot reloads in development.
 */
export function getDb(): PrismaClient {
  if (globalForPrisma.prisma) return globalForPrisma.prisma;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  const client = new PrismaClient({ adapter: new PrismaMariaDb(url) });
  globalForPrisma.prisma = client;
  return client;
}
