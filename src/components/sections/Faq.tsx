import { homeFaqs } from "@/content/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionReveal, SectionRevealItem } from "@/components/ui/SectionReveal";

export function Faq() {
  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="container-app max-w-4xl">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          lede="Clear answers on website pricing, timelines, hosting, and SEO in Bhubaneswar."
        />
        <SectionReveal as="div" stagger={0.08} className="mt-12 space-y-4">
          {homeFaqs.map((faq) => (
            <SectionRevealItem key={faq.question}>
              <div className="card-glass p-6">
                <h3 className="font-display text-base font-semibold text-white sm:text-lg">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{faq.answer}</p>
              </div>
            </SectionRevealItem>
          ))}
        </SectionReveal>
      </div>
    </section>
  );
}
