import { CheckCircle2 } from "lucide-react";

import { SpecTable } from "./SpecTable";
import { Container, Section, SurfaceCard, primaryButtonClass, secondaryButtonClass } from "./SitePrimitives";

export type ProductLandingProps = {
  eyebrow: string;
  title: string;
  intro: string;
  cardsHeading: string;
  cards: { title: string; text: string }[];
  tableHeading?: string;
  tableHeaders?: string[];
  tableRows?: string[][];
  tableNote?: string;
  enquiryItems: string[];
  faqs: { question: string; answer: string }[];
  productSlug: string;
  ctaTitle: string;
  ctaText: string;
};

export function ProductLandingPage(props: ProductLandingProps) {
  return (
    <>
      <section className="border-b border-white/10 bg-marine-900 py-16 sm:py-20" id="hero">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-signal-500 sm:text-sm">{props.eyebrow}</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            {props.title}
          </h1>
          <p className="mt-4 max-w-4xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">{props.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={primaryButtonClass} href={`/contact?product=${props.productSlug}`}>Request a Quote</a>
            <a className={secondaryButtonClass} href="/products-brands">All Products / Brands</a>
          </div>
        </Container>
      </section>

      <Section className="bg-marine-800-50">
        <Container>
          <h2 className="font-display text-3xl font-bold text-white">{props.cardsHeading}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {props.cards.map((card) => (
              <SurfaceCard key={card.title}>
                <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-3 text-gray-300">{card.text}</p>
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </Section>

      {props.tableHeaders && props.tableRows ? (
        <Section className="bg-marine-900">
          <Container>
            <h2 className="font-display text-3xl font-bold text-white">{props.tableHeading}</h2>
            <SurfaceCard className="mt-8">
              <SpecTable headers={props.tableHeaders} rows={props.tableRows} />
              {props.tableNote ? <p className="mt-4 text-sm text-gray-400">{props.tableNote}</p> : null}
            </SurfaceCard>
          </Container>
        </Section>
      ) : null}

      <Section className="bg-marine-800-50">
        <Container className="grid gap-6 lg:grid-cols-2">
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">What to include in your enquiry</h2>
            <ul className="mt-4 space-y-2 text-gray-300">
              {props.enquiryItems.map((item) => (
                <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-signal-500" />{item}</li>
              ))}
            </ul>
          </SurfaceCard>
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">Frequently asked questions</h2>
            <div className="mt-4 space-y-5 text-gray-300">
              {props.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-semibold text-white">{faq.question}</h3>
                  <p className="mt-2">{faq.answer}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </Container>
      </Section>

      <Section className="bg-marine-900">
        <Container>
          <SurfaceCard className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-white">{props.ctaTitle}</h2>
              <p className="mt-3 max-w-3xl text-gray-300">{props.ctaText}</p>
            </div>
            <a className={primaryButtonClass} href={`/contact?product=${props.productSlug}`}>Send Enquiry</a>
          </SurfaceCard>
        </Container>
      </Section>
    </>
  );
}
