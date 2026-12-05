import Script from "next/script";
import { GADS_ID, PHONE_CONVERSION_LABEL } from "@/lib/analytics";

// Loads the Google tag (gtag.js) on every page with Consent Mode v2 defaulting
// to DENIED (UK/GDPR) until the cookie banner grants consent. Also enables
// Google's call-tracking number swap on the displayed phone number.
export default function Analytics() {
  return (
    <>
      {/* 1) Consent Mode defaults — a plain inline script so it executes on HTML
             parse, guaranteed BEFORE gtag.js loads. */}
      <script
        id="consent-default"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              functionality_storage: 'granted',
              security_storage: 'granted',
              wait_for_update: 500
            });
            gtag('js', new Date());
          `,
        }}
      />

      {/* 2) The Google tag itself. */}
      <Script
        id="gtag-src"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GADS_ID}`}
      />

      {/* 3) Configure the Ads tag + (optional) phone-call tracking number swap. */}
      <Script id="gtag-config" strategy="afterInteractive">
        {`
          gtag('config', '${GADS_ID}');
          ${
            PHONE_CONVERSION_LABEL
              ? `gtag('config', '${GADS_ID}/${PHONE_CONVERSION_LABEL}', {
                   'phone_conversion_number': '0121 502 4844',
                   'phone_conversion_options': { 'ctc_wrapper_mode': 'strict' }
                 });`
              : ``
          }
        `}
      </Script>
    </>
  );
}
