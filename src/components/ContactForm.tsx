"use client";

import { useState } from "react";
import { Check } from "./icons";

const fields = [
  { name: "name", label: "Full Name", type: "text", required: true },
  { name: "phone", label: "Contact Number", type: "tel", required: true },
  { name: "email", label: "Email Address", type: "email", required: true },
  { name: "make", label: "Vehicle Make", type: "text", required: true },
  { name: "model", label: "Vehicle Model", type: "text", required: true },
  { name: "reg", label: "Vehicle Registration", type: "text", required: true },
];

const serviceOptions = [
  "Performance Exhaust",
  "ECU Remapping",
  "DPF / Hydrocarbon Clean",
  "Vehicle Security",
  "Dash Cam",
  "Other",
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Owner: wire this to your email/CRM endpoint or a service like Formspree.
    // For now it just confirms locally.
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center rounded-none border border-border bg-surface p-12 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent text-white">
          <Check width={32} height={32} />
        </div>
        <h3 className="font-display mt-6 text-2xl uppercase text-white">
          Request Received
        </h3>
        <p className="mt-2 max-w-sm text-muted">
          Thanks — our team will be in touch shortly with your personalised
          quote. For anything urgent, call us on{" "}
          <a href="tel:01215024844" className="text-accent">
            0121 502 4844
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-none border border-border bg-surface p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.name === "reg" ? "sm:col-span-2" : ""}>
            <label
              htmlFor={f.name}
              className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted"
            >
              {f.label} {f.required && <span className="text-accent">*</span>}
            </label>
            <input
              id={f.name}
              name={f.name}
              type={f.type}
              required={f.required}
              className="w-full rounded-lg border border-border bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
            />
          </div>
        ))}

        <div className="sm:col-span-2">
          <label
            htmlFor="service"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Service of Interest
          </label>
          <select
            id="service"
            name="service"
            className="w-full rounded-lg border border-border bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
          >
            {serviceOptions.map((o) => (
              <option key={o} value={o} className="bg-surface">
                {o}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted"
          >
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            className="w-full resize-none rounded-lg border border-border bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
            placeholder="Tell us about your car and what you're after…"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-accent px-6 py-4 text-sm font-semibold text-white transition hover:bg-accent-hot sm:w-auto sm:px-10"
      >
        Send Message
      </button>
      <p className="mt-4 text-xs text-muted">
        By submitting you agree to be contacted about your enquiry. We never
        share your details.
      </p>
    </form>
  );
}
