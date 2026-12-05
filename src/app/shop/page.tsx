import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import { Section } from "@/components/ui";
import ShopCatalogue from "@/components/ShopCatalogue";
import PopularBuilds from "@/components/PopularBuilds";
import InquiryForm from "@/components/InquiryForm";
import PageNews from "@/components/PageNews";
import Newsletter from "@/components/Newsletter";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Performance Exhaust Shop — Browse by Make & Model",
  description:
    "Browse DKU Performance's full exhaust catalogue by make and model — cat-backs, downpipes, decats, sports cats and valved systems, supplied or professionally fitted at our Walsall & Cardiff workshops.",
  keywords: [
    "performance exhaust shop",
    "custom exhaust by make model",
    "cat-back exhaust UK",
    "sports cat",
    "decat",
    "valved exhaust",
    "exhaust supplied and fitted",
  ],
  path: "/shop",
});

export default function ShopPage() {
  return (
    <>
      <PageHero
        video="/video/exhaust.mp4"
        poster="/images/ui/services-img-1.jpg"
        breadcrumb="Shop"
        eyebrow="Parts & Products"
        title={
          <>
            The <span className="text-accent">shop</span>
          </>
        }
        sub="Find the right system for your car — search our full catalogue by make, model and product type. Supply only or supplied and professionally fitted at our workshops."
      />

      {/* Single filter on the left; our 6 most popular builds sit above the
          catalogue results on the right. */}
      <Section className="py-16 md:py-24">
        <Suspense fallback={null}>
          <ShopCatalogue
            headerSlot={
              <PopularBuilds
                heading="Most Popular"
                sub="Our best-known builds — tap any to jump straight to the options and pricing for that car."
                limit={9}
                carousel
              />
            }
          />
        </Suspense>
      </Section>

      {/* Enquiry form — where the card "Enquire" buttons (#enquire) land, with
          email / WhatsApp send options. */}
      <Section className="pb-16 md:pb-24">
        <InquiryForm
          service="Exhaust System"
          heading="Enquire — Get Your Quote"
          sub="Send us your car and the system you're after and we'll come straight back with a price — by email or WhatsApp, whichever's quickest."
        />
      </Section>

      <PageNews />
      <Newsletter />
    </>
  );
}
