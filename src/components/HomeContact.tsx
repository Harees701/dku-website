"use client";

import Image from "next/image";
import { useState } from "react";

const fields = [
  { name: "fullName", label: "Full Name", type: "text" },
  { name: "phone", label: "Contact Number", type: "tel" },
  { name: "email", label: "Email Address", type: "email" },
  { name: "make", label: "Vehicle Make", type: "text" },
  { name: "model", label: "Vehicle Model", type: "text" },
  { name: "reg", label: "Vehicle Registration", type: "text" },
];

// White "Get in Touch" section: photo on the left, enquiry form on the right —
// a faithful rebuild of the homepage contact block on dkuperformance.co.uk.
export default function HomeContact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" className="bg-white text-black">
      <div className="grid items-stretch lg:grid-cols-2">
        {/* Photo */}
        <div className="relative min-h-[320px] lg:min-h-[640px]">
          <Image
            src="/images/ui/h-contact-img.jpg"
            alt="DKU Performance custom build"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Form */}
        <div className="flex items-center px-5 py-16 sm:px-10 md:px-16">
          <div className="mx-auto w-full max-w-xl">
            <h2 className="font-display text-center text-4xl text-black md:text-5xl">
              Get in Touch
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-center leading-relaxed text-neutral-500">
              To learn more about our services or to request a personalised
              quote, feel free to contact us we&apos;re here to help and answer
              any questions you may have.
            </p>

            {sent ? (
              <p className="mt-10 rounded-none bg-neutral-100 px-6 py-8 text-center text-neutral-700">
                Thanks — we&apos;ve received your enquiry and will be in touch
                shortly.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="mt-10 grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {fields.map((f) => (
                  <label key={f.name} className="block text-left">
                    <span className="text-sm text-neutral-600">
                      {f.label} <span className="text-accent">*</span>
                    </span>
                    <input
                      required
                      type={f.type}
                      name={f.name}
                      className="mt-1.5 h-11 w-full rounded-md bg-neutral-200/70 px-3 text-sm text-black outline-none ring-accent/40 transition focus:ring-2"
                    />
                  </label>
                ))}

                <label className="block text-left sm:col-span-2 lg:col-span-3">
                  <span className="text-sm text-neutral-600">
                    Message <span className="text-accent">*</span>
                  </span>
                  <textarea
                    required
                    name="message"
                    rows={4}
                    className="mt-1.5 w-full rounded-md bg-neutral-200/70 px-3 py-2.5 text-sm text-black outline-none ring-accent/40 transition focus:ring-2"
                  />
                </label>

                <div className="sm:col-span-2 lg:col-span-3">
                  <button
                    type="submit"
                    className="w-full rounded-full bg-accent px-8 py-3.5 text-sm font-extrabold text-white transition hover:bg-accent-hot"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
