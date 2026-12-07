// Google Ads / gtag helpers. The Google tag ID and per-action conversion labels
// are env-configurable so they can be set without a code change:
//   NEXT_PUBLIC_GOOGLE_ADS_ID          e.g. "AW-3831947410"  (the Google tag ID)
//   NEXT_PUBLIC_GADS_LABEL_CALL        conversion label for phone calls
//   NEXT_PUBLIC_GADS_LABEL_WHATSAPP    conversion label for WhatsApp clicks
//   NEXT_PUBLIC_GADS_LABEL_EMAIL       conversion label for email enquiries
//   NEXT_PUBLIC_GADS_LABEL_BOOKING     conversion label for /book submissions
//   NEXT_PUBLIC_GADS_LABEL_PURCHASE    conversion label for shop purchases/enquiries
//   NEXT_PUBLIC_GADS_PHONE_LABEL       call-tracking (forwarding number) label
//
// The real Google Ads conversion ID is AW-991241789 — verified from the live
// conversion-action snippets in the account (Goals → Conversions). (The old
// AW-3831947410 was a wrong guess derived from the account number 383-194-7410
// and recorded nothing.) The five labels below are DKU's Secondary website
// conversion actions (Phone call / WhatsApp / Email / Consultation / Shop
// enquiry). All are overridable via env but baked in so tracking works on deploy.

export const GADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-991241789";

export type LeadAction = "call" | "whatsapp" | "email" | "booking" | "purchase";

const LABELS: Record<LeadAction, string | undefined> = {
  call: process.env.NEXT_PUBLIC_GADS_LABEL_CALL || "4osiCM61_MYdEL3M1NgD",
  whatsapp: process.env.NEXT_PUBLIC_GADS_LABEL_WHATSAPP || "XzVfCMu1_MYdEL3M1NgD",
  email: process.env.NEXT_PUBLIC_GADS_LABEL_EMAIL || "TcPoCMK1_MYdEL3M1NgD",
  booking: process.env.NEXT_PUBLIC_GADS_LABEL_BOOKING || "JvnQCMi1_MYdEL3M1NgD",
  purchase: process.env.NEXT_PUBLIC_GADS_LABEL_PURCHASE || "9OD7CMW1_MYdEL3M1NgD",
};

export const PHONE_CONVERSION_LABEL = process.env.NEXT_PUBLIC_GADS_PHONE_LABEL;

type Gtag = (...args: unknown[]) => void;
function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: Gtag };
  w.gtag?.(...args);
}

/** Fire a lead conversion. Always sends a named event; also sends the Google Ads
 *  conversion when a label is configured for that action. */
export function trackLead(action: LeadAction, params: Record<string, unknown> = {}) {
  // Named event (visible in GA4 / Ads once linked, even without a label).
  gtag("event", `lead_${action}`, { event_category: "lead", ...params });
  const label = LABELS[action];
  if (label) {
    gtag("event", "conversion", { send_to: `${GADS_ID}/${label}`, ...params });
  }
}
