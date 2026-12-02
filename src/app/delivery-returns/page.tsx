import PageHero from "@/components/PageHero";
import Newsletter from "@/components/Newsletter";
import { Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

const description =
  "Our procedures for the delivery of products and the process for returns and refunds at DKU Performance.";

export const metadata = pageMeta({
  title: "Delivery and Returns Policy",
  description,
  path: "/delivery-returns",
});

export default function DeliveryReturnsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Delivery & Returns"
        eyebrow="Legal"
        title={
          <>
            Delivery &amp; <span className="text-accent">Returns</span>
          </>
        }
        sub="Our procedures for the delivery of products and the process for returns and refunds."
      />

      <Section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6 text-muted leading-relaxed">
          <p>
            <em>Last updated: 01-August-2023</em>
          </p>

          <p>
            Thank you for shopping with DKU Performance (&quot;us,&quot;
            &quot;we,&quot; or &quot;our&quot;). This Delivery and Returns
            Policy explains our procedures for the delivery of products and
            outlines the process for returns and refunds. By making a purchase
            on our website, you agree to the terms of this policy.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            1. Delivery Information
          </h2>
          <p>
            a) We strive to process and ship orders as quickly as possible. Once
            your order is confirmed and payment is received, we will make
            reasonable efforts to dispatch it within 1-3 business days.
          </p>
          <p>
            b) Delivery times may vary depending on your location and the
            shipping method selected at checkout.
          </p>
          <p>
            c) Please provide accurate shipping information, including your full
            name, address, and contact details. We are not responsible for
            delays or non-delivery resulting from incorrect or incomplete
            address details.
          </p>
          <p>
            d) You will receive a shipping confirmation email once your order
            has been dispatched. This email will include tracking information so
            you can monitor the status of your delivery.
          </p>
          <p>
            e) We may offer free shipping promotions from time to time. Please
            refer to the specific promotion terms for eligibility and
            conditions.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            2. Shipping Methods and Costs
          </h2>
          <p>
            a) We offer various shipping methods, including standard shipping
            and expedited shipping. The available shipping options and
            associated costs will be displayed during the checkout process.
          </p>
          <p>
            b) Shipping costs are non-refundable, except in cases where we have
            made an error in fulfilling your order.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            3. Returns and Refunds
          </h2>
          <p>
            a) We want you to be satisfied with your purchase. If for any reason
            you are not happy with the product you received, you may return it
            within 30 days from the date of delivery.
          </p>
          <p>
            b) To be eligible for a return, the item must be in its original
            condition, unused, and in the original packaging. It must also have
            all the original tags and labels attached.
          </p>
          <p>
            c) To initiate a return, please contact our customer support team or
            use a return request form on our website. We will provide you with
            further instructions and a return authorization if required.
          </p>
          <p>
            d) The cost of return shipping is the responsibility of the
            customer, except in cases where we have sent the wrong item or a
            defective product.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            4. Refund Process
          </h2>
          <p>
            a) Once we receive and inspect the returned item, we will notify you
            of the approval or rejection of your refund.
          </p>
          <p>
            b) If your return is approved, we will initiate a refund to your
            original payment method. Please note that it may take some time for
            the refund to be processed and reflected in your account.
          </p>
          <p>
            c) Shipping costs (if applicable) and any applicable taxes are
            non-refundable.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            5. Damaged or Defective Items
          </h2>
          <p>
            a) If you receive a damaged or defective product, please contact us
            immediately. We will arrange for a replacement or issue a full
            refund, including return shipping costs.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            6. Exchanges
          </h2>
          <p>
            We currently do not offer direct exchanges. If you wish to exchange
            an item, please initiate a return as per the instructions provided
            in section 3 above and place a new order for the desired item.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            7. Contact Us
          </h2>
          <p>
            If you have any questions or concerns about our Delivery and Returns
            Policy or need assistance with a return, please get in touch with us
            at:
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
