import Link from "next/link";
import NewsCarousel from "./NewsCarousel";
import { ArrowRight } from "./icons";

// The white "News" block that appears near the bottom of every live page,
// just above the "Stay In Touch" newsletter.
export default function PageNews() {
  return (
    <section className="bg-white py-16 text-black md:py-24">
      <div className="container-px mx-auto max-w-7xl">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="font-display text-4xl text-black md:text-5xl">News</h2>
          <Link
            href="/news"
            className="group inline-flex items-center gap-2 text-lg font-medium text-black md:text-2xl"
          >
            See All News
            <ArrowRight
              width={22}
              height={22}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
        <NewsCarousel />
      </div>
    </section>
  );
}
