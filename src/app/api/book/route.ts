import { NextResponse } from "next/server";

// Server-side proxy for consultation bookings. The browser talks only to this
// same-origin route; we add the shared secret and forward to the CRM's
// /api/consultations endpoint, which writes the booking into the workshop diary
// (https://dku-crm.vercel.app/schedule) and enforces the 5-on-site-per-day cap.
//
// Keeping the secret here (never in the browser) and calling the CRM
// server-to-server also sidesteps CORS. If the CRM env isn't configured yet the
// route reports `configured: false` so the form can fall back to WhatsApp/email.

const CRM_URL =
  process.env.CRM_BOOKING_URL ?? "https://dku-crm.vercel.app/api/consultations";
const SECRET = process.env.CONSULTATION_BOOKING_SECRET;

export async function GET(req: Request) {
  if (!SECRET) return NextResponse.json({ ok: false, configured: false });
  const incoming = new URL(req.url);
  const target = new URL(CRM_URL);
  target.searchParams.set("date", incoming.searchParams.get("date") ?? "");
  target.searchParams.set("branch", incoming.searchParams.get("branch") ?? "");
  try {
    const res = await fetch(target, {
      headers: { "x-booking-secret": SECRET },
      cache: "no-store",
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.ok ? 200 : res.status });
  } catch {
    return NextResponse.json({ ok: false, configured: false });
  }
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }
  if (!SECRET) return NextResponse.json({ ok: false, configured: false });
  try {
    const res = await fetch(CRM_URL, {
      method: "POST",
      headers: { "content-type": "application/json", "x-booking-secret": SECRET },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.ok ? 200 : res.status });
  } catch {
    return NextResponse.json({ ok: false, configured: false });
  }
}
