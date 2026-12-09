"use client";

import { useState } from "react";
import { site, locations } from "@/lib/site";
import { ArrowRight, Mail, WhatsApp } from "./icons";

// The "Five ways to upgrade" cards + the buy / fitting enquiry flow.
// Each card shows two real prices — supply-only (item) and supplied-&-fitted
// (item + fitting). Choosing a system opens a configurator where the customer
// picks tip finish + supply-only vs fitted; if fitted, they choose a branch and
// preferred dates. Submitting forwards the enquiry to HQ (email / WhatsApp) —
// no card payment: HQ comes back to confirm a date, pre-made vs designed on-site.

export type RouteCard = {
  key: string;
  name: string;
  tagline: string;
  what: string;
  sound: string;
  power: string;
  item: number | null; // supply-only price
  fit: number; // fitting premium
  hasTips?: boolean; // show the tip-finish picker only for systems with tips
};

const gbp = (n: number) => `£${n.toLocaleString("en-GB")}`;

const FINISHES = [
  { key: "Satin Gold", swatch: "linear-gradient(135deg,#f4d27a,#b8860b 55%,#8a6508)" },
  { key: "Black", swatch: "linear-gradient(135deg,#4a4a4a,#111 60%,#000)" },
  { key: "Chrome", swatch: "linear-gradient(135deg,#fff,#c7ccd1 45%,#8a9099)" },
] as const;

