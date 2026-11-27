// ───────────────────────────────────────────────────────────────
// House Mattas Properties Ltd — single source of truth for content.
// All copy below is taken from the client's company profile.
// Anything marked [CONFIRM] should be checked with the client.
// ───────────────────────────────────────────────────────────────

export const SITE = {
  name: "House Mattas Properties Ltd",
  short: "House Mattas",
  rc: "RC 8369396",
  url: "https://www.housemattas.com",
  tagline: "We Don't Just Find Properties. We Help You Make the Right Property Decisions.",
  logoLine: "We don't just build, we build legacies",
  descriptor: "Real Estate · Property Solutions · Investment Advisory",
  location: "Lagos, Nigeria",
  phones: [
    { display: "0915 233 0362", intl: "+2349152330362" },
    { display: "0916 764 3036", intl: "+2349167643036" },
  ],
  // [CONFIRM] which line is on WhatsApp — currently the first number.
  whatsapp: "2349152330362",
  handle: "@housemattasproperties",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/housemattasproperties" },
    { label: "Facebook", href: "https://www.facebook.com/housemattasproperties" },
    { label: "X", href: "https://x.com/housemattasproperties" },
    { label: "TikTok", href: "https://www.tiktok.com/@housemattasproperties" },
  ],
  youtube: {
    label: "House Mattas TV Show",
    // [CONFIRM] replace with the channel URL once shared.
    href: "https://www.youtube.com/results?search_query=House+Mattas+TV+Show",
  },
};

export function wa(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Matta-Sure™", href: "/matta-sure" },
  { label: "Mainland Project", href: "/mainland-apartment-project" },
  { label: "Contact", href: "/contact" },
] as const;

export const BRAND_PROMISE = ["Building Comfort.", "Securing Futures.", "Creating Legacies."];

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

// ── Who we are ────────────────────────────────────────────────
export const WHO_WE_ARE = {
  lead: "In real estate, trust is not optional—it is everything.",
  body: [
    "House Mattas Properties Ltd is a forward-thinking real estate agency, property solutions, and investment advisory company committed to helping individuals, families, investors, developers, and businesses make smarter property decisions.",
    "We go beyond simply connecting people to properties. We identify, verify, assess, market, develop, and facilitate access to credible real estate opportunities that align with our clients’ needs, financial objectives, and long-term aspirations.",
    "Whether you are buying your first home, acquiring land, building an investment portfolio, developing a property, managing an existing asset, or searching for the right real estate opportunity, House Mattas is your trusted partner on the ground.",
  ],
};

export const VISION = {
  statement:
    "To become one of Nigeria’s most trusted and respected real estate companies, known for integrity, innovation, quality property solutions, and value creation.",
  detail:
    "We envision a real estate industry where clients can make property decisions with confidence, transparency, accurate information, and professional guidance.",
};

export const MISSION = {
  statement:
    "To provide credible, innovative, and professionally managed real estate solutions that create lasting value for our clients.",
  points: [
    "Identifying genuine and valuable property opportunities.",
    "Promoting transparency in real estate transactions.",
    "Providing professional property advisory and due diligence.",
    "Connecting credible property owners and developers with serious buyers and investors.",
    "Developing quality real estate projects.",
    "Maximising the value and performance of property assets.",
    "Building long-term relationships based on trust, excellence and results.",
  ],
};

export const VALUES = [
  "Integrity",
  "Transparency",
  "Professionalism",
  "Excellence",
  "Innovation",
  "Client-Centricity",
  "Accountability",
];

// ── Services ──────────────────────────────────────────────────
export type Service = {
  slug: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
};

export const SERVICES: Service[] = [
  {
    slug: "property-sales",
    title: "Property Sales",
    summary:
      "Connecting credible property owners and developers with serious buyers and investors, with transparency at every step of the transaction.",
    image: "/images/keys-handover.jpg",
    alt: "A hand holding up a set of house keys inside a bright new home",
  },
  {
    slug: "property-development",
    title: "Property Development",
    summary:
      "Developing quality real estate projects that are well-positioned, functional and commercially viable.",
    image: "/images/plans-review.jpg",
    alt: "Hands working over architectural drawings and building plans",
  },
  {
    slug: "property-management",
    title: "Property Management",
    summary:
      "Maximising the value and performance of your property assets, so they continue to work for you.",
    image: "/images/apartment-lounge.jpg",
    alt: "A well-kept apartment living room with soft light and tall curtains",
  },
  {
    slug: "facility-management",
    title: "Facility Management",
    summary:
      "Keeping buildings and the services within them well run and dependable for owners and occupants alike.",
    image: "/images/lagos-highrise.jpg",
    alt: "A residential high-rise building in Lagos seen from street level",
  },
  {
    slug: "land-acquisition",
    title: "Land Acquisition & Advisory",
    summary:
      "Identifying genuine land opportunities and advising on location, ownership and suitability before you acquire.",
    image: "/images/lagos-aerial.jpg",
    alt: "Aerial view of Lagos with open land and new towers by the Atlantic",
  },
  {
    slug: "brokerage",
    title: "Brokerage Services",
    summary:
      "Professional brokerage that brings the right parties together and facilitates access to credible real estate opportunities.",
    image: "/images/handshake-lagos.jpg",
    alt: "Professionals shaking hands at a meeting in Lagos",
  },
  {
    slug: "verification",
    title: "Property Verification & Due Diligence",
    summary:
      "Through Matta-Sure™, we help clients investigate and understand property opportunities before making major commitments.",
    image: "/images/verify-documents.jpg",
    alt: "A man in a camel coat carefully reading documents in a folder",
  },
];

