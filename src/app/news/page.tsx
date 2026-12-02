import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/ui";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/icons";
import { posts } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "News, Guides & Build Features",
  description:
    "Tuning guides, build features & honest advice from the DKU Performance workshop — exhausts, ECU remapping, DPF cleaning & vehicle security tips for BMW, Audi, VW & more.",
  keywords: [
    "car tuning blog",
    "exhaust guide",
    "ECU remap guide",
    "DPF cleaning advice",
    "Autowatch Ghost guide",
    "performance car news",
  ],
  path: "/news",
  image: posts[0].image,
});

function fmt(d: string) {
  return new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function NewsPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero
        video="/video/drive.mp4"
        poster={posts[0].image}
        breadcrumb="News"
        eyebrow="From the Workshop"
        title={
          <>
            News &amp; <span className="text-accent">guides</span>
          </>
        }
        sub="Tuning guides, build features and honest advice from the people turning the spanners."
      />

      <Section className="py-16 md:py-24">
        {/* Featured */}
        <Reveal>
          <Link
            href={`/news/${featured.slug}`}
            className="group grid overflow-hidden rounded-none border border-border bg-surface transition hover:border-accent/50 lg:grid-cols-2"
          >
            <div className="relative aspect-video lg:aspect-auto">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                {featured.category}
              </span>
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <span className="eyebrow">Featured · {fmt(featured.date)}</span>
              <h2 className="font-display mt-4 text-3xl uppercase leading-tight text-foreground transition group-hover:text-accent md:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-muted">{featured.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-accent">
                Read article
                <ArrowRight
                  width={18}
                  height={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 3) * 70}>
              <Link
                href={`/news/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-none border border-border bg-surface transition hover:-translate-y-1 hover:border-accent/50"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs uppercase tracking-wider text-muted">
                    {fmt(post.date)} · {post.readMins} min read
                  </span>
                  <h3 className="font-display mt-2 text-xl uppercase leading-tight text-foreground transition group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
