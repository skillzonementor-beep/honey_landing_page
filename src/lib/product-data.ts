export interface SpecRow {
  label: string;
  value: string;
  detail: string;
}

export interface ProductFormat {
  id: "signature" | "gifting" | "bulk";
  tabLabel: string;
  code: string;
  title: string;
  subtitle: string;
  volume: string;
  moq: string;
  imageScale: number;
  specs: SpecRow[];
}

export interface TraceabilityStep {
  step: string;
  title: string;
  metric: string;
  description: string;
}

export interface CorporateSolution {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  inquiryType: string;
}

export interface CertificationItem {
  code: string;
  label: string;
  sublabel: string;
}

export const HERO_METRICS = [
  { value: "100%", label: "Raw & Unfiltered" },
  { value: "17.2%", label: "Certified Moisture" },
  { value: "48h", label: "Global Dispatch" },
] as const;

export const CERTIFICATIONS: CertificationItem[] = [
  {
    code: "ISO 22000",
    label: "Food Safety",
    sublabel: "Annual third-party audit",
  },
  {
    code: "NMR-VERIFIED",
    label: "Zero Adulteration",
    sublabel: "Spectroscopy batch screen",
  },
  {
    code: "HACCP",
    label: "Process Control",
    sublabel: "Full cold-chain tracking",
  },
  {
    code: "GMP",
    label: "Cleanroom Bottling",
    sublabel: "Tamper-evident brass seal",
  },
  {
    code: "TRACE-ID",
    label: "Single-Origin",
    sublabel: "GPS-tagged apiary lots",
  },
  {
    code: "FDA REG",
    label: "Export Ready",
    sublabel: "Global customs compliant",
  },
];

export const PRODUCT_FORMATS: ProductFormat[] = [
  {
    id: "signature",
    tabLabel: "Signature Jar",
    code: "SKU AU-250-GL",
    title: "Faceted Glass Reserve",
    subtitle:
      "Our flagship retail vessel: heavy-wall faceted clear glass showcasing natural amber refraction, crowned with a brushed brass tamper-evident seal.",
    volume: "250 g / 500 g",
    moq: "24 units",
    imageScale: 1,
    specs: [
      {
        label: "Floral Origin",
        value: "Single-Estate Wildflower",
        detail: "Harvested at peak bloom",
      },
      {
        label: "Moisture Content",
        value: "17.2% ± 0.3%",
        detail: "Exceeds Grade A threshold",
      },
      {
        label: "Refractive Brix",
        value: "81.4 °Bx",
        detail: "Dense, velvety viscosity",
      },
      {
        label: "HMF Level",
        value: "< 6.8 mg/kg",
        detail: "Cold-extracted freshness",
      },
      {
        label: "Diastase Number",
        value: "18.4 DN",
        detail: "Natural enzyme integrity",
      },
      {
        label: "Shelf Stability",
        value: "36 Months",
        detail: "Ambient sealed storage",
      },
    ],
  },
  {
    id: "gifting",
    tabLabel: "Executive Gifting",
    code: "SKU AU-EX-SET",
    title: "Corporate Presentation Series",
    subtitle:
      "Tailored for hospitality groups, executive retreats, and client appreciation programs with debossed linen sleeves and serialized harvest cards.",
    volume: "2 × 250 g",
    moq: "50 sets",
    imageScale: 0.94,
    specs: [
      {
        label: "Outer Packaging",
        value: "Rigid FSC Board",
        detail: "Custom foil brand mark",
      },
      {
        label: "Seal Finish",
        value: "Brushed Gold Cap",
        detail: "Serialized tamper band",
      },
      {
        label: "Provenance Card",
        value: "QR Lab Certificate",
        detail: "Direct batch COA lookup",
      },
      {
        label: "Lead Time",
        value: "10 Business Days",
        detail: "Custom sleeves included",
      },
      {
        label: "Global Fulfillment",
        value: "DDP Available",
        detail: "Direct multi-address drop",
      },
      {
        label: "Allergen Profile",
        value: "100% Pure Honey",
        detail: "No additives or blends",
      },
    ],
  },
  {
    id: "bulk",
    tabLabel: "Bulk & Foodservice",
    code: "SKU AU-BK-25K",
    title: "Enterprise Supply Grade",
    subtitle:
      "Consistent color grading, moisture calibration, and scheduled container replenishment for culinary brands, specialty retailers, and beverage producers.",
    volume: "25 kg / 300 kg Drum",
    moq: "500 kg",
    imageScale: 1.04,
    specs: [
      {
        label: "Color Standard",
        value: "Extra Light Amber",
        detail: "34–48 mm Pfund scale",
      },
      {
        label: "Filtration",
        value: "200 µm Coarse Mesh",
        detail: "Retains micro-pollen",
      },
      {
        label: "Documentation",
        value: "COA + Phytosanitary",
        detail: "Included every shipment",
      },
      {
        label: "Supply Cadence",
        value: "Quarterly Contracts",
        detail: "Price-locked allocation",
      },
      {
        label: "Container Spec",
        value: "Food-Grade Steel",
        detail: "Nitrogen-flushed headspace",
      },
      {
        label: "QA Retention",
        value: "24-Month Library",
        detail: "Archived batch samples",
      },
    ],
  },
];

