import "server-only";
import { Prisma } from "@/generated/prisma/client";
import { getDb } from "@/lib/db";
import { generateReference } from "@/lib/enquiry/reference";
import type { EstimateRange } from "@/lib/estimate/estimate";
import type { EstimateRequest } from "@/lib/estimate/schema";

/** Stores an estimator lead and returns its public reference. */
export async function saveEstimateRequest(
  request: EstimateRequest,
  range: EstimateRange | null,
): Promise<string> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const reference = generateReference();
    try {
      await getDb().estimateRequest.create({
        data: { ...request, reference, estimateMin: range?.min, estimateMax: range?.max },
      });
      return reference;
    } catch (error) {
      const duplicateReference =
        error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
      if (!duplicateReference) throw error;
    }
  }
  throw new Error("Could not generate a unique estimate reference");
}
