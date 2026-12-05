import type { Metadata } from "next";
import ReviewDashboard from "./ReviewDashboard";

export const metadata: Metadata = {
  title: "Media Review — DKU (internal)",
  robots: { index: false, follow: false }, // never indexed
};

// Internal tool. Access is gated by the MEDIA_ADMIN_SECRET the reviewer types in
// (checked server-side on every API call). The page itself is just the shell.
export default function MediaReviewPage() {
  return (
    <main className="container-px mx-auto max-w-6xl py-12">
      <h1 className="font-display text-3xl uppercase text-foreground">Media Review Queue</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Items the classifier flagged <strong>NEEDS_HUMAN_REVIEW</strong> — anything it
        couldn&apos;t confirm to 95%+ with zero conversion flags. Approve the genuine ones and
        assign where they appear; reject conversions / wrong-model clips.
      </p>
      <ReviewDashboard />
    </main>
  );
}
