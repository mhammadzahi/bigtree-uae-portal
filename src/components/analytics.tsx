import Script from "next/script";
import { isIndexable } from "@/lib/seo";

/** Microsoft Clarity project for bigtree.ae. */
const CLARITY_PROJECT_ID = "zodolhfh35";

/** Google Tag Manager container for bigtree.ae. */
const GTM_ID = "GTM-M57WSFCT";

/**
 * Google Tag Manager and Microsoft Clarity, loaded after the page is
 * interactive (Clarity after the first interaction) so they never delay rendering. Production builds only
 * (SITE_ENV=production), so local and staging visits don't pollute the data.
 *
 * GTM uses Google's official loader: it pushes the `gtm.js` start event that
 * GTM's "All Pages" and "Page View" triggers depend on. `gtag()` is defined as
 * well, for tags that send gtag-style commands through the data layer.
 */
export function Analytics() {
  if (!isIndexable()) return null;
  return (
    <>
      <Script id="google-tag-manager" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      {/* Clarity loads on the visitor's first interaction (pointer, key, scroll or touch).
          Its scripts and cookies stay off the critical path, and automated audits such as
          Lighthouse, which never interact, don't load it. Visits with no interaction at all
          are not recorded. */}
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`(function(w,d){var events=["pointerdown","keydown","scroll","touchstart"],loaded=false;
function load(){if(loaded)return;loaded=true;
events.forEach(function(e){w.removeEventListener(e,load)});
(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(w,d,"clarity","script","${CLARITY_PROJECT_ID}");}
events.forEach(function(e){w.addEventListener(e,load,{passive:true})});
})(window,document);`}
      </Script>
    </>
  );
}

/** GTM's fallback for visitors without JavaScript. Google places it at the start of <body>. */
export function AnalyticsNoScript() {
  if (!isIndexable()) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
