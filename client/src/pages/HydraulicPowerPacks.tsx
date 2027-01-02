import { CheckCircle2 } from "lucide-react";

import { SpecTable } from "../components/site/SpecTable";
import { Container, Section, SurfaceCard, primaryButtonClass, secondaryButtonClass } from "../components/site/SitePrimitives";

const headers = ["Power pack", "Main use", "Electrical power", "Flow rate", "Pressure", "Reservoir"];

const rows = [
  ["Hydraulic bailer unit", "Hydraulic bailer", "3.7 kW", "20 L/min", "100 bar", "200 L"],
  ["Cylinder test power unit", "Hydraulic cylinder testing", "3.7 kW", "23 / 2.3 L/min", "550 bar", "300 L"],
  ["Hydraulic damper power unit", "Fail-safe hydraulic damper systems", "5.5 kW", "17 L/min", "140 bar", "500 L"],
  ["Oil transfer unit", "Oil transfer for tunnelling", "15 kW", "300 L/min", "20 bar", "1,500 L"],
  ["Geotechnical drilling power unit", "Geotechnical drilling rigs", "550 kW", "300 L/min", "350 bar", "2,000 L"],
];

const enquiryItems = [
  "The application, for example tunnelling, drilling, bailer or cylinder testing",
  "Pressure and flow rate you need",
  "Site power supply (voltage and frequency)",
  "Reservoir size required and installation location",
  "Delivery deadline and quantity",
];

const faqs = [
  {
    question: "Which power pack is right for my application?",
    answer: "Tell us the application and the pressure and flow you need. We will confirm the unit that suits it.",
  },
  {
    question: "Are the figures on this page final?",
    answer: "They are the manufacturer's published figures. Voltage, dimensions and exact configuration are confirmed on quotation.",
  },
];

function HydraulicPowerPacks() {
  return (
    <>
      <section className="border-b border-white/10 bg-marine-900 py-16 sm:py-20" id="hero">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-signal-500 sm:text-sm">Hydraulics</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Hydraulic Power Packs for Tunnelling, Drilling, Testing and Marine Applications
          </h1>
          <p className="mt-4 max-w-4xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">
            ANVA supplies hydraulic power packs, from small units for workshops to large systems for drilling and
            tunnelling projects, across the UAE and GCC.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={primaryButtonClass} href="/contact?product=hydraulic-power-packs">Request a Quote</a>
            <a className={secondaryButtonClass} href="/products-brands">All Products / Brands</a>
          </div>
        </Container>
      </section>

      <Section className="bg-marine-800-50">
        <Container>
          <h2 className="font-display text-3xl font-bold text-white">Power pack range and key figures</h2>
          <SurfaceCard className="mt-8">
            <SpecTable headers={headers} rows={rows} />
            <p className="mt-4 text-sm text-gray-400">
              Figures are taken from the manufacturer&apos;s published data. Final configuration, voltage and dimensions
              are confirmed when you request a quote.
            </p>
          </SurfaceCard>
        </Container>
      </Section>

      <Section className="bg-marine-900">
        <Container className="grid gap-6 lg:grid-cols-2">
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">What to include in your enquiry</h2>
            <ul className="mt-4 space-y-2 text-gray-300">
              {enquiryItems.map((item) => (
                <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-signal-500" />{item}</li>
              ))}
            </ul>
          </SurfaceCard>
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">Frequently asked questions</h2>
            <div className="mt-4 space-y-5 text-gray-300">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-semibold text-white">{faq.question}</h3>
                  <p className="mt-2">{faq.answer}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </Container>
      </Section>

      <Section className="bg-marine-800-50">
        <Container>
          <SurfaceCard className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-white">Request a quotation from ANVA Marine</h2>
              <p className="mt-3 max-w-3xl text-gray-300">
                Share the application, the pressure and flow you need, and your site power supply. ANVA will confirm
                the unit, price and delivery terms before any order is accepted.
              </p>
            </div>
            <a className={primaryButtonClass} href="/contact?product=hydraulic-power-packs">Send Enquiry</a>
          </SurfaceCard>
        </Container>
      </Section>
    </>
  );
}

export default HydraulicPowerPacks;
