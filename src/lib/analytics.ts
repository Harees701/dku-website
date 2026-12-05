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
// Account 383-194-7410 → default tag id AW-3831947410. CONFIRM the real Google
// tag id in Google Ads (Tools → Google tag) and set the labels for each
// conversion action; until a label is set, the action still fires as a named
// gtag event so it can be imported later.

export const GADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "AW-3831947410";

export type LeadAction = "call" | "whatsapp" | "email" | "booking" | "purchase";

const LABELS: Record<LeadAction, string | undefined> = {
  call: process.env.NEXT_PUBLIC_GADS_LABEL_CALL,
  whatsapp: process.env.NEXT_PUBLIC_GADS_LABEL_WHATSAPP,
  email: process.env.NEXT_PUBLIC_GADS_LABEL_EMAIL,
  booking: process.env.NEXT_PUBLIC_GADS_LABEL_BOOKING,
  purchase: process.env.NEXT_PUBLIC_GADS_LABEL_PURCHASE,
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
