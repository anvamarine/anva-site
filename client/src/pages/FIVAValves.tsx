import { CheckCircle2 } from "lucide-react";

import { Container, Section, SurfaceCard, primaryButtonClass, secondaryButtonClass } from "../components/site/SitePrimitives";

const engineTypes = ["MAN B&W ME engines", "MAN B&W ME-C engines", "MAN B&W ME-B engines"];

const supplyNames = [
  "FIVA valves for MAN B&W ME engines",
  "FIVA valves for MAN B&W ME-C engines",
  "FIVA valves for MAN B&W ME-B engines",
];

const enquiryItems = [
  "Engine maker, type and serial number, for example MAN B&W ME-C",
  "Number of cylinders and the cylinder the valve is for",
  "FIVA part number or maker's drawing reference, if you have it",
  "Vessel name, port and the date you need it by",
  "Whether you need a new or an overhauled unit",
];

function FIVAValves() {
  return (
    <>
      <section className="border-b border-white/10 bg-marine-900 py-16 sm:py-20" id="hero">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-signal-500 sm:text-sm">Spares</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            FIVA Valves for MAN B&W ME Engines
          </h1>
          <p className="mt-4 max-w-4xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">
            FIVA (Fuel Injection, Valve Actuation) valve sourcing for MAN B&W ME-type main engines. Send your engine
            details and part number and we will source the FIVA valve for your vessel in Dubai.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={primaryButtonClass} href="/contact">Request a FIVA Valve Quote</a>
            <a className={secondaryButtonClass} href="/spares/engine-room-machinery">Engine Room Spares</a>
          </div>
        </Container>
      </section>

      <Section className="bg-marine-800-50">
        <Container>
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">FIVA valves we can supply</h2>
            <ul className="mt-4 grid gap-3 text-gray-300 md:grid-cols-3">
              {supplyNames.map((item) => (
                <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-signal-500" />{item}</li>
              ))}
            </ul>
          </SurfaceCard>
        </Container>
      </Section>

      <Section className="bg-marine-800-50">
        <Container className="grid gap-6 lg:grid-cols-2">
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">What the FIVA valve does</h2>
            <p className="mt-4 leading-7 text-gray-300">
              On ME-type engines the FIVA valve controls the timing of fuel injection and the opening of the exhaust
              valve. Later ME engines use the FIVA valve as a combined actuator, in place of the earlier separate ELFI
              and ELVA valves.
            </p>
          </SurfaceCard>
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">Engines we source FIVA valves for</h2>
            <ul className="mt-4 grid gap-3 text-gray-300">
              {engineTypes.map((item) => (
                <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-signal-500" />{item}</li>
              ))}
            </ul>
          </SurfaceCard>
        </Container>
      </Section>

      <Section className="bg-marine-900">
        <Container>
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">What to send with your FIVA valve enquiry</h2>
            <ul className="mt-4 grid gap-3 text-gray-300 md:grid-cols-2">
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
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Need a FIVA valve for your ME engine?</h2>
            <p className="mt-4 text-lg text-gray-300">Send the engine details and we will come back with availability, lead time and price.</p>
            <a className={`${primaryButtonClass} mt-7`} href="/contact">Request a FIVA Valve Quote</a>
          </div>
        </Container>
      </Section>
    </>
  );
}

export default FIVAValves;
