import { NotFoundView, notFoundMetadata } from "@/components/not-found-view";

export const metadata = notFoundMetadata("ar");

export default function NotFound() {
  return <NotFoundView locale="ar" />;
}
