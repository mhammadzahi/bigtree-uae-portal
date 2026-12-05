import "server-only";
import type { PriceTable } from "@/config/estimator";

/**
 * Indicative price per seat, room or workstation in AED, as [low, high].
 *
 * INTENTIONALLY EMPTY. Never fill this with guesses: use only price ranges
 * approved by BigTree. Until a selection has a range here, the client is told
 * that BigTree's team will send the estimate. Server only, so prices reach the
 * browser only after the client submits their details.
 *
 * Shape, once BigTree supplies real figures:
 *   cafe: { modern_industrial: [LOW, HIGH] },
 */
export const pricePerUnitAED: PriceTable = {};
