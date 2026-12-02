import PageHero from "@/components/PageHero";
import Newsletter from "@/components/Newsletter";
import { Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

const description =
  "The terms and conditions that govern your use of the DKU Performance website.";

export const metadata = pageMeta({
  title: "Terms and Conditions",
  description,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Terms and Conditions"
        eyebrow="Legal"
        title={
          <>
            Terms &amp; <span className="text-accent">Conditions</span>
          </>
        }
        sub="The terms and conditions that govern your use of our website."
      />

      <Section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6 text-muted leading-relaxed">
          <p>
            <em>Last updated: 01-August-2023</em>
          </p>

          <p>
            Welcome to DKU Performance (&quot;us,&quot; &quot;we,&quot; or
            &quot;our&quot;). By accessing or using our website, you agree to
            these terms and conditions, which govern your use of our website. If
            you do not agree with these terms, please do not use our website.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            1. Use of the Website
          </h2>
          <p>
            a) You must be at least 18 years old to use our website. If you are
            under 18, you may only use our website with the involvement of a
            parent or legal guardian.
          </p>
          <p>
            b) You agree to use our website for lawful purposes only and in
            accordance with these terms and conditions. You are responsible for
            any content you post or transmit through our website.
          </p>
          <p>
            c) We reserve the right to modify or discontinue our website at any
            time without prior notice.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            2. Intellectual Property
          </h2>
          <p>
            a) All content and materials available on our website, including but
            not limited to text, graphics, logos, images, videos, and software,
            are the property of DKU Performance or its licensors and are
            protected by applicable copyright, trademark, and other intellectual
            property laws.
          </p>
          <p>
            b) You may not use, reproduce, modify, or distribute any content
            from our website without our prior written consent.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            3. Product Information and Pricing
          </h2>
          <p>
            a) We strive to provide accurate product information on our website,
            including descriptions, specifications, and prices. However, we do
            not warrant that the data is complete, accurate, or current.
          </p>
          <p>
            b) Prices for products displayed on our website are subject to
            change without notice.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            4. Order Acceptance and Payment
          </h2>
          <p>
            a) When you place an order on our website, it constitutes an offer
            to purchase the products.
          </p>
          <p>
            b) We reserve the right to accept or decline your order at our sole
            discretion.
          </p>
          <p>
            c) If your order is accepted, you will receive an order confirmation
            via email. Please review the confirmation carefully and promptly
            contact us if there are any discrepancies.
          </p>
          <p>
            d) Payment for the products is due at the time of purchase. We
            accept various payment methods as indicated on our website.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            5. Shipping and Delivery
          </h2>
          <p>
            a) We will try to ship your order within the specified timeframe.
            However, shipping and delivery times may vary and are not
            guaranteed.
          </p>
          <p>
            b) You are responsible for providing accurate shipping information.
            We are not responsible for delays or non-delivery resulting from
            incorrect or incomplete address details.
          </p>
          <p>
            c) Risk of loss and title for the products pass to you upon
            delivery.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            6. Returns and Refunds
          </h2>
          <p>
            a) Please review our Return Policy for information on returns and
            refunds.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            7. Disclaimer of Warranties
          </h2>
          <p>
            a) Our website and the content and materials provided on it are
            provided &quot;as is&quot; and &quot;as available&quot; without any
            warranties of any kind, whether express or implied.
          </p>
          <p>
            b) We do not warrant that our website will be uninterrupted,
            error-free, or free from viruses or other harmful components.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            8. Limitation of Liability
          </h2>
          <p>
            a) To the fullest extent permitted by law, we shall not be liable
            for any direct, indirect, incidental, special, consequential, or
            exemplary damages arising out of or in connection with your use of
            our website or the products purchased from us.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            9. Indemnification
          </h2>
          <p>
            You agree to indemnify and hold DKU Performance and its affiliates,
            officers, directors, employees, and agents harmless from any claims,
            losses, liabilities, expenses, and damages, including legal fees,
            arising from your use of our website or any violation of these terms
            and conditions.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            10. Governing Law and Jurisdiction
          </h2>
          <p>
            These terms and conditions shall be governed by and construed in
            accordance with the laws of the United Kingdom. Any disputes arising
            under these terms and conditions shall be subject to the exclusive
            jurisdiction of the courts of the United Kingdom.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            11. Changes to the Terms and Conditions
          </h2>
          <p>
            We may update these terms and conditions from time to time without
            prior notice. The updated terms and conditions will be posted on our
            website, and the &quot;last updated&quot; date will be revised
            accordingly.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            12. Contact Us
          </h2>
          <p>
            If you have any questions or concerns about these terms and
            conditions or any other aspect of our website, please contact us at:
          </p>
          <p>
            <strong>DKU Performance:</strong>
          </p>
          <p>
            <strong>Address:</strong>
            <br />
            Bentley Mill Close
            <br />
            Bentley Mill Ind. Est.
            <br />
            Walsall, West Midlands
            <br />
            WS2 0BN
          </p>
          <p>
            <strong>Email:</strong>
            <br />
            enquiries@dkuperformance.co.uk
          </p>
          <p>
            <strong>Phone Number:</strong>
            <br />
            0121 502 4844
          </p>
        </div>
      </Section>

      <Newsletter />
    </>
  );
}
