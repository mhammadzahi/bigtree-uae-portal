import "server-only";
import { headers } from "next/headers";

/**
 * Client IP for rate limiting. In production Nginx overwrites X-Real-IP with the
 * connecting address and the app only listens on 127.0.0.1, so visitors can't
 * supply the header themselves.
 */
export async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}
