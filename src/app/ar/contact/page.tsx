import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { ContactView } from "@/app/(en)/contact/view";

export const metadata: Metadata = pageMetadata(pages.contact, "ar");

export default function ArabicContactPage() {
  return <ContactView locale="ar" />;
}
