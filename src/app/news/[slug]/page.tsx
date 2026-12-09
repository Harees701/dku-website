import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Section } from "@/components/ui";
import { ArrowRight } from "@/components/icons";
import { posts, site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { articleBodies } from "@/lib/articles";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return pageMeta({
    title: post.title,
    description: post.excerpt,
    keywords: [post.category, "DKU Performance", "car tuning guide"],
    path: `/news/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

function fmt(d: string) {
  return new Date(d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== slug).slice(0, 2);

  // ---- Structured data: Article + (where the post is Q&A-shaped) FAQPage ----
  // Blog posts are FAQ-style content; adding schema makes them eligible for rich
  // results + AI-search citations. FAQPage is only emitted from headings that are
  // genuine questions (end in "?") with the following paragraphs as the answer,
  // so the markup always matches visible on-page content.
  const img = post.image.startsWith("http") ? post.image : `${site.url}${post.image}`;
  const published = new Date(post.date).toISOString();
  const blocks = articleBodies[slug] ?? [];
  const faqs: { q: string; a: string }[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const h = blocks[i].h?.trim();
    if (h && h.endsWith("?")) {
      const ans: string[] = [];
      for (let j = i + 1; j < blocks.length && !blocks[j].h; j++) {
        if (blocks[j].p) ans.push(blocks[j].p as string);
      }
      if (ans.length) faqs.push({ q: h, a: ans.join(" ") });
    }
  }
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        image: img,
        datePublished: published,
        dateModified: published,
        author: { "@type": "Organization", name: site.name, url: site.url },
        publisher: {
          "@type": "Organization",
          name: site.name,
          logo: { "@type": "ImageObject", url: `${site.url}${site.ogImage}` },
        },
        mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}/news/${post.slug}` },
      },
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article>
        {/* Hero */}
        <header className="relative overflow-hidden border-b border-border pt-36 pb-16 md:pt-44 md:pb-20">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={post.image}
          >
            <source src="/video/engine.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/65" />
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent" />
          <Section className="relative max-w-3xl">
            <nav className="mb-6 flex items-center gap-2 text-xs uppercase tracking-wider text-muted">
              <Link href="/news" className="transition hover:text-white">
                News
              </Link>
              <span className="text-accent">/</span>
              <span className="text-white/70">{post.category}</span>
            </nav>
            <h1 className="font-display text-4xl uppercase leading-[0.95] text-white sm:text-5xl md:text-6xl">
              {post.title}
            </h1>
            <p className="mt-5 text-sm uppercase tracking-wider text-muted">
              {fmt(post.date)} · {post.readMins} min read · DKU Team
            </p>
          </Section>
        </header>

        {/* Body */}
        <Section className="py-16 md:py-20">
          <div className="prose-dku mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-muted">
            <p className="text-xl text-foreground">{post.excerpt}</p>
            {articleBodies[slug]?.map((b, i) =>
              b.h ? (
                <h2 key={i} className="font-display pt-4 text-2xl text-foreground">
                  {b.h}
                </h2>
              ) : (
                <p key={i}>
                  {b.p}
                  {b.link && (
                    <>
                      {b.p ? " " : null}
                      <Link
                        href={b.link.href}
                        className="font-semibold text-accent underline underline-offset-4 transition hover:text-accent-hot"
                      >
                        {b.link.text}
                      </Link>
                    </>
                  )}
                </p>
              )
            )}
          </div>

          <div className="mx-auto mt-12 max-w-3xl rounded-none border border-accent/30 bg-gradient-to-br from-accent/15 to-surface p-8 text-center">
            <h3 className="font-display text-2xl uppercase text-foreground">
              Ready to get started?
            </h3>
            <p className="mt-2 text-muted">
              Book your car in or request a free quote today.
            </p>
            <div className="mt-5 flex justify-center">
              <Button href="/contact" arrow>
                Get a quote
              </Button>
            </div>
          </div>
        </Section>
      </article>

      {/* More */}
      <Section className="pb-20">
        <h2 className="font-display mb-8 text-2xl uppercase text-foreground">
          Keep reading
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {more.map((p) => (
            <Link
              key={p.slug}
              href={`/news/${p.slug}`}
              className="group flex items-center justify-between rounded-none border border-border bg-surface p-6 transition hover:border-accent/50"
            >
              <div>
                <p className="eyebrow">{p.category}</p>
                <h3 className="font-display mt-1 text-lg uppercase text-foreground">
                  {p.title}
                </h3>
              </div>
              <ArrowRight
                className="shrink-0 text-accent transition group-hover:translate-x-1"
                width={20}
                height={20}
              />
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
