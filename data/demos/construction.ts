// Sample content for a fictional construction company (portfolio demonstration). Nothing here describes real work.

export const company = {
  name: "Bluestone Build & Maintain",
  base: "/demos/bluestone-build",
  phone: "(876) 555-0172",
  email: "quotes@bluestonebuild.example",
  address: "8 Sample Road, Kingston 10, Jamaica",
  hours: "Monday to Saturday, 7:30am to 5:00pm",
};

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/quote", label: "Contact" },
];

const photo = (file: string) => `/images/demos/build/${file}.jpg`;

export const services = [
  {
    slug: "architectural-design",
    name: "Architectural Design",
    summary: "Drawings and 3D plans you can build from.",
    image: photo("design"),
    alt: "Hands drawing a building plan with a pencil and ruler",
    intro: "A good build starts on paper. We turn your brief and your site into drawings, then refine them with you before anything is poured.",
    scope: ["Site visit and brief", "Concept layouts", "3D views", "Working drawings", "Approval submissions"],
  },
  {
    slug: "new-construction",
    name: "New Construction",
    summary: "Homes and small commercial buildings, foundation to finish.",
    image: photo("construction"),
    alt: "Concrete building under construction with scaffolding",
    intro: "We manage the whole build: programme, materials, trades and inspections, with one person answerable to you.",
    scope: ["Foundations and structure", "Blockwork and concrete", "Plumbing and electrical", "Finishes", "Handover"],
  },
  {
    slug: "renovation",
    name: "Renovation & Remodelling",
    summary: "Kitchens, bathrooms, extensions and whole-house updates.",
    image: photo("renovation"),
    alt: "Kitchen partway through renovation with covered cabinets",
    intro: "We plan renovation around the people living there, protecting what stays and sequencing the noisy work.",
    scope: ["Kitchens and bathrooms", "Extensions", "Layout changes", "Flooring and tiling", "Grillwork, doors and windows"],
  },
  {
    slug: "roofing",
    name: "Roofing",
    summary: "New roofs, repairs and storm preparation.",
    image: photo("roofing"),
    alt: "Two roofers working on a pitched roof",
    intro: "The roof takes the worst of the weather. We inspect, tell you what we found and quote repair or replacement.",
    scope: ["Roof inspection", "Leak repairs", "Replacement", "Gutters", "Hurricane-season strengthening"],
  },
  {
    slug: "painting-maintenance",
    name: "Painting & Maintenance",
    summary: "Scheduled upkeep for homes, offices and rentals.",
    image: photo("painting"),
    alt: "Paint roller applying blue paint to a white wall",
    intro: "Small jobs left alone become large ones. We paint, patch and maintain on a schedule that suits the building.",
    scope: ["Interior and exterior painting", "Damp and crack repairs", "Pressure washing", "General repairs", "Maintenance visits"],
  },
  {
    slug: "smart-home",
    name: "Smart Home",
    summary: "Cameras, lighting, access and controls, planned into the build.",
    image: photo("smart-home"),
    alt: "Home control screen on a counter",
    intro: "It is cheaper to run cables before the walls are closed. We plan security and controls alongside the electrical design.",
    scope: ["Security cameras", "Smart lighting", "Gate and door access", "Network cabling", "Backup power planning"],
  },
];

export const categories = ["Residential", "Commercial", "Renovation"] as const;

export const projects = [
  {
    slug: "garden-house",
    name: "Garden House",
    category: "Residential",
    parish: "St. Andrew",
    cover: photo("project-1"),
    alt: "Two-storey modern house with a pool and lawn",
    summary: "A two-storey family home that opens onto the garden.",
    scope: ["Design", "Structure and finishes", "Pool deck"],
  },
  {
    slug: "hillside-residence",
    name: "Hillside Residence",
    category: "Residential",
    parish: "Manchester",
    cover: photo("project-2"),
    alt: "Modern house with timber and stone walls and a sloping roof",
    summary: "A timber-and-stone house shaped to a sloping lot.",
    scope: ["Design", "Retaining walls", "Roofing"],
  },
  {
    slug: "harbour-offices",
    name: "Harbour Offices",
    category: "Commercial",
    parish: "Kingston",
    cover: photo("project-3"),
    alt: "Low office building with a glass front",
    summary: "A low-rise office block with a glazed frontage.",
    scope: ["Structure", "Glazing coordination", "Fit-out"],
  },
  {
    slug: "corner-apartments",
    name: "Corner Apartments",
    category: "Commercial",
    parish: "St. James",
    cover: photo("project-4"),
    alt: "Mid-rise apartment building seen from below",
    summary: "A mid-rise apartment building on a corner lot.",
    scope: ["Structure", "Services", "Common areas"],
  },
  {
    slug: "open-kitchen",
    name: "Open Kitchen",
    category: "Renovation",
    parish: "St. Catherine",
    cover: photo("project-5"),
    alt: "White kitchen with an island and pendant lights",
    summary: "Two small rooms made into one kitchen with an island.",
    scope: ["Wall removal", "Cabinetry", "Lighting"],
  },
  {
    slug: "tile-roof-renewal",
    name: "Tile Roof Renewal",
    category: "Renovation",
    parish: "Portland",
    cover: photo("project-6"),
    alt: "Roofers laying new tiles",
    summary: "An ageing roof stripped, repaired and re-covered.",
    scope: ["Strip and inspect", "Timber repairs", "New covering"],
  },
];

export const reasons = [
  ["Building from overseas?", "Photo updates at each stage and video calls on site, so you can follow the work from wherever you are."],
  ["Written quotes", "An itemised price and what it covers, before work begins. Changes are agreed in writing."],
  ["One point of contact", "A named person answers your questions from first visit to handover."],
] as const;

export const stages = [
  ["Site visit", "We see the land or building and hear what you want."],
  ["Design and quote", "Drawings where needed, then an itemised price."],
  ["Approvals and schedule", "We prepare submissions and agree dates and payment stages."],
  ["Build", "Work proceeds in stages, with updates and photos."],
  ["Handover", "We walk through together and fix the snag list."],
] as const;

export const faqs = [
  ["Do you work outside Kingston?", "Yes. This sample company takes work in all 14 parishes."],
  ["Can I build while living abroad?", "Yes. Meetings can be by video, and progress is reported with photos at agreed stages."],
  ["How is a project paid for?", "In stages tied to completed work, set out in the quote before anything starts."],
  ["Do I need approval before building?", "Most new buildings and many extensions need municipal approval. We tell you what applies to yours."],
  ["Can you work from my own drawings?", "Yes. We review them first and raise anything that affects cost or approval."],
  ["What happens after handover?", "You get a snag list walk-through and a contact for anything that comes up."],
] as const;

export const parishes = [
  "Kingston",
  "St. Andrew",
  "St. Thomas",
  "Portland",
  "St. Mary",
  "St. Ann",
  "Trelawny",
  "St. James",
  "Hanover",
  "Westmoreland",
  "St. Elizabeth",
  "Manchester",
  "Clarendon",
  "St. Catherine",
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const getBuild = (slug: string) => projects.find((p) => p.slug === slug);
