import type { Metadata } from "next";
import { site, team } from "@/content/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";

export const metadata: Metadata = pageMetadata({
  path: "/terms-of-use",
  title: `Terms of Use | ${site.shortName}`,
  description: `Terms of Use for ${site.name} (${site.url}) covering website, app, SEO, domain & hosting engagements.`,
});

export default function TermsOfUsePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms of Use", path: "/terms-of-use" },
          ]),
        ]}
      />
      <section className="relative pb-20 pt-36 sm:pt-44">
        <div className="container-app max-w-3xl">
          <SectionLabel>Legal</SectionLabel>
          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">Terms of Use</h1>
          <p className="mt-4 text-sm text-text-muted">Last updated: December 2026</p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-text-secondary sm:text-base">
            <div>
              <h2 className="font-display text-xl font-semibold text-white">1. Services &amp; Scope</h2>
              <p className="mt-2">
                {site.name} provides custom web and app development, UI/UX design, SEO, digital marketing, and domain
                &amp; hosting management. Final project scope, deliverables, timelines, and pricing are confirmed with
                each client prior to project kickoff.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white">2. Payments &amp; Support</h2>
              <p className="mt-2">
                Plan prices listed on {site.url} (Plan A Bronze through Plan E Diamond) are MRP reference tiers.
                Support duration (3 days to 12 months) and maintenance terms depend on the selected plan and agreed
                project scope.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white">3. Intellectual Property</h2>
              <p className="mt-2">
                Upon full payment, custom client deliverables transfer as agreed in the project proposal. All site
                content, branding, and code on {site.url} belong to {site.name}.
              </p>
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-white">4. Contact</h2>
              <p className="mt-2">
                Questions about these terms can be directed to{" "}
                <a href={`mailto:${team.kumar.email}`} className="text-cyan hover:text-white">
                  {team.kumar.email}
                </a>{" "}
                or {team.kumar.phone}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
