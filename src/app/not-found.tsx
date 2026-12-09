import type { Metadata } from "next";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found (404)",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
      <div className="carbon absolute inset-0" />
      <div className="absolute inset-0 grid-lines opacity-50" />
      <div className="absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
      <div className="container-px relative z-10 text-center">
        <p className="font-display text-8xl text-accent sm:text-9xl">404</p>
        <h1 className="font-display mt-4 text-3xl uppercase text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          Looks like this one&apos;s taken a wrong turn. Let&apos;s get you back
          on track.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button href="/" arrow>
            Back home
          </Button>
          <Button href="/contact" variant="outline">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
