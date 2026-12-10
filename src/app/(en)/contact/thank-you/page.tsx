import { ThankYouView, thankYouMetadata } from "./view";

export const metadata = thankYouMetadata("en");

export default function ThankYouPage(props: PageProps<"/contact/thank-you">) {
  return <ThankYouView locale="en" searchParams={props.searchParams} />;
}