export default function UpgradeRoutes({
  vehicleName,
  make,
  model,
  generation,
  routes,
}: {
  vehicleName: string;
  make: string;
  model: string;
  generation: string;
  routes: RouteCard[];
}) {
  const [open, setOpen] = useState<RouteCard | null>(null);

  return (
    <>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {routes.map((r) => (
          <div
            key={r.key}
            className="flex flex-col rounded-none border border-border bg-surface p-6 transition hover:border-accent/50"
          >
            <h3 className="font-display text-xl uppercase leading-tight text-foreground">
              {r.name}
            </h3>
            <p className="mt-1 text-sm font-semibold text-accent/80">{r.tagline}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">{r.what}</p>

            {/* Dual pricing */}
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-4">
              <div>
                <p className="text-[0.65rem] uppercase tracking-wider text-muted">
                  Supply only
                </p>
                <p className="mt-0.5 font-display text-lg text-foreground">
                  {r.item ? gbp(r.item) : "POA"}
                </p>
              </div>
              <div>
                <p className="text-[0.65rem] uppercase tracking-wider text-muted">
                  Supplied &amp; fitted
                </p>
                <p className="mt-0.5 font-display text-lg text-accent">
                  {r.item ? gbp(r.item + r.fit) : "POA"}
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpen(r)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-accent py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-accent-hot"
            >
              Buy or book fitting <ArrowRight width={15} height={15} />
            </button>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        Also available: centre-res &amp; back-box deletes, OPF/GPF deletes, titanium
        builds and smart-valve systems — just ask.
      </p>

      {open && (
        <Configurator
          route={open}
          vehicleName={vehicleName}
          make={make}
          model={model}
          generation={generation}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}

function Configurator({
  route,
  vehicleName,
  make,
  model,
  generation,
  onClose,
}: {
  route: RouteCard;
  vehicleName: string;
  make: string;
  model: string;
  generation: string;
  onClose: () => void;
}) {
  const [finish, setFinish] = useState<string>("Satin Gold");
  const [mode, setMode] = useState<"supply" | "fitted">("fitted");
  const [branch, setBranch] = useState<string>(locations[0]?.label ?? "");
  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [f, setF] = useState({ name: "", phone: "", email: "", reg: "", notes: "" });
  const [error, setError] = useState("");

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF((p) => ({ ...p, [k]: e.target.value }));

  const total = route.item ? route.item + route.fit : null;
  const shown =
    mode === "supply"
      ? route.item
        ? gbp(route.item)
        : "POA"
      : total
        ? gbp(total)
        : "POA";

  function summary() {
    const price =
      mode === "supply"
        ? route.item
          ? `${gbp(route.item)} (supply only)`
          : "POA"
        : route.item
          ? `${gbp(route.item)} system + ${gbp(route.fit)} fitting = ${gbp(route.item + route.fit)}`
          : "POA";
    return [
      `${vehicleName} (${generation}) — exhaust enquiry`,
      "",
      `System: ${route.name}`,
      route.hasTips ? `Tip finish: ${finish}` : "",
      `Option: ${mode === "supply" ? "Supply only (ship to me)" : "Supplied & fitted"}`,
      `Indicative price: ${price}`,
      mode === "fitted" ? `Preferred branch: ${branch}` : "",
      mode === "fitted" && date1 ? `Preferred date: ${date1}${date2 ? ` (alt: ${date2})` : ""}` : "",
      "",
      `Name: ${f.name}`,
      `Phone: ${f.phone}`,
      f.email ? `Email: ${f.email}` : "",
      f.reg ? `Reg: ${f.reg}` : "",
      f.notes ? `Notes: ${f.notes}` : "",
      "",
      mode === "fitted"
        ? "Please confirm a fitting date — happy to discuss a pre-made system or one designed on-site."
        : "Please confirm stock & delivery for supply-only.",
    ]
      .filter(Boolean)
      .join("\n");
  }

  function validate() {
    if (!f.name.trim()) return "your name";
    if (!f.phone.trim()) return "a contact number";
    if (mode === "fitted" && !date1) return "a preferred fitting date";
    return "";
  }

  function sendEmail() {
    const miss = validate();
    if (miss) return setError(`Please add ${miss} first.`);
    if (!f.email.trim()) return setError("Add your email to send by email (or use WhatsApp).");
    setError("");
    const subject = encodeURIComponent(`${vehicleName} ${route.name} — ${mode === "fitted" ? "fitting enquiry" : "supply-only order"}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${encodeURIComponent(summary())}`;
  }
  function sendWhatsApp() {
    const miss = validate();
    if (miss) return setError(`Please add ${miss} first.`);
    setError("");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(summary())}`, "_blank", "noopener");
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="my-8 w-full max-w-xl rounded-none border border-border bg-background p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow mb-1">{vehicleName} · {generation}</p>
            <h3 className="font-display text-2xl uppercase text-foreground">{route.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full border border-border px-3 py-1 text-sm text-muted transition hover:border-accent hover:text-accent"
          >
            Close ✕
          </button>
        </div>

        {/* Tip finish — only for systems that actually have tips */}
        {route.hasTips && (
          <>
            <Label>Tip finish</Label>
            <div className="flex flex-wrap gap-2">
              {FINISHES.map((x) => (
                <Chip key={x.key} active={finish === x.key} onClick={() => setFinish(x.key)}>
                  <span className="h-4 w-4 rounded-full ring-1 ring-black/30" style={{ background: x.swatch }} />
                  {x.key}
                </Chip>
              ))}
            </div>
          </>
        )}

        {/* Option: supply vs fitted */}
        <Label>How do you want it?</Label>
        <div className="grid gap-3 sm:grid-cols-2">
          <OptionCard
            active={mode === "supply"}
            onClick={() => setMode("supply")}
            title="Supply only"
            price={route.item ? gbp(route.item) : "POA"}
            desc="We build it and ship it to you to fit yourself."
          />
          <OptionCard
            active={mode === "fitted"}
            onClick={() => setMode("fitted")}
            title="Supplied & fitted"
            price={total ? gbp(total) : "POA"}
            desc="Fitted by us — choose a branch and preferred dates below."
          />
        </div>

        {/* Branch + dates (fitted only) */}
        {mode === "fitted" && (
          <div className="mt-5 rounded-none border border-border bg-surface p-4">
            <Label className="mt-0">Choose a branch</Label>
            <div className="flex flex-wrap gap-2">
              {locations.map((l) => (
                <Chip key={l.key} active={branch === l.label} onClick={() => setBranch(l.label)}>
                  {l.label}
                </Chip>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <DateField label="Preferred date" value={date1} onChange={(e) => setDate1(e.target.value)} />
              <DateField label="Alternative date (optional)" value={date2} onChange={(e) => setDate2(e.target.value)} />
            </div>
            <p className="mt-3 text-xs text-muted">
              You're not paying yet — we'll forward your enquiry to HQ and come back to
              confirm a date. You can still order supply-only instead at any time.
            </p>
          </div>
        )}

        {/* Details */}
        <Label>Your details</Label>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Full name *" value={f.name} onChange={set("name")} />
          <Field label="Contact number *" value={f.phone} onChange={set("phone")} type="tel" />
          <Field label="Email" value={f.email} onChange={set("email")} type="email" />
          <Field label="Vehicle reg (optional)" value={f.reg} onChange={set("reg")} />
        </div>
        <textarea
          rows={2}
          value={f.notes}
          onChange={set("notes")}
          placeholder="Anything else — colour, titanium, custom ideas…"
          className="mt-3 w-full resize-none rounded-lg border border-border bg-black/40 px-4 py-3 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
        />

        {error && <p className="mt-4 text-sm text-accent">{error}</p>}

        {/* Summary + send */}
        <div className="mt-5 flex items-center justify-between rounded-none bg-surface px-4 py-3">
          <span className="text-sm text-muted">
            {route.name}
            {route.hasTips ? ` · ${finish}` : ""} ·{" "}
            {mode === "fitted" ? "Fitted" : "Supply only"}
          </span>
          <span className="font-display text-lg text-accent">{shown}</span>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={sendEmail}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-accent-hot"
          >
            <Mail width={18} height={18} /> {mode === "fitted" ? "Send enquiry" : "Request to buy"}
          </button>
          <button
            onClick={sendWhatsApp}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <WhatsApp width={18} height={18} /> WhatsApp
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-muted">
          Goes to {site.email}. We'll come back to you with a date — then we can talk.
        </p>
      </div>
    </div>
  );
}

/* ---- little building blocks ---- */
function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-muted ${className}`}>
      {children}
    </p>
  );
}
function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
        active ? "border-accent bg-accent/15 text-foreground" : "border-border text-muted hover:border-accent/50 hover:text-foreground"
      }`}
    >
      {children}
    </button>
  );
}
function OptionCard({ active, onClick, title, price, desc }: { active: boolean; onClick: () => void; title: string; price: string; desc: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-none border p-4 text-left transition ${
        active ? "border-accent bg-accent/10" : "border-border bg-surface hover:border-accent/50"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-base uppercase text-foreground">{title}</span>
        <span className={`h-4 w-4 shrink-0 rounded-full border-2 ${active ? "border-accent bg-accent" : "border-border"}`} />
      </div>
      <p className="mt-1 font-bold text-accent">{price}</p>
      <p className="mt-1 text-xs leading-relaxed text-muted">{desc}</p>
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
        className="w-full rounded-lg border border-border bg-black/40 px-3 py-2.5 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}
function DateField({ label, value, onChange }: { label: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[0.65rem] uppercase tracking-wider text-muted">{label}</span>
      <input
        type="date"
        value={value}
        onChange={onChange}
        className="w-full rounded-lg border border-border bg-black/40 px-3 py-2.5 text-sm text-white outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30 [color-scheme:dark]"
      />
    </label>
  );
}
