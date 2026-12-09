import type { Metadata } from "next";
import { site, team } from "@/content/site";
import type { ServicePage } from "@/content/seo";

/** Entity @id values let every JSON-LD block point at the same organization node. */
const orgId = `${site.url}/#organization`;

export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", title, description, url: path, siteName: site.name, locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
  };
}

const phoneE164 = team.kumar.phoneHref.replace("tel:", "");

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": orgId,
    name: site.name,
    alternateName: [site.shortName, "Salonjaa Digital Solutions Bhubaneswar"],
    url: site.url,
    logo: `${site.url}/images/logo-mark.png`,
    image: `${site.url}/opengraph-image`,
    description: site.description,
    telephone: phoneE164,
    email: team.kumar.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line1,
      addressLocality: "Bhubaneswar",
      addressRegion: "Odisha",
      postalCode: site.address.postalCode,
      addressCountry: "IN",
    },
    geo: { "@type": "GeoCoordinates", ...site.geo },
    hasMap: site.mapsUrl,
    priceRange: "₹6,999 - ₹70,000",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    areaServed: [
      { "@type": "City", name: "Bhubaneswar" },
      { "@type": "City", name: "Cuttack" },
      { "@type": "City", name: "Sambalpur" },
      { "@type": "State", name: "Odisha" },
      { "@type": "Country", name: "India" },
    ],
    founder: [
      {
        "@type": "Person",
        name: team.kumar.name,
        jobTitle: team.kumar.role,
        sameAs: [team.kumar.github, team.kumar.linkedin],
      },
      {
        "@type": "Person",
        name: team.saroj.name,
        jobTitle: team.saroj.role,
      },
    ],
    sameAs: [
      site.mapsUrl,
      site.social.googleEntity,
      site.social.facebook,
      site.social.instagram,
      team.kumar.github,
      team.kumar.linkedin,
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    // Google's site-name system reads name/alternateName from this node on the homepage.
    alternateName: [site.shortName, "salonjaa.com"],
    inLanguage: "en-IN",
    publisher: { "@id": orgId },
  };
}

export function serviceSchema(page: ServicePage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.name,
    description: page.description,
    url: `${site.url}/${page.slug}`,
    serviceType: page.eyebrow,
    provider: { "@id": orgId },
    areaServed: [
      { "@type": "City", name: "Bhubaneswar" },
      { "@type": "State", name: "Odisha" },
    ],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function articleSchema({
  title,
  description,
  slug,
  publishedAt,
  authorName,
}: {
  title: string;
  description: string;
  slug: string;
  publishedAt: string;
  authorName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${site.url}/blog/${slug}`,
    datePublished: publishedAt,
    dateModified: publishedAt,
    inLanguage: "en-IN",
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: { "@id": orgId },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${site.url}/blog/${slug}`,
    },
  };
}

export function blogCollectionSchema(posts: { title: string; slug: string; publishedAt: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${site.name} Blog`,
    url: `${site.url}/blog`,
    inLanguage: "en-IN",
    publisher: { "@id": orgId },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${site.url}/blog/${post.slug}`,
      datePublished: post.publishedAt,
    })),
  };
}
