import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { site } from "@/content/site";
import { blogCollectionSchema, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionReveal, SectionRevealItem } from "@/components/ui/SectionReveal";

export const metadata: Metadata = pageMetadata({
  path: "/blog",
  title: "Web Design & SEO Blog for Odisha Businesses | Salonjaa",
  description:
    "Actionable guides on website cost, Next.js performance, local SEO, and digital growth for businesses in Bhubaneswar and Odisha.",
});

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd
        data={[
          blogCollectionSchema(blogPosts),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />

      <section className="relative pb-20 pt-36 sm:pt-44">
        <div className="container-app max-w-4xl">
          <SectionReveal>
            <SectionLabel>Insights &amp; guides</SectionLabel>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Web Development &amp; SEO Blog
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Practical guides from {site.name} on website pricing, Next.js performance, and local SEO for businesses in
              Bhubaneswar and across Odisha.
            </p>
          </SectionReveal>

          <SectionReveal as="div" stagger={0.08} className="mt-12 grid gap-6">
            {blogPosts.map((post) => (
              <SectionRevealItem key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="block" data-cursor-hover>
                  <GlassCard className="transition-colors hover:border-cyan/40">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-text-muted">
                      <span className="font-display font-semibold uppercase tracking-wider text-cyan">
                        {post.category}
                      </span>
                      <span>•</span>
                      <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                      <span>•</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-semibold text-white sm:text-2xl">{post.title}</h2>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">{post.description}</p>
                    <p className="mt-4 text-sm font-medium text-cyan">Read article →</p>
                  </GlassCard>
                </Link>
              </SectionRevealItem>
            ))}
          </SectionReveal>
        </div>
      </section>
    </>
  );
}
