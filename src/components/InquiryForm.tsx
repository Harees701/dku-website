"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { trackLead } from "@/lib/analytics";
import { Mail, Pin, WhatsApp } from "./icons";

// Reusable "Inquire Now" form for the service pages (ECU, Vehicle Security,
// Custom Exhaust). Captures make / model / variant / year (+ optional reg) and
// a message, then lets the visitor send it two ways for the fastest response:
//  - Email  → opens a prefilled mail to site.email (the address already shown
//             at the foot of the page)
//  - WhatsApp → opens a prefilled chat to site.whatsapp
// No backend needed: both hand off to the device's mail / WhatsApp app.
export default function InquiryForm({
  service,
  heading = "Inquire Now",
  sub = "Send us your vehicle details and we'll come straight back with a quote — by email or WhatsApp, whichever's quickest for you.",
  id = "enquire",
  branch,
}: {
  service: string;
  heading?: string;
  sub?: string;
  id?: string;
  /** Pre-selects a workshop so the enquiry arrives tagged to that branch. */
  branch?: string;
}) {
  const [f, setF] = useState({
    name: "",
    phone: "",
    email: "",
    make: "",
    model: "",
    variant: "",
    year: "",
    reg: "",
    message: "",
  });
  const [error, setError] = useState("");

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  function missingBase() {
    if (!f.name.trim()) return "your name";
    if (!f.phone.trim()) return "a contact number";
    if (!f.make.trim()) return "the vehicle make";
    if (!f.model.trim()) return "the vehicle model";
    return "";
  }

  function summary() {
    const car = [f.make, f.model, f.variant, f.year].filter(Boolean).join(" ");
    const lines = [
      `${service} enquiry`,
      branch ? `Branch: ${branch}` : "",
      "",
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      f.email ? `Email: ${f.email}` : "",
      `Vehicle: ${car}`,
      f.reg ? `Reg: ${f.reg}` : "",
      f.message ? `Message: ${f.message}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  }

  function sendEmail() {
    const base = missingBase();
    if (base) return setError(`Please add ${base} first.`);
    if (!f.email.trim()) return setError("Please add your email address to send by email (or use WhatsApp).");
    setError("");
    const subject = encodeURIComponent(
      `${service} enquiry${branch ? ` (${branch})` : ""} — ${f.make} ${f.model}`.trim(),
    );
    const body = encodeURIComponent(summary());
    trackLead("email", { service });
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  function sendWhatsApp() {
    const base = missingBase();
    if (base) return setError(`Please add ${base} first.`);
    setError("");
    const text = encodeURIComponent(summary());
    trackLead("whatsapp", { service });
    window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank", "noopener");
  }

  return (
    <div
      id={id}
      className="scroll-mt-28 rounded-none border border-border bg-surface p-6 sm:p-8"
    >
      <h2 className="font-display text-2xl uppercase text-foreground sm:text-3xl">
        {heading}
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-muted">{sub}</p>

      {branch && (
        <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground">
          <Pin width={14} height={14} className="text-accent" />
          {branch}
        </span>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Full name" req value={f.name} onChange={set("name")} />
        <Field label="Contact number" req type="tel" value={f.phone} onChange={set("phone")} />
        <Field label="Email address" type="email" value={f.email} onChange={set("email")} />
        <Field label="Vehicle registration (optional)" value={f.reg} onChange={set("reg")} />
        <Field label="Make" req value={f.make} onChange={set("make")} placeholder="e.g. BMW" />
        <Field label="Model" req value={f.model} onChange={set("model")} placeholder="e.g. M140i" />
        <Field label="Variant" value={f.variant} onChange={set("variant")} placeholder="e.g. B58 / xDrive" />
        <Field label="Year" value={f.year} onChange={set("year")} placeholder="e.g. 2021" />
      </div>

      <div className="mt-4">
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
          Message
        </label>
        <textarea
          rows={3}
          value={f.message}
          onChange={set("message")}
          placeholder="Tell us what you're after…"
          className="w-full resize-none rounded-lg border border-border bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
        />
      </div>

      {error && <p className="mt-4 text-sm text-accent">{error}</p>}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          onClick={sendEmail}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-accent-hot"
        >
          <Mail width={18} height={18} /> Send via Email
        </button>
        <button
          onClick={sendWhatsApp}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          <WhatsApp width={18} height={18} /> Send via WhatsApp
        </button>
      </div>
      <p className="mt-4 text-xs text-muted">
        Goes straight to {site.email}. We never share your details.
      </p>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  req,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  req?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
        {label} {req && <span className="text-accent">*</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}
