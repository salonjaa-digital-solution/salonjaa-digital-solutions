import { team } from "@/content/site";

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  author: string;
  authorRole: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "website-development-cost-bhubaneswar",
    title: "Website Development Cost in Bhubaneswar (2026 Price Breakdown)",
    seoTitle: "Website Development Cost in Bhubaneswar (2026) | Salonjaa",
    description:
      "Transparent breakdown of website design & development costs in Bhubaneswar, Odisha — from ₹6,999 starter sites to custom e-commerce portals.",
    category: "Pricing Guides",
    publishedAt: "2026-12-02",
    readingTime: "4 min read",
    author: team.kumar.name,
    authorRole: team.kumar.role,
    sections: [
      {
        heading: "What determines website cost in Bhubaneswar?",
        paragraphs: [
          "The cost of building a business website in Bhubaneswar depends on page count, custom UI/UX design, payment or booking integrations, and ongoing SEO & maintenance. Template-based brochure sites cost less upfront, while custom Next.js portals built for speed and conversions require dedicated engineering.",
          "At Salonjaa Digital Solutions, we publish transparent INR pricing tiers so local businesses, clinics, and retail showrooms know what to expect before a single call.",
        ],
      },
      {
        heading: "Salonjaa website plans: ₹6,999 to ₹70,000",
        paragraphs: [
          "Plan A (Bronze — ₹6,999 MRP) covers up to 5 mobile-responsive pages with basic SEO, contact form, social links, and Google Map integration — ideal for clinics, consultants, and new local businesses.",
          "Plan B (Silver — ₹10,000 MRP) expands to 7 pages with on-page SEO, WhatsApp integration, and a blog section. Plan C (Gold — ₹21,000 MRP) is our most popular tier with up to 10 pages, advanced SEO, and 1 month of post-launch support.",
          "For larger catalogues, booking systems, or long-term priority support, Plan D (Platinum — ₹40,000) and Plan E (Diamond — ₹70,000) add up to 15 pages, live chat, portfolio galleries, and up to 12 months of support.",
        ],
      },
      {
        heading: "Don't overlook domain, hosting, SSL & SEO",
        paragraphs: [
          "Many agencies quote a low build price and later charge extra for domain registration, SSL certificates, or basic on-page SEO. Make sure your quote clarifies who manages your hosting, backups, and Google Search Console setup from day one.",
        ],
      },
    ],
  },
  {
    slug: "local-seo-google-maps-bhubaneswar",
    title: "How to Rank Your Local Business on Google Maps in Bhubaneswar",
    seoTitle: "Rank on Google Maps in Bhubaneswar: Local SEO Guide | Salonjaa",
    description:
      "Step-by-step local SEO and Google Business Profile checklist to help Bhubaneswar shops, clinics, and service providers rank higher on Google.",
    category: "Local SEO",
    publishedAt: "2026-12-02",
    readingTime: "5 min read",
    author: team.saroj.name,
    authorRole: team.saroj.role,
    sections: [
      {
        heading: "1. Optimize your Google Business Profile (GBP)",
        paragraphs: [
          "Your Google Business Profile is the single strongest signal for 'near me' searches in Bhubaneswar — whether someone is in Khandagiri, Patia, Saheed Nagar, or Jayadev Vihar.",
          "Choose the most accurate primary category, list all core services with clear descriptions, upload real photos of your workspace or storefront, and keep your business hours updated.",
        ],
      },
      {
        heading: "2. Keep Name, Address & Phone (NAP) identical everywhere",
        paragraphs: [
          "Google cross-checks your website footer, LocalBusiness JSON-LD schema, Facebook, Instagram, and Indian directories like Justdial, Sulekha, and IndiaMART. Even minor mismatches in your street address or phone format can dilute local trust signals.",
        ],
      },
      {
        heading: "3. Connect your GBP to fast, location-focused service pages",
        paragraphs: [
          "Linking your Google Business Profile to a mobile-first, fast-loading website with clear Bhubaneswar and Odisha service pages reinforces relevance. Combine this with genuine customer reviews that mention your service and city naturally.",
        ],
      },
    ],
  },
  {
    slug: "custom-nextjs-website-vs-templates",
    title: "Custom Next.js Websites vs. Recycled Templates for Small Businesses",
    seoTitle: "Custom Next.js Website vs Templates | Salonjaa Bhubaneswar",
    description:
      "Why custom React & Next.js websites outperform bloated templates on Core Web Vitals, mobile UX, and Google rankings for growing businesses.",
    category: "Web Development",
    publishedAt: "2026-12-02",
    readingTime: "4 min read",
    author: team.kumar.name,
    authorRole: team.kumar.role,
    sections: [
      {
        heading: "The hidden cost of heavy pre-made templates",
        paragraphs: [
          "Off-the-shelf themes often ship dozens of unused plugins, render-blocking scripts, and generic layouts. On mobile networks across Odisha, slow first-contentful paint and layout shifts hurt both user trust and Core Web Vitals.",
        ],
      },
      {
        heading: "Why we build with React, Next.js & Tailwind CSS",
        paragraphs: [
          "With Next.js App Router, pages are server-rendered with clean semantic HTML, automatic image optimization (WebP/AVIF), built-in sitemaps, and structured JSON-LD metadata from the first line of code.",
          "It also means your site can grow seamlessly into a booking portal, Razorpay e-commerce store, or custom client dashboard without starting over.",
        ],
      },
    ],
  },
];
