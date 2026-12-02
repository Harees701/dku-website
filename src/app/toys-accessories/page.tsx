import Image from "next/image";
import PageHero from "@/components/PageHero";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { Button, Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import toys from "@/data/toys.json";

export const metadata = pageMeta({
  title: "DKU Little Toys & Accessories",
  description:
    "DKU Performance in-car gifts and accessories — keyrings, turbocharger keychains, NOS-bottle air fresheners, lanyards, ashtrays and the BMW seat belt limiter.",
  keywords: [
    "car gifts",
    "turbocharger keyring",
    "car air freshener",
    "seat belt limiter",
    "DKU accessories",
    "car keyrings",
  ],
  path: "/toys-accessories",
});

// Real products imported from the Ventro gift catalogue (keyrings, turbo
// keychains, NOS-bottle air fresheners, lanyards, ashtrays, seat belt limiter).
// Images copied into /public/images/toys. Prices are the catalogue prices —
// edit src/data/toys.json to change them or add/remove products.
type Toy = { name: string; price: number | null; cat: string; img: string };
const products = toys as Toy[];

export default function ToysAccessoriesPage() {
  return (
    <>
      <PageHero
        breadcrumb="Little Toys & Accessories"
        eyebrow="DKU Merchandise"
        title={
          <>
            Little Toys &amp; <span className="text-accent">Accessories</span>
          </>
        }
        sub="Take a piece of DKU Performance home. In-car gifts and accessories — keyrings, turbocharger keychains, NOS-bottle air fresheners, lanyards and more."
      />

      <Section className="py-16 md:py-24">
        <div className="mb-10 flex flex-col gap-3">
          <h2 className="font-display text-3xl uppercase text-foreground md:text-4xl">
            Shop the DKU Collection
          </h2>
          <p className="max-w-2xl text-muted">
            {products.length} in-car gifts and accessories. Enquire to order or
            pre-order yours.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <div
              key={p.name}
              className="group flex h-full flex-col overflow-hidden rounded-none border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50"
            >
              <div className="relative aspect-square bg-white p-4">
                <Image
                  src={p.img}
                  alt={p.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-contain p-3 transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-[0.6rem] uppercase tracking-wider text-white/90">
                  {p.cat}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-sm uppercase leading-tight text-foreground">
                  {p.name}
                </h3>
                <p className="mt-3 text-lg font-bold text-accent">
                  {p.price ? `£${p.price.toFixed(2)}` : "POA"}
                </p>
                <a
                  href="/contact"
                  className="mt-auto inline-flex items-center justify-center rounded-full border border-border py-2.5 text-sm font-semibold text-foreground transition group-hover:border-accent group-hover:bg-accent group-hover:text-white"
                >
                  Enquire / Order
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-5 rounded-none border border-border bg-surface px-8 py-14 text-center">
          <h2 className="font-display text-3xl uppercase text-foreground sm:text-4xl">
            Want something custom?
          </h2>
          <p className="max-w-xl text-muted">
            After a bulk order, club merchandise, or a one-off? Get in touch and
            we&apos;ll sort it.
          </p>
          <Button href="/contact" arrow>
            Get in Touch
          </Button>
        </div>
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
