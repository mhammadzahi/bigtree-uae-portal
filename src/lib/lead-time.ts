/** Submission time in Dubai, for lead emails: "6 Dec 2026, 14:05 (Dubai)". */
export function dubaiTimestamp(now = new Date()): string {
  const formatted = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(now);
  return `${formatted} (Dubai)`;
}
