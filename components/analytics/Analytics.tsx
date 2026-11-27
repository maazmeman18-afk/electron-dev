"use client";

import Script from "next/script";
import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/**
 * Site-wide tracking, mounted once in the root layout.
 * 1. Remembers where the visitor came from (lib/attribution.ts).
 * 2. Loads Google Tag Manager. GA4 (G-V7TLTZ3Y17) is set inside that
 *    container: don't load GA4 here too, or every visit counts twice.
 *
 * Runs only on electrondevelopers.com and its subdomains, so local work and
 * Vercel previews never reach the real numbers. Page changes inside the site
 * are counted by GA4's enhanced measurement.
 */
const GTM_ID = "GTM-MCBG8FV3";

const GTM_SNIPPET = `(function(w,d,h){
if(!/(^|\\.)electrondevelopers\\.com$/.test(h))return;
w.dataLayer=w.dataLayer||[];
w.gtag=function(){w.dataLayer.push(arguments);};
w.gtag('js',new Date());
var s=d.createElement('script');s.async=true;
s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
d.head.appendChild(s);
})(window,document,location.hostname);`;

export function Analytics() {
  useEffect(() => {
    captureAttribution();
  }, []);

  return (
    <Script id="gtm" strategy="afterInteractive">
      {GTM_SNIPPET}
    </Script>
  );
}
