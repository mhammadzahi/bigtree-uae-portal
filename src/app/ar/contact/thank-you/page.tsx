import { ThankYouView, thankYouMetadata } from "@/app/(en)/contact/thank-you/view";

export const metadata = thankYouMetadata("ar");

export default function ArabicThankYouPage(props: PageProps<"/ar/contact/thank-you">) {
  return <ThankYouView locale="ar" searchParams={props.searchParams} />;
}
