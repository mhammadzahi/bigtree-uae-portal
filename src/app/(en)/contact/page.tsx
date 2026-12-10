import type { Metadata } from "next";
import { pages } from "@/config/pages";
import { pageMetadata } from "@/lib/seo";
import { ContactView } from "./view";

export const metadata: Metadata = pageMetadata(pages.contact);

export default function ContactPage() {
  return <ContactView locale="en" />;
}
