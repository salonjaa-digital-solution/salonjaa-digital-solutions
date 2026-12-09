/**
 * Search-facing copy: page titles, meta descriptions, and the landing-page
 * content for each service page. Keep claims here limited to what the rest of
 * the site already says — the FAQ answers and schema are built from this file,
 * so they must stay true to the plans, services, and about copy.
 */

export const homeSeo = {
  // Full brand name first: "Salonjaa" is an unfamiliar word that Google tends to
  // spell-correct to "Sanjana", so the exact phrase must lead the homepage title.
  title: "Salonjaa Digital Solutions | Web Design & SEO Bhubaneswar",
  description:
    "Custom websites, e-commerce portals, apps & SEO in Bhubaneswar, Odisha. Domain, hosting & support from ₹6,999. Talk directly to our team.",
};

export const homeFaqs: { question: string; answer: string }[] = [
  {
    question: "How much does a website cost in Bhubaneswar?",
    answer:
      "Salonjaa Digital Solutions offers website plans starting at ₹6,999 (Plan A Bronze, up to 5 pages) up to ₹70,000 (Plan E Diamond with 12 months priority support). Most businesses choose Plan C Gold at ₹21,000. Final pricing is confirmed after a free consultation.",
  },
  {
    question: "How long does it take to build a custom website?",
    answer:
      "A 5–7 page business website typically launches in 1 to 2 weeks, while custom e-commerce stores and booking portals take 2 to 4 weeks depending on features and content readiness.",
  },
  {
    question: "Do you include domain, hosting, and SEO?",
    answer:
      "Yes. We handle domain registration, hosting, SSL certificates, and ongoing maintenance. Every plan includes foundational SEO, with on-page and advanced SEO built into Silver, Gold, Platinum, and Diamond plans.",
  },
  {
    question: "Do you only work with clients in Bhubaneswar?",
    answer:
      "While our studio is based in Khandagiri, Bhubaneswar, we work with businesses across Odisha (Cuttack, Sambalpur, Puri, Rourkela) and nationwide across India via call, WhatsApp, and our online client portal.",
  },
];

