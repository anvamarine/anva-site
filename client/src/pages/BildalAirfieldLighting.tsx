import { ProductLandingPage } from "../components/site/ProductLandingPage";

const content = {
  "eyebrow": "Supplied product lines • UAE & GCC",
  "title": "BILDAL airfield ground lighting (AGL) isolation transformers and connectors",
  "intro": "ANVA Marine represents and supplies BILDAL airfield ground lighting (AGL) product lines, including isolation transformers, for airport lighting contractors, operations teams and procurement buyers in the UAE and GCC. Exact model availability, approvals and quantities are confirmed when you request a quote.",
  "cardsHeading": "Our product range",
  "cards": [
    {
      "title": "6.6A isolation transformers",
      "text": "Series-circuit AGL isolation transformers for runway and taxiway lighting applications; match wattage, frequency, current and FAA category."
    },
    {
      "title": "Primary and secondary connectors",
      "text": "L-823-style plug and socket kits for transformer primary and secondary circuits, subject to exact configuration."
    },
    {
      "title": "Prefabricated cable leads",
      "text": "Primary and secondary cable assemblies and connector leads for replacement supply and lighting projects."
    }
  ],
  "tableHeading": "Catalogue examples for airfield transformer RFQs",
  "tableHeaders": [
    "Reference / rating",
    "Description",
    "Check before ordering"
  ],
  "tableRows": [
    [
      "10/15 W",
      "BE015661 / BE015661B",
      "Check L-830 type and connector style"
    ],
    [
      "45 W",
      "BE045665",
      "Confirm 6.6/6.6 A and suffix"
    ],
    [
      "100 W",
      "BE100667 / BE100667B",
      "Check 50/60 Hz and connector"
    ],
    [
      "150 W",
      "BE150669 / BE150669B",
      "Verify power and style"
    ],
    [
      "200 W",
      "BE2006612 / BE2006612B",
      "Check site approval and model suffix"
    ]
  ],
  "tableNote": "The references above are documented BILDAL catalogue examples, provided to help identify compatible products, not as a real-time inventory statement. All model numbers and quantities require confirmation before sale.",
  "enquiryItems": [
    "Existing transformer nameplate / manufacturer reference and desired power rating",
    "6.6 A input/output, frequency and installation type",
    "Required FAA or other project certification, lead lengths and connector styles",
    "Order quantity, location, delivery deadline and drawings if available",
    "Send photographs, part references, datasheets and drawings where available for accurate matching."
  ],
  "faqs": [
    {
      "question": "Does ANVA carry BILDAL products for UAE airports?",
      "answer": "ANVA supplies BILDAL product lines. Each required wattage, connector and quantity is confirmed against the current supply schedule."
    },
    {
      "question": "Can I order airfield connector kits separately?",
      "answer": "Yes. Submit the connector style, existing part reference or a clear picture and required quantity."
    }
  ],
  "ctaTitle": "Request a quotation from ANVA Marine",
  "ctaText": "We support procurement teams in Dubai and across the GCC. Share reference, specification, quantity and destination; ANVA will confirm current supply, price and delivery options before accepting an order."
};

function BildalAirfieldLighting() {
  return <ProductLandingPage productSlug="bildal-airfield-lighting" {...content} />;
}

export default BildalAirfieldLighting;
