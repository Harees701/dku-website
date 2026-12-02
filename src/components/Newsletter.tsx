"use client";

import { useState } from "react";

// Grey "Stay In Touch" newsletter card above the footer, as on the live site.
export default function Newsletter() {
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-background px-4 pb-6 pt-14 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-none bg-neutral-100 px-6 py-10 sm:px-12 md:py-12">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl text-black">Stay In Touch</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-500">
              Join our weekly newsletter and be the first to discover exclusive
              deals, personalised product recommendations, and special offers
              tailored just for you!
            </p>
          </div>

          {sent ? (
            <p className="text-center text-sm font-medium text-black md:text-right">
              Thanks for subscribing!
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                required
                type="email"
                placeholder="Your Email Address *"
                aria-label="Your Email Address"
                className="h-12 flex-1 rounded-full bg-black px-5 text-sm text-white placeholder:text-white/50 outline-none"
              />
              <button
                type="submit"
                className="h-12 rounded-full bg-accent px-7 text-sm font-extrabold text-white transition hover:bg-accent-hot"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
