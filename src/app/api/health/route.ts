import { connection } from "next/server";

/** Liveness check for systemd/Nginx/uptime monitoring. Always evaluated per request. */
export async function GET() {
  await connection();
  return Response.json({ status: "ok" }, { headers: { "Cache-Control": "no-store" } });
}