// ── Products & projects ───────────────────────────────────────
export const MATTA_SURE = {
  name: "Matta-Sure™",
  kind: "Property Verification & Investment Due Diligence",
  tagline: "Verify Before You Invest.",
  intro:
    "Matta-Sure™ is House Mattas Properties Ltd’s property verification and investment due-diligence solution designed to help prospective buyers and investors make informed decisions before committing their money.",
  checks: [
    "Property background checks",
    "Property inspection and assessment",
    "Review of available property documents",
    "Due diligence and risk assessment",
    "Location and ownership verification",
    "Investment potential and suitability assessment",
    "Independent professional opinion",
  ],
  closer: ["Don’t invest on assumptions.", "Invest with information."],
};

export const MAINLAND = {
  name: "The Mainland Apartment Project",
  kind: "Strategic Short-Let & Serviced Apartment Development",
  intro:
    "The Mainland Apartment Project is a strategic real estate development initiative focused on creating quality serviced and short-let apartments in carefully selected locations, particularly within the Mainlands.",
  demand: [
    "Short-let accommodation",
    "Serviced apartments",
    "Business and corporate stays",
    "Comfortable temporary housing",
    "Income-generating real estate assets",
    "Professionally managed rental accommodation",
  ],
  objective:
    "Our objective is to create well-positioned, functional and commercially viable apartment assets that deliver value to occupants, investors and property owners.",
};

// ── Audience, team, reasons, promise ──────────────────────────
export const AUDIENCE = [
  "First-Time Home Buyers",
  "Middle-Class Home Buyers",
  "High-End Buyers",
  "Real Estate Investors",
  "Real Estate Developers",
  "Corporate Clients",
  "Diaspora Clients",
];

export const TEAM = {
  lead: "At House Mattas, we believe that great real estate requires great people.",
  intro:
    "Our team brings together professionals and experienced practitioners across:",
  areas: [
    "Real estate brokerage",
    "Property development",
    "Property management",
    "Facility management",
    "Property marketing",
    "Investment advisory",
    "Client relations",
    "Research and due diligence",
  ],
  partners:
    "We also work with trusted professionals and relevant industry stakeholders where specialist expertise is required.",
  strength:
    "Our strength is not only in the properties we offer, but in the people, processes and professional relationships behind every transaction.",
};

export const WHY = [
  {
    title: "Trust",
    text: "We understand that buying property is often one of the biggest financial decisions a person will make.",
  },
  {
    title: "Verification",
    text: "We encourage clients to understand what they are buying before they commit.",
  },
  {
    title: "Professional Guidance",
    text: "We help clients navigate complex property decisions with clearer information and practical advice.",
  },
  {
    title: "Quality Opportunities",
    text: "We actively seek property opportunities that can provide genuine value to our clients.",
  },
  {
    title: "End-to-End Solutions",
    text: "From acquisition and development to management and advisory, we provide multiple solutions under one roof.",
  },
  {
    title: "Local Market Knowledge",
    text: "Our focus on Lagos and its evolving property market enables us to identify opportunities and challenges that matter to our clients.",
  },
  {
    title: "Long-Term Relationships",
    text: "We are not interested in one-off transactions alone. We aim to become the real estate partner our clients can return to for years to come.",
  },
];

export const PROMISE: [string, string][] = [
  ["We don’t just sell properties.", "We create clarity."],
  ["We don’t just facilitate transactions.", "We build relationships."],
  ["We don’t just identify opportunities.", "We help you understand them."],
  ["We don’t just build properties.", "We build value, confidence and legacies."],
];

export const BRAND_BELIEF =
  "At House Mattas Properties Ltd, we believe that the right property can become more than a building or a piece of land—it can become a foundation for security, income, growth and generational wealth.";

export const BRAND_COMMITMENT =
  "That is why we are committed to helping our clients make better property decisions today for a stronger tomorrow.";

/** The closing call to action lists exactly what clients can come to us for. */
export const INTENTS = [
  "Buy",
  "Sell",
  "Develop",
  "Invest",
  "Acquire Land",
  "Manage a Property",
  "Verify an Opportunity",
] as const;
export type Intent = (typeof INTENTS)[number];