export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  includes: string[];
  pricingNote?: string;
  faqs: { question: string; answer: string }[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "web-development-bhubaneswar",
    name: "Web Development in Bhubaneswar",
    title: "Web Development Company in Bhubaneswar | Salonjaa",
    description:
      "Custom responsive websites, e-commerce & booking portals in Bhubaneswar, Odisha. Next.js builds with domain, hosting & SSL from ₹6,999.",
    eyebrow: "Web & app development",
    h1: "Web Development in Bhubaneswar, Odisha",
    intro:
      "Salonjaa Digital Solutions designs and builds custom, responsive websites, e-commerce stores, booking portals and web apps for businesses in Bhubaneswar and across Odisha. You talk directly to the developer building your site, not an account manager.",
    includes: [
      "Custom, responsive design built around your brand, not a recycled template",
      "Mobile-first layouts that work across phones, tablets and desktops",
      "React and Next.js builds with SEO structure from the first line of code",
      "Contact forms, WhatsApp, Google Maps and social media integration",
      "Domain, hosting and SSL set up and managed by us",
    ],
    pricingNote:
      "Plans start at ₹6,999 (MRP). The final price is confirmed after a discussion with your designer.",
    faqs: [
      {
        question: "Do you build e-commerce and booking websites?",
        answer:
          "Yes. We build e-commerce stores and booking platforms, alongside brochure websites, web apps and mobile apps.",
      },
      {
        question: "Do you handle domain and hosting?",
        answer:
          "Yes. We set up and manage your domain, hosting and SSL, so you have one point of contact for the whole site.",
      },
      {
        question: "Where are you based?",
        answer:
          "We are based in Khandagiri, Bhubaneswar. We work with clients across Odisha and nationwide.",
      },
      {
        question: "Are your websites SEO-friendly?",
        answer:
          "Yes. Every plan includes basic SEO, and higher plans add on-page and advanced SEO.",
      },
    ],
  },
  {
    slug: "seo-services-bhubaneswar",
    name: "SEO Services in Bhubaneswar",
    title: "SEO Services in Bhubaneswar, Odisha | Salonjaa",
    description:
      "Technical & local SEO, Google Business optimization, and content marketing in Bhubaneswar, Odisha. Built into every site by Salonjaa.",
    eyebrow: "SEO & digital marketing",
    h1: "SEO Services in Bhubaneswar, Odisha",
    intro:
      "Search visibility starts with how a website is built. Every site we launch from Bhubaneswar includes SEO, and we offer ongoing content, social and campaign support so customers in Odisha keep finding your business after launch.",
    includes: [
      "On-page SEO: page titles, meta descriptions, headings and internal links",
      "Technical SEO: sitemap, robots rules, clean URLs and mobile-friendly pages",
      "Structured data that tells search engines what your business does and where it is",
      "A blog section and content aimed at what your customers search for",
      "Google Ads and Meta Ads campaigns",
      "Analytics set up so you can see visits and enquiries",
    ],
    faqs: [
      {
        question: "Is SEO included in a website plan?",
        answer:
          "Yes. Plan A includes basic SEO, Plan B adds on-page SEO, and Plans C to E include advanced SEO.",
      },
      {
        question: "Can you help my business show up in local searches in Bhubaneswar?",
        answer:
          "Yes. We write page titles, descriptions and content around the places and services your customers search for. No agency can guarantee a specific Google ranking, but we build the signals search engines use to decide.",
      },
      {
        question: "How do you measure results?",
        answer:
          "Analytics is part of our marketing service, so you can see how many people visit, which pages they use and where enquiries come from.",
      },
    ],
  },
  {
    slug: "ecommerce-website-bhubaneswar",
    name: "E-Commerce Website Development in Bhubaneswar",
    title: "E-Commerce Website Development Bhubaneswar | Salonjaa",
    description:
      "Custom online stores & Razorpay/UPI-ready e-commerce portals in Bhubaneswar, Odisha. Fast, mobile-first & SEO-ready by Salonjaa.",
    eyebrow: "E-commerce & online stores",
    h1: "E-Commerce Website Development in Bhubaneswar",
    intro:
      "Sell products or accept online bookings across Odisha and India with a custom e-commerce website built for speed, mobile checkout, and search visibility. We integrate Razorpay, UPI, WhatsApp order enquiries, and inventory-friendly product catalogues without bloated templates.",
    includes: [
      "Custom product catalogues with fast WebP/AVIF imagery and category filtering",
      "Razorpay and UPI payment gateway integration with automated receipts",
      "WhatsApp order & enquiry workflows for local retail and showrooms",
      "Mobile-first checkout and SEO-ready product & category URLs",
      "Domain, hosting, SSL and ongoing technical support managed by our team",
    ],
    pricingNote:
      "Custom e-commerce builds typically align with Plan C (Gold, ₹21,000) to Plan E (Diamond, ₹70,000) depending on catalogue size and payment workflows.",
    faqs: [
      {
        question: "Do you integrate Razorpay and UPI payments?",
        answer:
          "Yes. We integrate Razorpay checkout supporting UPI, cards, netbanking, and wallets, along with invoice and receipt workflows.",
      },
      {
        question: "Can customers enquire or order via WhatsApp?",
        answer:
          "Yes. For retail showrooms like Ridhi Sidhi in Sambalpur, we build product showcases with direct WhatsApp enquiry and consultation booking.",
      },
      {
        question: "Will my online store be SEO-friendly?",
        answer:
          "Yes. We structure clean URLs, fast-loading Next.js pages, OpenGraph tags, and structured data so your products and brand can rank on Google.",
      },
    ],
  },
  {
    slug: "ui-ux-design-bhubaneswar",
    name: "UI/UX Design in Bhubaneswar",
    title: "UI/UX Design & Prototyping in Bhubaneswar | Salonjaa",
    description:
      "Custom Figma UI/UX design, design systems & mobile-first prototyping in Bhubaneswar, Odisha. Built for conversions by Salonjaa.",
    eyebrow: "Product & UI/UX design",
    h1: "Product & UI/UX Design in Bhubaneswar",
    intro:
      "Great websites and apps start with clear user journeys. We design bespoke interfaces in Figma around your brand and customers — never recycled templates — then build them directly in React and Next.js so nothing is lost in hand-off.",
    includes: [
      "Bespoke Figma UI/UX wireframes and interactive prototypes before coding",
      "Reusable design systems with consistent typography, spacing and brand tokens",
      "Mobile-first layouts tested for thumb reach, readability and fast actions",
      "Conversion-focused landing pages, booking flows and client portals",
      "Seamless hand-off from design to our in-house full-stack developers",
    ],
    pricingNote:
      "UI/UX design is included in all website plans starting at ₹6,999, or available as a dedicated design sprint for web and mobile apps.",
    faqs: [
      {
        question: "Do you use pre-made templates?",
        answer:
          "No. Every layout, component, and design system is tailored to your brand and business goals.",
      },
      {
        question: "Can you redesign an existing slow or outdated website?",
        answer:
          "Yes. We audit your current user flow, redesign the interface in Figma, and rebuild it on a fast, mobile-first Next.js stack.",
      },
      {
        question: "Do you provide Figma files and design systems?",
        answer:
          "Yes. We prototype in Figma and keep a consistent design system across your marketing site, portals, and future features.",
      },
    ],
  },
  {
    slug: "web-development-cuttack",
    name: "Web Development in Cuttack",
    title: "Web Development Company in Cuttack, Odisha | Salonjaa",
    description:
      "Custom websites, e-commerce stores & SEO for businesses in Cuttack, Odisha. Fast Next.js builds with domain, hosting & SSL from ₹6,999.",
    eyebrow: "Web development · Cuttack",
    h1: "Web Development in Cuttack, Odisha",
    intro:
      "Salonjaa Digital Solutions builds custom, mobile-first websites, e-commerce stores, and booking portals for businesses, clinics, and retailers across Cuttack and the Twin City region. Work directly with our Bhubaneswar-based developers and marketing team from first wireframe to launch.",
    includes: [
      "Custom responsive design built around your brand — never recycled templates",
      "Fast Next.js & React websites with on-page and local SEO baked in",
      "WhatsApp, contact forms, Google Maps and Razorpay/UPI integrations",
      "Domain registration, hosting, SSL certificates and ongoing maintenance",
      "Direct communication via call, WhatsApp and our online client portal",
    ],
    pricingNote:
      "Plans start at ₹6,999 (Plan A Bronze) up to ₹70,000 (Plan E Diamond). Final pricing is confirmed after a free consultation.",
    faqs: [
      {
        question: "Do you serve businesses in Cuttack from Bhubaneswar?",
        answer:
          "Yes. We are based nearby in Khandagiri, Bhubaneswar and regularly serve businesses across Cuttack and the Twin City area via in-person or online consultations.",
      },
      {
        question: "What is included in your Cuttack website packages?",
        answer:
          "Every plan includes mobile-responsive design, basic to advanced SEO, contact forms, Google Maps integration, and domain/hosting management.",
      },
      {
        question: "Can you help my Cuttack business rank on Google?",
        answer:
          "Yes. We build clean technical SEO, local structured data, and fast-loading pages designed to support local search visibility in Cuttack and Odisha.",
      },
    ],
  },
  {
    slug: "web-development-sambalpur",
    name: "Web Development in Sambalpur",
    title: "Web Development Company in Sambalpur, Odisha | Salonjaa",
    description:
      "Custom websites, retail showcases & SEO for businesses in Sambalpur, Odisha. Mobile-first Next.js builds with WhatsApp & hosting from ₹6,999.",
    eyebrow: "Web development · Sambalpur",
    h1: "Web Development in Sambalpur, Odisha",
    intro:
      "From retail showrooms like Ridhi Sidhi in Sambalpur to clinics and growing service businesses across Western Odisha, Salonjaa Digital Solutions builds fast, mobile-first websites, e-commerce portals, and local SEO campaigns handled by one dedicated team.",
    includes: [
      "Custom product showcases, e-commerce stores and booking websites",
      "Direct WhatsApp enquiry and consultation workflows for local shoppers",
      "Mobile-first layouts optimized for fast browsing across Odisha",
      "Local SEO, Google Maps integration and structured data built in",
      "End-to-end domain, hosting, SSL and support via our client portal",
    ],
    pricingNote:
      "Plans start at ₹6,999 (MRP). Reach out on WhatsApp or via our contact form for a tailored quote.",
    faqs: [
      {
        question: "Have you built websites for businesses in Sambalpur?",
        answer:
          "Yes. We built the online showcase for Ridhi Sidhi (ridhisidhigarments.shop), a menswear showroom in Sambalpur, Odisha, complete with product categories and WhatsApp styling enquiries.",
      },
      {
        question: "How do we collaborate if we are in Sambalpur?",
        answer:
          "You work directly with our developer and marketing lead via phone, WhatsApp, and our online client portal where you can track your plan, domain status, and payments.",
      },
      {
        question: "Do you handle domain, hosting, and SEO together?",
        answer:
          "Yes. One team manages your design, development, domain, hosting, SSL, and SEO so nothing gets lost between separate vendors.",
      },
    ],
  },
];

/** Routes that should never appear in search results. */
export const privateRoutes = ["/admin", "/account", "/login", "/forgot-password", "/reset-password", "/api/"];
