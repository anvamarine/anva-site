import { CheckCircle2 } from "lucide-react";

import { Container, Section, SurfaceCard, primaryButtonClass, secondaryButtonClass } from "../components/site/SitePrimitives";

const familyGroups = [
  {
    title: "Rexroth pumps",
    text: "Variable axial piston pumps, including the A10VSO, A4VSO and A10VO series, supplied on request for marine hydraulic systems.",
  },
  {
    title: "Rexroth motors",
    text: "Axial piston motors, including the A2FM and A6VM series, supplied on request by type code or material number.",
  },
  {
    title: "Rexroth valves and kits",
    text: "Directional valves such as the WE 10 series, plus seal kits, repair kits and rotary groups for pumps and motors.",
  },
  {
    title: "HYDAC filter elements",
    text: "Replacement HYDAC filter elements supplied by part number, or by the model code of the filter you have now.",
  },
];

const supplyNames = [
  "Rexroth A10VSO variable pumps",
  "Rexroth A4VSO variable pumps",
  "Rexroth A10VO variable pumps",
  "Rexroth A2FM motors",
  "Rexroth A6VM motors",
  "Rexroth WE 10 directional valves",
  "Rexroth pump and motor seal kits",
  "Rexroth rotary groups",
  "HYDAC filter elements",
];

const enquiryItems = [
  "Brand and type code, for example A10VSO or A2FM",
  "Material number (starts with R9) or part number from the unit or nameplate",
  "Serial number of the unit, if you have it",
  "Vessel name and the system or machine it is on",
  "Quantity and the date you need it by",
];

function HydraulicsRexrothHydac() {
  return (
    <>
      <section className="border-b border-white/10 bg-marine-900 py-16 sm:py-20" id="hero">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-signal-500 sm:text-sm">Spares</p>
          <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Rexroth Pump, Motor & Valve Spares, and HYDAC Filters
          </h1>
          <p className="mt-4 max-w-4xl text-base leading-7 text-gray-300 sm:text-lg sm:leading-8">
            ANVA is an authorised Rexroth distributor in the UAE. We supply Bosch Rexroth pumps, motors and valves,
            and HYDAC filter elements for ships in Dubai. Send the type code or part number and we will supply it for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className={primaryButtonClass} href="/contact">Send Hydraulic Spares Enquiry</a>
            <a className={secondaryButtonClass} href="/products-brands#hydraulics">All Products / Brands</a>
          </div>
        </Container>
      </section>

      <Section className="bg-marine-800-50">
        <Container>
          <h2 className="font-display text-3xl font-bold text-white">Rexroth and HYDAC items we supply</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {familyGroups.map((item) => (
              <SurfaceCard key={item.title}>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-gray-300">{item.text}</p>
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="bg-marine-900">
        <Container>
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">Rexroth and HYDAC products we can supply</h2>
            <ul className="mt-4 grid gap-3 text-gray-300 md:grid-cols-2">
              {supplyNames.map((item) => (
                <li key={item} className="flex gap-2"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-signal-500" />{item}</li>
              ))}
            </ul>
          </SurfaceCard>
        </Container>
      </Section>

      <Section className="bg-marine-800-50">
        <Container>
          <SurfaceCard>
            <h2 className="text-2xl font-semibold text-white">What to send with your enquiry</h2>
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
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Need a hydraulic part supplied?</h2>
            <p className="mt-4 text-lg text-gray-300">Send the type code or part number and we will come back with availability and price.</p>
            <a className={`${primaryButtonClass} mt-7`} href="/contact">Send Hydraulic Spares Enquiry</a>
          </div>
        </Container>
      </Section>
    </>
  );
}

export default HydraulicsRexrothHydac;
