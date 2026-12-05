"use client";

// ---------------------------------------------------------------------------
// Client dashboard for the human-review queue. The reviewer pastes the shared
// MEDIA_ADMIN_SECRET once (kept only in memory); every call sends it as the
// x-admin-secret header. Each card shows the asset, the classifier's taxonomy +
// flags, and 1-click Approve / Reject with a destination + Listen toggle.
// ---------------------------------------------------------------------------

import { useCallback, useState } from "react";

type Destination = "shop" | "custom_build" | "both";

interface QueueItem {
  asset: {
    id: string;
    source: string;
    mediaType: string;
    url: string;
    thumbnailUrl?: string;
    title?: string;
    folderPath?: string;
    fileName?: string;
  };
  taxonomy: {
    make: string | null;
    model: string | null;
    chassis_variant: string | null;
    engine_size: string | null;
    fuel_type: string | null;
    system_type: string;
  };
  confidence_score: number;
  flags: { code: string; detail: string; evidence?: string }[];
  destination: Destination | null;
  listen: boolean;
}

export default function ReviewDashboard() {
  const [secret, setSecret] = useState("");
  const [authed, setAuthed] = useState(false);
  const [items, setItems] = useState<QueueItem[]>([]);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    setStatus("Loading…");
    const res = await fetch("/api/media-review", { headers: { "x-admin-secret": secret } });
    if (res.status === 503) return setStatus("Media review isn’t configured (set MEDIA_ADMIN_SECRET).");
    if (res.status === 401) return setStatus("Wrong secret.");
    const data = (await res.json()) as { queue: QueueItem[] };
    setItems(data.queue);
    setAuthed(true);
    setStatus(`${data.queue.length} item(s) awaiting review.`);
  }, [secret]);

  const decide = useCallback(
    async (item: QueueItem, decision: "approve" | "reject", destination: Destination, listen: boolean) => {
      setBusy(item.asset.id);
      const res = await fetch("/api/media-review", {
        method: "POST",
        headers: { "content-type": "application/json", "x-admin-secret": secret },
        body: JSON.stringify({ assetId: item.asset.id, decision, destination, listen }),
      });
      setBusy(null);
      if (res.ok) setItems((xs) => xs.filter((x) => x.asset.id !== item.asset.id));
      else setStatus(`Failed: ${(await res.json()).error ?? res.status}`);
    },
    [secret]
  );

  if (!authed) {
    return (
      <div className="mt-8 max-w-sm">
        <label className="block text-xs uppercase tracking-wider text-muted">Admin secret</label>
        <input
          type="password"
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && load()}
          className="mt-1.5 h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground outline-none focus:ring-2 focus:ring-accent/40"
          placeholder="MEDIA_ADMIN_SECRET"
        />
        <button
          onClick={load}
          className="mt-3 rounded-full bg-accent px-6 py-2.5 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-accent-hot"
        >
          Unlock
        </button>
        {status && <p className="mt-3 text-sm text-muted">{status}</p>}
      </div>
    );
  }

  return (
    <div className="mt-8">
      <p className="mb-4 text-sm text-muted">{status}</p>
      {items.length === 0 && <p className="text-muted">Queue is clear 🎉</p>}
      <div className="space-y-4">
        {items.map((item) => (
          <ReviewCard key={item.asset.id} item={item} busy={busy === item.asset.id} onDecide={decide} />
        ))}
      </div>
    </div>
  );
}

function ReviewCard({
  item,
  busy,
  onDecide,
}: {
  item: QueueItem;
  busy: boolean;
  onDecide: (i: QueueItem, d: "approve" | "reject", dest: Destination, listen: boolean) => void;
}) {
  const [dest, setDest] = useState<Destination>(item.destination ?? "both");
  const [listen, setListen] = useState(item.listen);
  const t = item.taxonomy;

  return (
    <div className="flex flex-col gap-4 rounded-none border border-border bg-surface p-4 sm:flex-row">
      <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-black sm:w-64">
        {item.asset.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.asset.thumbnailUrl} alt="" className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-muted">{item.asset.mediaType}</div>
        )}
        <span className="absolute left-2 top-2 rounded-full bg-black/70 px-2 py-0.5 text-[0.6rem] uppercase tracking-wider text-white">
          {item.asset.source}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display text-lg uppercase text-foreground">
            {t.make ?? "?"} {t.model ?? ""}
          </span>
          <span className="rounded bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent">
            {item.confidence_score}% conf.
          </span>
        </div>
        <p className="mt-0.5 text-xs text-muted">
          {[t.chassis_variant, t.engine_size, t.fuel_type, t.system_type].filter(Boolean).join(" · ")}
        </p>
        {item.asset.folderPath && <p className="mt-1 truncate text-[0.7rem] text-muted">📁 {item.asset.folderPath}</p>}
        {item.asset.title && <p className="mt-1 line-clamp-2 text-sm text-foreground/80">{item.asset.title}</p>}

        {item.flags.length > 0 && (
          <ul className="mt-2 space-y-1">
            {item.flags.map((f, i) => (
              <li key={i} className="text-xs text-amber-500">
                ⚠ <strong>{f.code}</strong>: {f.detail}
                {f.evidence ? ` (“${f.evidence}”)` : ""}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-1.5 text-xs text-muted">
            Show on
            <select
              value={dest}
              onChange={(e) => setDest(e.target.value as Destination)}
              className="rounded-lg border border-border bg-surface px-2 py-1 text-xs text-foreground"
            >
              <option value="shop">Buy Online</option>
              <option value="custom_build">Custom Build</option>
              <option value="both">Both</option>
            </select>
          </label>
          <label className="flex items-center gap-1.5 text-xs text-muted">
            <input type="checkbox" checked={listen} onChange={(e) => setListen(e.target.checked)} />
            Listen badge
          </label>
          <a href={item.asset.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-accent">
            Open source ↗
          </a>
        </div>

        <div className="mt-3 flex gap-2">
          <button
            disabled={busy}
            onClick={() => onDecide(item, "approve", dest, listen)}
            className="rounded-full bg-green-600 px-5 py-2 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-green-700 disabled:opacity-50"
          >
            Approve
          </button>
          <button
            disabled={busy}
            onClick={() => onDecide(item, "reject", dest, listen)}
            className="rounded-full border border-border px-5 py-2 text-sm font-bold uppercase tracking-wider text-foreground transition hover:border-red-500 hover:text-red-500 disabled:opacity-50"
          >
            Reject
          </button>
        </div>
      </div>
    </div>
  );
}
