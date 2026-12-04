import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/content/blog";
import { articleSchema, breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { GradientButton } from "@/components/ui/GradientButton";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: post.seoTitle,
    description: post.description,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: post.title,
            description: post.description,
            slug: post.slug,
            publishedAt: post.publishedAt,
            authorName: post.author,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <article className="relative pb-20 pt-36 sm:pt-44">
        <div className="container-app max-w-3xl">
          <Link href="/blog" className="text-sm text-cyan hover:text-white">
            ← Back to all articles
          </Link>

          <header className="mt-6">
            <SectionLabel>{post.category}</SectionLabel>
            <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-5xl">{post.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-text-muted">
              <span>
                By <strong className="text-white">{post.author}</strong> ({post.authorRole})
              </span>
              <span>•</span>
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>
          </header>

          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold text-white">{section.heading}</h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-text-secondary">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <div className="card-glass mt-14 p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-white">
              Need a fast, SEO-ready website in Bhubaneswar?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Explore our{" "}
              <Link href="/web-development-bhubaneswar" className="text-cyan hover:text-white">
                web development services
              </Link>
              ,{" "}
              <Link href="/seo-services-bhubaneswar" className="text-cyan hover:text-white">
                SEO services
              </Link>
              , or{" "}
              <Link href="/#plans" className="text-cyan hover:text-white">
                website plans starting at ₹6,999
              </Link>
              .
            </p>
            <div className="mt-5">
              <GradientButton href="/#contact">Start Your Project</GradientButton>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
