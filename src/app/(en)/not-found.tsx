import { NotFoundView, notFoundMetadata } from "@/components/not-found-view";

export const metadata = notFoundMetadata("en");

export default function NotFound() {
  return <NotFoundView locale="en" />;
}
