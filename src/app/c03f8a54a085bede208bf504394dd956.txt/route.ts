import { INDEXNOW_KEY } from "@/lib/indexnow-key.mjs";

/**
 * IndexNow key file: proves to Bing, Yandex and the other IndexNow engines that
 * bigtree.ae owns the key scripts/indexnow.mjs submits with. The folder name
 * must equal INDEXNOW_KEY plus ".txt" (checked in scripts/indexnow.test.ts).
 */
export function GET() {
  return new Response(INDEXNOW_KEY, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
