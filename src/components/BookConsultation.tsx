"use client";

import { useEffect, useState } from "react";
import { site, locations } from "@/lib/site";
import { trackLead } from "@/lib/analytics";
import { ArrowRight, Check, Mail, Phone, Pin, WhatsApp } from "./icons";

// Consultation booking. Submits to /api/book, which writes the appointment into
// the CRM workshop diary (dku-crm /schedule) and enforces the 5-on-site-per-day
// cap. If the diary can't be reached (e.g. not yet configured), the form falls
// back to sending the request by WhatsApp / email so nothing is lost.
//
// On-site = 1-hour slots at a branch (max 5/day). Phone = 30-minute slots.
// Hours: Mon–Sat, 08:30–17:00.

type Slot = { start: string; end: string };

const ONSITE_SLOTS: Slot[] = [
  { start: "08:30", end: "09:30" },
  { start: "10:00", end: "11:00" },
  { start: "11:30", end: "12:30" },
  { start: "13:30", end: "14:30" },
  { start: "15:00", end: "16:00" },
];

const add30 = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const t = h * 60 + m + 30;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

const PHONE_SLOTS: Slot[] = [
  "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00",
  "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
].map((start) => ({ start, end: add30(start) }));

type Status = "idle" | "sending" | "done" | "fallback";