export const TRACEABILITY_STEPS: TraceabilityStep[] = [
  {
    step: "01",
    title: "Protected Apiary Harvest",
    metric: "GPS Logged",
    description:
      "Every lot is drawn from audited partner apiaries positioned far from industrial agriculture, ensuring pure floral nectar profiles.",
  },
  {
    step: "02",
    title: "Cold-Spin Extraction",
    metric: "< 32 °C Max",
    description:
      "Gentle centrifugal extraction preserves delicate aromatics, natural pollen structure, and living enzyme activity without pasteurization.",
  },
  {
    step: "03",
    title: "NMR Lab Verification",
    metric: "100% Lot Tested",
    description:
      "Independent accredited labs screen each batch using nuclear magnetic resonance profiling to confirm zero sugar syrups or residues.",
  },
  {
    step: "04",
    title: "Vacuum Brass-Seal Bottling",
    metric: "ISO Cleanroom",
    description:
      "Filled into heavy faceted glass and finished with a tamper-evident gold seal carrying a permanent, scannable harvest lot identifier.",
  },
];

export const CORPORATE_SOLUTIONS: CorporateSolution[] = [
  {
    id: "retail",
    title: "Retail & Specialty Grocery",
    tagline: "High-margin flagship shelf presence",
    description:
      "Shelf-ready case packs built for gourmet grocers, hotel pantries, and modern direct-to-consumer assortments with dependable restocking.",
    highlights: [
      "Low 24-unit starter case minimums",
      "Unified barcode & nutrition labeling",
      "Dedicated regional account specialist",
    ],
    ctaLabel: "Request Retail Sheet",
    inquiryType: "Retail & Distribution",
  },
  {
    id: "gifting",
    title: "Executive & Hospitality Gifting",
    tagline: "Elevated brand touchpoints",
    description:
      "Private-label sleeves, co-branded collar seals, and concierge multi-site shipping designed for five-star hotels, airlines, and enterprise teams.",
    highlights: [
      "Custom foil-stamped presentation boxes",
      "Batch certificate enclosed in every set",
      "Consolidated billing & scheduled drops",
    ],
    ctaLabel: "Plan Gifting Program",
    inquiryType: "Executive Gifting",
  },
  {
    id: "wholesale",
    title: "Culinary & Bulk Supply",
    tagline: "Predictable spec at commercial scale",
    description:
      "Locked annual harvest allocations with consistent Pfund color, moisture targets, and full import documentation for food and beverage makers.",
    highlights: [
      "Batch-matched viscosity and flavor profile",
      "Complete COA & NMR documentation",
      "Flexible FOB, CIF, and DDP logistics",
    ],
    ctaLabel: "Discuss Bulk Allocation",
    inquiryType: "Bulk & Foodservice",
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "Our Origin", href: "#origin" },
      { label: "Quality Standards", href: "#purity" },
      { label: "Traceability", href: "#process" },
      { label: "Sustainability", href: "#process" },
    ],
  },
  {
    heading: "Commercial",
    links: [
      { label: "Retail Partnerships", href: "#solutions" },
      { label: "Executive Gifting", href: "#solutions" },
      { label: "Bulk Foodservice", href: "#solutions" },
      { label: "Request a Sample", href: "#contact" },
    ],
  },
  {
    heading: "Compliance",
    links: [
      { label: "ISO 22000 Overview", href: "#purity" },
      { label: "NMR Batch Testing", href: "#process" },
      { label: "Export Documentation", href: "#solutions" },
      { label: "Contact Trade Desk", href: "#contact" },
    ],
  },
] as const;
