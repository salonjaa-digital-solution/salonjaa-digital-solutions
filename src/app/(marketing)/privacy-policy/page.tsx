import type { Metadata } from "next";
import { site, team } from "@/content/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = pageMetadata({
  path: "/privacy-policy",
  title: `Privacy Policy | ${site.shortName}`,
  description: `Privacy Policy for ${site.name} (${site.url}). How we handle contact enquiries, client portal data, and payments.`,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ]}
      />
      <section className="relative pb-20 pt-36 sm:pt-44">
        <div className="container-app max-w-3xl">
          <SectionLabel>Legal</SectionLabel>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-text-muted">Last updated: December 2026</p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-text-secondary sm:text-base">
            <div>
              <h2 className="font-display text-xl font-semibold text-white">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit our contact form, book a consultation, or use the {site.name} client portal, we
                collect the details you provide — such as your name, email address, phone number, business name, and
                project requirements.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white">2. How We Use Your Information</h2>
              <p className="mt-2">
                We use your information strictly to respond to project enquiries, manage your website, domain, and
                hosting services, send payment receipts, and provide customer support. We never sell or rent your
                personal data to third parties.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white">3. Payments &amp; Analytics</h2>
              <p className="mt-2">
                Online payments processed through the client portal are handled securely by Razorpay. We may use
                Google Analytics to understand aggregated website traffic and improve site performance.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white">4. Contact Us</h2>
              <p className="mt-2">
                For any privacy questions or data removal requests, contact {site.name} at{" "}
                <a href={`mailto:${team.kumar.email}`} className="text-cyan hover:text-white">
                  {team.kumar.email}
                </a>{" "}
                or write to {site.address.full}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
