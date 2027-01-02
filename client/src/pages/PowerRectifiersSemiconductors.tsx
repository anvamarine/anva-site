import { ProductLandingPage } from "../components/site/ProductLandingPage";

const content = {
  "eyebrow": "Supplied product lines • UAE & GCC",
  "title": "Industrial power diodes, thyristors and rectifier modules",
  "intro": "ANVA Marine supplies power-semiconductor product lines for generator and alternator maintenance, welding machinery, battery chargers and industrial DC equipment. We also supply rectifier products to cathodic protection (CP) manufacturers, and ANVA supplies ICCP systems to ships. We help technical buyers identify matching rated components for the UAE and GCC. Quantities and electrical compatibility are confirmed for each order.",
  "cardsHeading": "Our product range",
  "cards": [
    {
      "title": "Power diodes",
      "text": "Stud, flat-base and capsule rectifier-diode families for alternators and power conversion."
    },
    {
      "title": "SCR / thyristors",
      "text": "Phase-control, press-pack and inverter-grade thyristors for DC drives, chargers and control systems."
    },
    {
      "title": "Cathodic protection rectifiers",
      "text": "Rectifier products supplied to cathodic protection (CP) manufacturers for impressed-current systems. ANVA also supplies ICCP systems to ships."
    },
    {
      "title": "Rectifier and power modules",
      "text": "Dual SCR, thyristor-diode, dual-diode, single- and three-phase bridge rectifier and welding module assemblies."
    }
  ],
  "tableHeading": "Reference-number examples for industrial procurement",
  "tableHeaders": [
    "Reference / rating",
    "Description",
    "Check before ordering"
  ],
  "tableRows": [
    [
      "IRKT 26 / IRKT 130",
      "Dual-thyristor power module",
      "Specify current and voltage suffix"
    ],
    [
      "IRKH 40 / IRKD 162",
      "SCR–diode / dual-diode modules",
      "Confirm internal circuit, outline and terminals"
    ],
    [
      "MB 35/16",
      "Single-phase bridge rectifiers",
      "Confirm voltage/current/case"
    ],
    [
      "MBT 35/16",
      "Three-phase bridge rectifiers",
      "Confirm package and ratings"
    ],
    [
      "MDS 75/16",
      "Three-phase bridge module family",
      "Verify isolation and electrical specification"
    ],
    [
      "PWB 80A/40",
      "Three-thyristor welding module",
      "Check welding circuit and base"
    ],
    [
      "PTB-600",
      "Welding bridge rectifier family",
      "Confirm current rating, mounting and exact version"
    ]
  ],
  "tableNote": "These are verified manufacturer catalogue families and examples relevant to generator, welding, rectifier and drive maintenance enquiries in UAE industries. They do not establish UAE sales volumes or guarantee an exact variant is physically available.",
  "enquiryItems": [
    "Clear photo of the existing component and all markings",
    "Current (A), reverse voltage/VRRM, polarity and internal circuit",
    "Case outline, mounting/heat-sink arrangement and equipment maker",
    "Quantity, urgency and delivery location",
    "Send photographs, part references, datasheets and drawings where available for accurate matching."
  ],
  "faqs": [
    {
      "question": "Can you help find replacement bridge rectifiers in UAE?",
      "answer": "Yes. Send original markings, current, voltage and package details, so compatible components can be evaluated."
    },
    {
      "question": "Are the reference numbers guaranteed available today?",
      "answer": "ANVA supplies these product families; exact part and voltage/current variants are quoted after supply confirmation."
    }
  ],
  "ctaTitle": "Request a quotation from ANVA Marine",
  "ctaText": "We support procurement teams in Dubai and across the GCC. Share reference, specification, quantity and destination; ANVA will confirm current supply, price and delivery options before accepting an order."
};

function PowerRectifiersSemiconductors() {
  return <ProductLandingPage productSlug="power-rectifiers-semiconductors" {...content} />;
}

export default PowerRectifiersSemiconductors;