export default function BookConsultation() {
  const [mode, setMode] = useState<"onsite" | "phone" | null>(null);
  const [branch, setBranch] = useState(locations[0].label);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(""); // chosen slot start time
  const [f, setF] = useState({ name: "", phone: "", email: "", vehicle: "", notes: "" });
  const [error, setError] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [avail, setAvail] = useState<{ remaining: number; cap: number } | null>(null);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const slots = mode === "onsite" ? ONSITE_SLOTS : PHONE_SLOTS;
  const chosen = slots.find((s) => s.start === slot);

  // Live on-site availability for the chosen branch + date (shows "x of 5 left").
  useEffect(() => {
    setAvail(null);
    if (mode !== "onsite" || !date || new Date(date).getDay() === 0) return;
    let cancelled = false;
    const params = new URLSearchParams({ date, branch });
    fetch(`/api/book?${params}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled && d?.ok && typeof d.remaining === "number") {
          setAvail({ remaining: d.remaining, cap: d.cap ?? 5 });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [mode, date, branch]);

  function summary() {
    const label = chosen ? `${chosen.start}${mode === "phone" ? ` (30 min)` : ` – ${chosen.end}`}` : slot;
    return [
      "Consultation request",
      "",
      `Type: ${mode === "onsite" ? "On-site" : "Phone call"}`,
      mode === "onsite" ? `Branch: ${branch}` : "",
      `Date: ${date}`,
      `Time: ${label}`,
      "",
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      f.email ? `Email: ${f.email}` : "",
      f.vehicle ? `Vehicle: ${f.vehicle}` : "",
      f.notes ? `Notes: ${f.notes}` : "",
      "",
      "Please confirm this consultation slot.",
    ].filter(Boolean).join("\n");
  }

  function validate() {
    if (!mode) return "choose on-site or phone";
    if (mode === "onsite" && !branch) return "a branch";
    if (!date) return "a date";
    if (new Date(date).getDay() === 0) return "a Mon–Sat date (we're closed Sundays)";
    if (!slot) return "a time slot";
    if (!f.name.trim()) return "your name";
    if (!f.phone.trim()) return "a contact number";
    return "";
  }

  async function book() {
    const miss = validate();
    if (miss) return setError(`Please add ${miss} first.`);
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          mode,
          branch: mode === "onsite" ? branch : null,
          start: `${date}T${chosen!.start}`,
          end: `${date}T${chosen!.end}`,
          name: f.name,
          phone: f.phone,
          email: f.email,
          vehicle: f.vehicle,
          notes: f.notes,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (data?.ok) {
        trackLead("booking", { mode });
        return setStatus("done");
      }
      if (data?.error === "day_full") {
        setStatus("idle");
        setAvail({ remaining: 0, cap: data.cap ?? 5 });
        return setError("Sorry — that day's on-site slots are full. Please choose another date.");
      }
      // Not configured / unreachable → let them send the request directly.
      setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  }

  function sendWhatsApp() {
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(summary())}`, "_blank", "noopener");
  }
  function sendEmail() {
    const subject = encodeURIComponent(`Consultation request — ${mode === "onsite" ? branch : "Phone"} ${date}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(summary())}`;
  }

  // --- Success ---
  if (status === "done") {
    return (
      <div className="rounded-none border border-border bg-surface p-8 text-center sm:p-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/15 text-accent">
          <Check width={28} height={28} />
        </div>
        <h2 className="font-display mt-5 text-2xl uppercase text-foreground">Consultation requested</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
          Thanks, {f.name.split(" ")[0] || "there"} — your{" "}
          {mode === "onsite" ? "on-site" : "phone"} consultation is in our diary for{" "}
          <span className="text-foreground">{date}</span> at{" "}
          <span className="text-foreground">{chosen?.start}</span>. We&apos;ll be in touch to
          confirm. If anything changes, call us on {locations[0].phone}.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-none border border-border bg-surface">
      <div className="h-1 w-full bg-gradient-to-r from-accent via-accent/60 to-transparent" />
      <div className="p-6 sm:p-8">
      {/* 1. Type */}
      <Step n="1" title="Choose your consultation" />
      <div className="grid gap-3 sm:grid-cols-2">
        <OptionCard
          active={mode === "onsite"}
          onClick={() => { setMode("onsite"); setSlot(""); setStatus("idle"); }}
          icon={<Pin width={20} height={20} />}
          title="On-site"
          meta="1 hour · Walsall or Cardiff"
          desc="Come in, see the work and talk through your build in person."
        />
        <OptionCard
          active={mode === "phone"}
          onClick={() => { setMode("phone"); setSlot(""); setStatus("idle"); }}
          icon={<Phone width={20} height={20} />}
          title="Phone call"
          meta="30 minutes"
          desc="A quick call to discuss your car, options and a quote."
        />
      </div>

      {mode && (
        <>
          {/* 2. Branch (on-site only) */}
          {mode === "onsite" && (
            <>
              <Step n="2" title="Branch" />
              <div className="flex flex-wrap gap-2">
                {locations.map((l) => (
                  <Chip key={l.key} active={branch === l.label} onClick={() => setBranch(l.label)}>
                    {l.label}
                  </Chip>
                ))}
              </div>
            </>
          )}

          {/* Date + slot */}
          <Step n={mode === "onsite" ? "3" : "2"} title="Date & time" />
          <p className="mb-3 -mt-2 text-xs text-muted">Open Mon–Sat, 8:30am–5pm.</p>
          <div className="grid gap-4 sm:grid-cols-[200px_1fr]">
            <label className="block">
              <span className="mb-1.5 block text-[0.65rem] uppercase tracking-wider text-muted">Preferred date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-none border border-border bg-black/40 px-3 py-2.5 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30 [color-scheme:dark]"
              />
              {mode === "onsite" && avail && (
                <span className={`mt-1.5 block text-xs ${avail.remaining === 0 ? "text-accent" : "text-muted"}`}>
                  {avail.remaining === 0
                    ? "Fully booked — pick another date"
                    : `${avail.remaining} of ${avail.cap} on-site slots left`}
                </span>
              )}
            </label>
            <div>
              <span className="mb-1.5 block text-[0.65rem] uppercase tracking-wider text-muted">
                Time slot {mode === "onsite" ? "(1 hour)" : "(30 min)"}
              </span>
              <div className="flex flex-wrap gap-2">
                {slots.map((s) => (
                  <Chip key={s.start} active={slot === s.start} onClick={() => setSlot(s.start)}>
                    {mode === "onsite" ? `${s.start} – ${s.end}` : s.start}
                  </Chip>
                ))}
              </div>
            </div>
          </div>

          {/* Details */}
          <Step n={mode === "onsite" ? "4" : "3"} title="Your details" />
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Full name *" value={f.name} onChange={set("name")} />
            <Field label="Contact number *" value={f.phone} onChange={set("phone")} type="tel" />
            <Field label="Email" value={f.email} onChange={set("email")} type="email" />
            <Field label="Vehicle (make & model)" value={f.vehicle} onChange={set("vehicle")} />
          </div>
          <textarea
            rows={2}
            value={f.notes}
            onChange={set("notes")}
            placeholder="Anything you'd like to cover…"
            className="mt-3 w-full resize-none rounded-none border border-border bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
          />

          {error && <p className="mt-4 text-sm text-accent">{error}</p>}

          {status === "fallback" ? (
            <div className="mt-6">
              <p className="mb-3 text-sm text-muted">
                Send your request straight to the team and we&apos;ll confirm your slot:
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button onClick={sendWhatsApp} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110">
                  <WhatsApp width={18} height={18} /> Send on WhatsApp
                </button>
                <button onClick={sendEmail} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-accent-hot">
                  <Mail width={18} height={18} /> Send by email
                </button>
              </div>
            </div>
          ) : (
            <>
              <button
                onClick={book}
                disabled={status === "sending"}
                className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-accent/20 transition hover:bg-accent-hot disabled:opacity-60"
              >
                {status === "sending" ? "Booking…" : "Confirm booking"}
                {status !== "sending" && (
                  <ArrowRight width={17} height={17} className="transition group-hover:translate-x-1" />
                )}
              </button>
              <p className="mt-3 text-center text-xs text-muted">
                We&apos;ll confirm your slot by reply. On-site visits are limited to 5 a day
                per branch, so slots fill quickly.
              </p>
            </>
          )}
        </>
      )}
      </div>
    </div>
  );
}

function Step({ n, title }: { n: string; title: string }) {
  return (
    <div className="mb-3 mt-7 flex items-center gap-2.5 first:mt-0">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[0.7rem] font-bold text-white">
        {n}
      </span>
      <span className="text-sm font-semibold uppercase tracking-wider text-foreground">{title}</span>
    </div>
  );
}
function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-none border px-3.5 py-2 text-sm font-semibold transition ${
        active ? "border-accent bg-accent/15 text-foreground" : "border-border text-muted hover:border-accent/50 hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}
function OptionCard({ active, onClick, icon, title, meta, desc }: { active: boolean; onClick: () => void; icon: React.ReactNode; title: string; meta: string; desc: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative rounded-none border p-5 text-left transition ${
        active
          ? "border-accent bg-accent/10 shadow-lg shadow-accent/10"
          : "border-border bg-background hover:border-accent/50 hover:bg-surface"
      }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${
            active ? "border-accent bg-accent text-white" : "border-border text-accent group-hover:border-accent/50"
          }`}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <span className="font-display block text-lg uppercase leading-none text-foreground">{title}</span>
          <span className="mt-1.5 block text-[0.7rem] font-semibold uppercase tracking-wider text-accent">{meta}</span>
        </div>
        <span
          className={`ml-auto flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
            active ? "border-accent bg-accent text-white" : "border-border text-transparent"
          }`}
        >
          <Check width={12} height={12} />
        </span>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted">{desc}</p>
    </button>
  );
}
function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.65rem] uppercase tracking-wider text-muted">{label}</span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full rounded-none border border-border bg-black/40 px-3 py-2.5 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}
