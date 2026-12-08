// Sample content for a fictional law firm (portfolio demonstration). Nothing here describes a real person or firm.

export const firm = {
  name: "Calder Vaughn & Reid",
  descriptor: "Attorneys-at-Law",
  base: "/demos/calder-vaughn-reid",
  phone: "(876) 555-0140",
  email: "hello@caldervaughnreid.example",
  address: ["Suite 4, 12 Sample Crescent", "Kingston 5, Jamaica"],
  hours: "Monday to Friday, 8:30am to 5:00pm",
};

export const nav = [
  { href: "/about", label: "The Firm" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/attorneys", label: "Attorneys" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export const practiceAreas = [
  {
    slug: "property",
    name: "Property & Conveyancing",
    summary: "Buying, selling, leasing and transferring land and homes.",
    overview: [
      "Property is often the largest purchase a family or business makes. We check title, explain the agreement in plain language and keep the transaction moving from offer to registration.",
      "We also act for owners who live overseas, with documents prepared so they can be signed and witnessed abroad.",
    ],
    matters: ["Sale and purchase agreements", "Title searches and registration", "Mortgages", "Leases and tenancies", "Transfers between family members"],
  },
  {
    slug: "corporate",
    name: "Corporate & Commercial",
    summary: "Setting up, running and protecting a business.",
    overview: [
      "From choosing a structure to signing a major supply contract, we help owners make decisions with the legal position in front of them.",
      "Our work is practical: documents that match how the business actually operates.",
    ],
    matters: ["Company formation", "Shareholder agreements", "Commercial contracts", "Business purchases and sales", "Regulatory filings"],
  },
  {
    slug: "estates",
    name: "Estates & Probate",
    summary: "Wills, estate administration and succession planning.",
    overview: [
      "A clear will spares a family delay and argument. We prepare wills and guide executors through administering an estate.",
      "Where there is no will, we explain who is entitled and what has to be filed.",
    ],
    matters: ["Wills", "Grants of probate", "Letters of administration", "Estate distribution", "Powers of attorney"],
  },
  {
    slug: "family",
    name: "Family Law",
    summary: "Separation, children, maintenance and property between partners.",
    overview: [
      "Family matters need care as well as accuracy. We set out the options, including settlement without a contested hearing where that is possible.",
    ],
    matters: ["Divorce", "Custody and access", "Maintenance", "Division of family property", "Adoption"],
  },
  {
    slug: "employment",
    name: "Employment",
    summary: "Contracts, workplace policies and disputes for employers and staff.",
    overview: [
      "Good contracts and fair procedures prevent most workplace disputes. When one arises, we advise both employers and employees on where they stand.",
    ],
    matters: ["Employment contracts", "Disciplinary procedures", "Redundancy", "Workplace policies", "Tribunal matters"],
  },
  {
    slug: "disputes",
    name: "Litigation & Disputes",
    summary: "Negotiation, mediation and court proceedings.",
    overview: [
      "We start with what a successful outcome looks like for you, then weigh cost, time and risk before recommending a route.",
    ],
    matters: ["Contract disputes", "Debt recovery", "Land and boundary disputes", "Mediation", "Civil proceedings"],
  },
];

export const ranks = [
  ["Partner", "Partners"],
  ["Associate", "Associates"],
  ["Consultant", "Consultants"],
] as const;

type Rank = (typeof ranks)[number][0];

export interface Attorney {
  slug: string;
  name: string;
  rank: Rank;
  areas: string[]; // practice area slugs
  bio: string;
}

export const attorneys: Attorney[] = [
  {
    slug: "adrienne-calder",
    name: "Adrienne Calder",
    rank: "Partner",
    areas: ["corporate", "property"],
    bio: "Adrienne advises owners on company structure, commercial agreements and the property that businesses buy or lease. Clients come to Adrienne for plain answers before they sign.",
  },
  {
    slug: "marcus-vaughn",
    name: "Marcus Vaughn",
    rank: "Partner",
    areas: ["disputes", "employment"],
    bio: "Marcus handles contested matters and workplace disputes, with an emphasis on settling early when that serves the client better than a hearing.",
  },
  {
    slug: "simone-reid",
    name: "Simone Reid",
    rank: "Partner",
    areas: ["estates", "family"],
    bio: "Simone works with families on wills, estates and the arrangements that follow separation, taking time to explain each step.",
  },
  {
    slug: "devon-ashby",
    name: "Devon Ashby",
    rank: "Associate",
    areas: ["property", "estates"],
    bio: "Devon manages conveyancing and estate administration files, including transactions for clients based overseas.",
  },
  {
    slug: "kerry-ann-lindo",
    name: "Kerry-Ann Lindo",
    rank: "Associate",
    areas: ["family", "disputes"],
    bio: "Kerry-Ann assists with family proceedings and civil claims, preparing clients for what each stage involves.",
  },
  {
    slug: "rohan-pryce",
    name: "Rohan Pryce",
    rank: "Associate",
    areas: ["corporate", "employment"],
    bio: "Rohan drafts and reviews contracts, company filings and staff policies for small and growing businesses.",
  },
  {
    slug: "joan-whitfield",
    name: "Joan Whitfield",
    rank: "Consultant",
    areas: ["estates", "property"],
    bio: "Joan advises the firm on complex title and succession questions.",
  },
  {
    slug: "neville-hart",
    name: "Neville Hart",
    rank: "Consultant",
    areas: ["disputes", "corporate"],
    bio: "Neville supports the disputes and commercial teams on negotiation strategy and mediation.",
  },
];

export const articles = [
  {
    slug: "before-you-sign-for-land",
    title: "Before you sign to buy land",
    area: "Property & Conveyancing",
    summary: "Questions worth answering before money changes hands.",
    body: [
      "Ask to see the title and have it searched. The person offering the land should be the person entitled to sell it.",
      "Read the agreement for the deposit terms, the completion date and what happens if either side cannot complete.",
      "Budget for more than the price: taxes, registration fees and legal fees all apply. Ask for an estimate early.",
    ],
  },
  {
    slug: "why-make-a-will",
    title: "Why make a will now",
    area: "Estates & Probate",
    summary: "A short document that saves a family a long process.",
    body: [
      "A will records who receives what and who is responsible for carrying that out.",
      "Review it after a marriage, a new child, a property purchase or a death in the family.",
      "Keep the signed original somewhere safe and tell your executor where it is.",
    ],
  },
  {
    slug: "starting-a-business-paperwork",
    title: "Paperwork to settle when starting a business",
    area: "Corporate & Commercial",
    summary: "Agreements that are easier to make while everyone still agrees.",
    body: [
      "Choose a structure that fits the risk you are taking on, then register it before trading in its name.",
      "If there is more than one owner, write down who decides what and how someone can leave.",
      "Put terms with customers and suppliers in writing, even short ones.",
    ],
  },
];

export const values = [
  ["Plain language", "You should understand your own matter. We explain it without hiding behind terms of art."],
  ["Written scope", "Before work starts you know what we will do and how fees are charged."],
  ["Regular updates", "You hear from us at each stage, including when the news is that we are waiting."],
] as const;

export const steps = [
  ["Consultation", "Tell us what has happened and what you need."],
  ["Engagement", "We confirm the scope, the fees and who will handle your file."],
  ["The work", "We act, keep you informed and bring decisions to you."],
  ["Close", "You receive your documents and a summary of what was done."],
] as const;

export const getArea = (slug: string) => practiceAreas.find((a) => a.slug === slug);
export const getAttorney = (slug: string) => attorneys.find((a) => a.slug === slug);
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
export const attorneysIn = (area: string) => attorneys.filter((a) => a.areas.includes(area));
