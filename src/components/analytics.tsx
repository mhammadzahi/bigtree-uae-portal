import Script from "next/script";
import { isIndexable } from "@/lib/seo";

/** Microsoft Clarity project for bigtree.ae. */
const CLARITY_PROJECT_ID = "zodolhfh35";

/**
 * Microsoft Clarity, loaded after the page is interactive so it never delays
 * rendering. Production builds only (SITE_ENV=production), so local and staging
 * visits don't pollute the data.
 */
export function Analytics() {
  if (!isIndexable()) return null;
  return (
    <Script id="microsoft-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");`}
    </Script>
  );
}
