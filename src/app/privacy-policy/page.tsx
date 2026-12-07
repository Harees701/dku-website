import PageHero from "@/components/PageHero";
import Newsletter from "@/components/Newsletter";
import { Section } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

const description =
  "How DKU Performance collects, uses, discloses and safeguards your personal information when you use our website.";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        breadcrumb="Privacy Policy"
        eyebrow="Legal"
        title={
          <>
            Privacy <span className="text-accent">Policy</span>
          </>
        }
        sub="How we collect, use, disclose and safeguard your personal information when you visit our website."
      />

      <Section className="py-16 md:py-24">
        <div className="mx-auto max-w-3xl space-y-6 text-muted leading-relaxed">
          <p>
            <em>Last updated: 01-August-2023</em>
          </p>

          <p>
            Thank you for visiting DKU Performance (&quot;us,&quot;
            &quot;we,&quot; or &quot;our&quot;). This privacy policy outlines
            how we collect, use, disclose, and safeguard your personal
            information when you visit our website. By accessing or using our
            website, you agree to the terms of this privacy policy. If you do
            not agree with our practices, please do not use our website.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            1. Information We Collect
          </h2>
          <p>
            a) <strong>Personal Information:</strong> We may collect personally
            identifiable information (PII) that you voluntarily provide us when
            you use our website, such as your name, email address, postal
            address, and phone number.
          </p>
          <p>
            b) <strong>Payment Information:</strong> We may collect payment
            information, such as credit card details when you make a purchase on
            our website.
          </p>
          <p>
            c) <strong>Non-Personal Information:</strong> We may automatically
            collect non-personal information about your visit, such as your IP
            address, browser type, device information, and browsing patterns on
            our website.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            2. Use of Information
          </h2>
          <p>a) We use your personal information to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>Process and fulfil your orders.</li>
            <li>Respond to your enquiries and provide customer support.</li>
            <li>
              Send you updates, newsletters, and marketing communications (with
              your consent)
            </li>
            <li>
              Improve and personalise your browsing experience on our website.
            </li>
            <li>
              Prevent fraudulent activities and ensure the security of our
              website.
            </li>
            <li>Comply with legal obligations.</li>
          </ul>
          <p>
            b) We may use non-personal information for analytical purposes, to
            track trends, and to improve the performance and usability of our
            website.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            3. Disclosure of Information
          </h2>
          <p>a) We may share your personal information with:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              trusted third-party service providers who assist us in operating
              our website or providing services to you (e.g., payment
              processors, shipping partners)
            </li>
            <li>Marketing and advertising partners (with your consent)</li>
            <li>
              Law enforcement agencies or government authorities, if required by
              law or to protect our legal rights
            </li>
          </ul>
          <p>
            b) We will not sell, rent, or lease your personal information to any
            third parties without your consent.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            4. Cookies and Similar Technologies
          </h2>
          <p>
            a) We may use cookies, web beacons, and similar technologies to
            collect information about browsing preferences and enhance user
            experience.
          </p>
          <p>
            b) You can manage your cookie preferences through your web browser
            settings. Please note that disabling cookies may limit certain
            website features and functionality.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            5. Data Security
          </h2>
          <p>
            a) We implement reasonable security measures to protect your
            personal information from unauthorised access, alteration,
            disclosure, or destruction.
          </p>
          <p>
            b) While we strive to protect your information, please understand
            that no method of transmission over the Internet or electronic
            storage is 100% secure, and we cannot guarantee absolute security.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            6. Links to Third-Party Websites
          </h2>
          <p>
            Our website may contain links to third-party websites. We are not
            responsible for the privacy practices or content of these websites.
            We recommend reviewing the privacy policies of any third-party sites
            you visit.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            7. Your Rights
          </h2>
          <p>You have certain rights regarding your personal information:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              Right to access: You can request access to the personal
              information we hold about you.
            </li>
            <li>
              Right to rectification: You can request correction of any
              inaccurate or incomplete information.
            </li>
            <li>
              Right to erasure: You can request the deletion of your personal
              information under certain circumstances.
            </li>
            <li>
              Right to object: You can object to the processing of your personal
              information in certain situations.
            </li>
          </ul>
          <p>
            To exercise any of these rights or for any privacy-related
            enquiries, please contact us using the contact details provided at
            the end of this policy.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            8. Children&apos;s Privacy
          </h2>
          <p>
            Our website is not intended for children under the age of 16. We do
            not knowingly collect personal information from children. If you are
            a parent or guardian and believe that your child has provided us
            with personal information, please contact us, and we will promptly
            delete such information.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            9. Changes to the Privacy Policy
          </h2>
          <p>
            We may update this privacy policy from time to time to reflect
            changes in our practices or for other operational, legal, or
            regulatory reasons. The updated policy will be posted on our
            website, and the &quot;last updated&quot; date will be revised
            accordingly.
          </p>

          <h2 className="font-display pt-4 text-2xl text-foreground">
            10. Contact Us
          </h2>
          <p>
            If you have any questions or concerns about this privacy policy or
            our data practices, please get in touch with us at:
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
