import { CheckCircle2 } from "lucide-react";

import { Container, Section, SurfaceCard, primaryButtonClass, secondaryButtonClass } from "../components/site/SitePrimitives";

const supervisionScope = [
  {
    title: "Pre-dock planning",
    text: "Planning the work before the vessel enters the yard, so the dock period starts with clear priorities.",
  },
  {
    title: "Scope review",
    text: "Reviewing the drydock work list and repair scope so owners understand what is included and what is not.",
  },
  {
    title: "Yard coordination",
    text: "Coordinating with the yard, the vessel team and shore contacts during the dock period.",
  },
  {
    title: "Repair progress follow-up",
    text: "Tracking repair progress and open items so issues are seen early and not left until the end.",
  },
  {
    title: "Variation review",
    text: "Reviewing yard variations and additional work requests before the owner accepts them.",
  },
  {
    title: "Return-to-service support",
    text: "Supporting close-out and the return-to-service stage, so the vessel leaves the yard ready to sail.",
  },
];

const enquiryItems = [
  "Vessel name, type and location",
  "Planned dock dates and yard name, if known",
  "Current drydock work list or defect list",
  "Class or survey requirements",
  "Known spares or material status",
];

function DrydockingSupervision() {
  return (
    <>
      <section className="border-b border-white/10 bg-marine-900 py-16 sm:py-20" id="hero">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-signal-500 sm:text-sm">Services</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Drydocking Supervision & Owner&apos;s Technical Representation
          </h1>
          <p className="mt-4 max-w-4xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">
            Drydock supervision and owner&apos;s representative support for vessels going into drydock in Dubai, from
            pre-dock planning through to return to service.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={primaryButtonClass} href="/contact">Plan drydock support</a>
            <a className={secondaryButtonClass} href="/services">Back to Services</a>
          </div>
        </Container>
      </section>

      <Section className="bg-marine-800-50">
        <Container>
          <h2 className="font-display text-3xl font-bold text-white">What drydocking supervision covers</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {supervisionScope.map((item) => (
              <SurfaceCard key={item.title}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-gray-300">{item.text}</p>
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-marine-900">
        <Container className="grid gap-6 lg:grid-cols-2">
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">Why owners use ANVA for supervision</h2>
            <ul className="mt-4 grid gap-3 text-gray-300">
              {[
                "Technical representation on the owner's side of the dock period",
                "Practical planning based on real drydock experience",
                "Clear follow-up on scope, progress and variations",
                "Coordination between owner, yard and vessel team during the dock period",
              ].map((item) => (
                <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-signal-500" />{item}</li>
              ))}
            </ul>
          </SurfaceCard>
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">What to include in your enquiry</h2>
            <ul className="mt-4 grid gap-3 text-gray-300">
              {enquiryItems.map((item) => (
                <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-signal-500" />{item}</li>
              ))}
            </ul>
          </SurfaceCard>
        </Container>
      </Section>

      <Section className="bg-marine-800-50">
        <Container>
          <div className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-marine-800/70 p-8 text-center sm:p-10">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Planning a drydock?</h2>
            <p className="mt-4 text-lg text-gray-300">Share the vessel details and dock dates for a practical supervision plan.</p>
            <a className={`${primaryButtonClass} mt-7`} href="/contact">Plan drydock support</a>
          </div>
        </Container>
      </Section>
    </>
  );
}

export default DrydockingSupervision;
