import { ProductLandingPage } from "../components/site/ProductLandingPage";

const content = {
  "eyebrow": "Supplied product lines • UAE & GCC",
  "title": "Flexible welding cables for marine, shipyard and industrial work",
  "intro": "ANVA Marine supplies welding cable product lines used for ship repairs, fabrication workshops and construction-site welding in the UAE. Request your required conductor size, flexible jacket, cable length and delivery location for supply and compliance confirmation.",
  "cardsHeading": "Our product range",
  "cards": [
    {
      "title": "Flexible copper welding cable",
      "text": "Enquire for 35, 50, 70 and 95 mm² conductor sizes and appropriate conductor constructions."
    },
    {
      "title": "Oil and abrasion resistant jackets",
      "text": "Specify the required operating environment and H01N2-D or other relevant technical designation."
    },
    {
      "title": "Cable leads and connectors",
      "text": "Supply requests for cable by length, coils and terminated assemblies; specify electrode/earth clamp and welding-machine connector arrangements."
    }
  ],
  "tableHeading": "Sizes commonly specified for welding leads",
  "tableHeaders": [
    "Size",
    "Typical use",
    "Check before ordering"
  ],
  "tableRows": [
    [
      "35 mm²",
      "Light-to-medium welding leads",
      "Length, conductor and duty cycle"
    ],
    [
      "50 mm²",
      "Fabrication and ship repair work",
      "Copper type, jacket and current"
    ],
    [
      "70 mm²",
      "Heavier welding/shipboard leads",
      "Type H01N2-D if required; cable length"
    ],
    [
      "95 mm²",
      "High-current and long-run leads",
      "Voltage drop, terminations and duty cycle"
    ]
  ],
  "tableNote": "Cross-section sizes identify common procurement categories; the correct cable is determined by equipment loading and installation conditions, not size alone. All model numbers and quantities require confirmation before sale. Technical suitability is subject to the manufacturer's data and project requirements.",
  "enquiryItems": [
    "Size in mm² and total cable metres or coil quantity",
    "Conductor type, jacket colour and exact insulation designation",
    "Connected lead or cut length; connection and clamp style",
    "Site conditions, required certificates and required delivery date",
    "Send photographs, part references, datasheets and drawings where available for accurate matching."
  ],
  "faqs": [
    {
      "question": "Can I order welding cable from Dubai?",
      "answer": "ANVA Marine supports UAE welding cable requests. The chosen size, quantity and delivery date are confirmed at quotation."
    },
    {
      "question": "Is H01N2-D the only suitable welding cable type?",
      "answer": "No. It is one recognised flexible welding cable designation; selection depends on equipment and application requirements."
    }
  ],
  "ctaTitle": "Request a quotation from ANVA Marine",
  "ctaText": "We support procurement teams in Dubai and across the GCC. Share reference, specification, quantity and destination; ANVA will confirm current supply, price and delivery options before accepting an order."
};

function WeldingCables() {
  return <ProductLandingPage productSlug="welding-cables" {...content} />;
}

export default WeldingCables;
