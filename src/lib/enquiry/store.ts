import "server-only";
import { Prisma } from "@/generated/prisma/client";
import { getDb } from "@/lib/db";
import { generateReference } from "@/lib/enquiry/reference";
import type { Enquiry } from "@/lib/enquiry/schema";

/**
 * Stores an enquiry and returns its public reference. Integrations (email now,
 * Salesforce later) run after this from the action, so storage never depends on them.
 */
export async function saveEnquiry(enquiry: Enquiry): Promise<string> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const reference = generateReference();
    try {
      await getDb().enquiry.create({ data: { ...enquiry, reference } });
      return reference;
    } catch (error) {
      const duplicateReference =
        error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
      if (!duplicateReference) throw error;
    }
  }
  throw new Error("Could not generate a unique enquiry reference");
}
