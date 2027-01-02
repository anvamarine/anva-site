import { CheckCircle2 } from "lucide-react";

import { SpecTable } from "../components/site/SpecTable";
import { Container, Section, SurfaceCard, primaryButtonClass, secondaryButtonClass } from "../components/site/SitePrimitives";

const headers = ["Test rig", "Main use", "Electrical power", "Flow rate", "Pressure"];

const rows = [
  ["Static test bench", "Static testing of valves, motors, manifolds and cylinders", "37 / 45 kW", "108 or 135 L/min", "350 bar"],
  ["Pump test bench", "Dynamic testing of open-loop and closed-loop pumps", "90 / 132 / 160 / 200 kW", "300 or 600 L/min", "420 bar"],
  ["Cylinder cum valve test rig", "Hydraulic cylinder and valve testing", "7.5 kW", "40/6 L/min", "700 bar"],
  ["Relief valve test rig", "Relief valve testing", "15 kW", "20 L/min", "350 bar"],
];

const enquiryItems = [
  "The components to be tested (cylinders, valves, pumps, motors or manifolds)",
  "Pressure and flow rate you need",
  "Site power supply (voltage and frequency)",
  "Test standard or procedure you follow",
  "Delivery deadline and quantity",
];

const faqs = [
  {
    question: "Which test rig do I need?",
    answer: "Tell us the components to be tested and the pressure and flow you need. We will confirm the rig that suits them.",
  },
  {
    question: "Can a rig be adapted to my components?",
    answer: "Send the component details and we will confirm what can be supplied before any order.",
  },
];

function HydraulicTestRigs() {
  return (
    <>
      <section className="border-b border-white/10 bg-marine-900 py-16 sm:py-20" id="hero">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-signal-500 sm:text-sm">Hydraulics</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Hydraulic Test Rigs for Cylinders, Valves, Pumps and Motors
          </h1>
          <p className="mt-4 max-w-4xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">
            ANVA supplies hydraulic test rigs for workshops, shipyards and maintenance teams in the UAE and GCC. Each
            rig is matched to the pressure, flow and power your tests need.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={primaryButtonClass} href="/contact?product=hydraulic-test-rigs">Request a Quote</a>
            <a className={secondaryButtonClass} href="/products-brands">All Products / Brands</a>
          </div>
        </Container>
      </section>

      <Section className="bg-marine-800-50">
        <Container>
          <h2 className="font-display text-3xl font-bold text-white">Test rig range and key figures</h2>
          <SurfaceCard className="mt-8">
            <SpecTable headers={headers} rows={rows} />
            <p className="mt-4 text-sm text-gray-400">
              Figures are taken from the manufacturer&apos;s published data. Voltage, dimensions and exact configuration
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
                Tell us the components to be tested and the pressure and flow you need. ANVA will confirm the rig,
                price and delivery terms before any order is accepted.
              </p>
            </div>
            <a className={primaryButtonClass} href="/contact?product=hydraulic-test-rigs">Send Enquiry</a>
          </SurfaceCard>
        </Container>
      </Section>
    </>
  );
}

export default HydraulicTestRigs;
