export const SITE = {
  name: "NG Insurance Online",
  legalName: "Contractors Choice Agency, LLC",
  domain: "nginsuranceonline.com",
  url: "https://www.nginsuranceonline.com",
  phone: "(844) 967-5247",
  phoneHref: "tel:+18449675247",
  email: "info@nginsuranceonline.com",
  address: {
    street: "5765 F Burke Centre Pkwy, Suite 253",
    city: "Burke",
    state: "VA",
    zip: "22015",
  },
  established: 2005,
  hours: "Mon–Fri 8am–6pm ET",
  npn: "8608479",
  tagline: "Specialty Insurance for Natural Gas Contractors",
  description:
    "NG Insurance Online provides specialty insurance programs for natural gas contractors, pipeline crews, and gas service companies across the United States. Get quotes in 15 minutes.",
  credentials: [
    { label: "Licensed in All 50 States", value: "All 50 States", icon: "MapPin" },
    { label: "Founded 2005", value: "2005", icon: "CalendarCheck" },
    { label: "A-Rated Carriers", value: "A-Rated", icon: "Award" },
    { label: "15-Minute Quotes", value: "15 min", icon: "Timer" },
    { label: "Gas Contractor Specialists", value: "Specialty", icon: "HardHat" },
    { label: "Same-Day Certificates", value: "Same Day", icon: "Zap" },
  ],
  stats: [
    { value: 19, suffix: "+", prefix: "", label: "Years in Business" },
    { value: 50, suffix: "", prefix: "", label: "States Licensed" },
    { value: 8, suffix: "+", prefix: "", label: "A-Rated Carrier Partners" },
    { value: 15, suffix: " min", prefix: "", label: "Average Quote Time" },
  ],
  carriers: [
    "Markel",
    "James River",
    "Philadelphia Insurance",
    "Nationwide",
    "Berkley One",
    "Zurich",
    "Houston Casualty Company",
    "AmTrust",
  ],
  testimonials: [
    {
      name: "Derek Whitfield",
      role: "Owner, Whitfield Gas Services",
      location: "Houston, TX",
      quote: "Got my full GL plus contractor pollution liability package in under 20 minutes. These guys know gas contractors — no explaining what we do.",
      rating: 5,
    },
    {
      name: "Susan Okafor",
      role: "Owner, Okafor Pipeline Contractors",
      location: "Pittsburgh, PA",
      quote: "Third year with NG Insurance Online. They handle our WC, auto, and umbrella. Claims process was smooth when a crew member was injured on-site.",
      rating: 5,
    },
    {
      name: "Lenny Trujillo",
      role: "Owner, Trujillo Natural Gas LLC",
      location: "Denver, CO",
      quote: "I needed bonds AND GL AND pollution liability all on the same renewal date. They made it happen. One contact, one renewal — love it.",
      rating: 5,
    },
    {
      name: "Amanda Kowalski",
      role: "Owner, Lakefront Gas & Mechanical",
      location: "Columbus, OH",
      quote: "Our carrier non-renewed us after a small pollution claim. NG Insurance Online placed us with an E&S market the same week. Phenomenal service.",
      rating: 5,
    },
  ],
};

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: string;
  keywords: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "general-liability",
    title: "General Liability",
    short: "Core GL coverage for gas contractors",
    description:
      "Broad-form general liability for natural gas service contractors and pipeline crews. Covers bodily injury, property damage, completed operations, and products liability arising from gas distribution, service line work, and appliance hookups.",
    icon: "Shield",
    keywords: [
      "natural gas contractor general liability",
      "gas service company GL insurance",
      "pipeline contractor liability coverage",
    ],
  },
  {
    slug: "contractor-pollution-liability",
    title: "Contractor Pollution Liability",
    short: "CPL for gas migration and release events",
    description:
      "Contractor Pollution Liability (CPL) covers cleanup costs, third-party bodily injury, and property damage from pollution conditions arising from your gas contractor operations — including gas migration, underground release, and indoor accumulation events.",
    icon: "Wind",
    keywords: [
      "contractor pollution liability natural gas",
      "CPL insurance gas contractor",
      "gas release pollution coverage",
    ],
  },
  {
    slug: "workers-compensation",
    title: "Workers' Compensation",
    short: "WC for gas contractor field crews",
    description:
      "State-compliant workers' compensation insurance for natural gas contractor field crews and service technicians. Covers medical expenses, lost wages, and employer liability for on-the-job injuries in high-risk gas and pipeline operations.",
    icon: "HardHat",
    keywords: [
      "workers comp natural gas contractors",
      "gas contractor workers compensation",
      "pipeline crew WC insurance",
    ],
  },
  {
    slug: "commercial-auto",
    title: "Commercial Auto",
    short: "Fleet and service vehicle coverage",
    description:
      "Commercial auto coverage for service trucks, utility vans, and heavy equipment trailers used by natural gas contractors. Includes liability, physical damage, and hired/non-owned auto for crews traveling between job sites.",
    icon: "Truck",
    keywords: [
      "commercial auto gas contractor",
      "service truck fleet insurance",
      "pipeline vehicle insurance",
    ],
  },
  {
    slug: "umbrella",
    title: "Commercial Umbrella",
    short: "Excess liability above your primary limits",
    description:
      "Commercial umbrella coverage that sits above your GL, auto, and employer's liability to protect your business from catastrophic losses. Essential for gas contractors working on large utility projects with high minimum insurance requirements.",
    icon: "Umbrella",
    keywords: [
      "umbrella insurance gas contractors",
      "excess liability pipeline contractor",
      "natural gas contractor umbrella policy",
    ],
  },
  {
    slug: "tools-and-equipment",
    title: "Tools & Equipment",
    short: "Coverage for specialized gas tools and equipment",
    description:
      "Inland marine coverage for the specialized tools, meters, leak detectors, pipe fusion equipment, and other equipment used by natural gas contractors. Covers theft, accidental damage, and breakdown on and off the job site.",
    icon: "Wrench",
    keywords: [
      "tools and equipment insurance gas contractor",
      "gas pipe fusion equipment coverage",
      "contractor equipment inland marine",
    ],
  },
  {
    slug: "bonds",
    title: "Contractor Bonds",
    short: "License, permit, and performance bonds",
    description:
      "License bonds, permit bonds, performance and payment bonds for natural gas contractors bidding on utility projects, municipal contracts, and regulated gas distribution work. Fast turnaround, competitive rates.",
    icon: "FileCheck",
    keywords: [
      "natural gas contractor bond",
      "pipeline contractor performance bond",
      "gas contractor license bond",
    ],
  },
];

export interface Location {
  slug: string;
  name: string;
  state: string;
  region: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  blurb: string;
}

export const LOCATIONS: Location[] = [
  {
    slug: "houston-tx",
    name: "Houston, TX",
    state: "Texas",
    region: "Gulf Coast",
    metaTitle: "Natural Gas Contractor Insurance — Houston, TX | NG Insurance Online",
    metaDescription:
      "Specialty GL, contractor pollution liability, WC, and bonds for Houston natural gas contractors and pipeline crews. 15-minute quotes. A-rated carriers.",
    h1: "Natural Gas Contractor Insurance in Houston, TX",
    intro: "Serving Houston's energy corridor and Gulf Coast gas markets since 2005.",
    blurb:
      "Houston is the capital of the U.S. energy industry. We specialize in natural gas contractor insurance for Houston-area service companies, pipeline crews, and gas distribution contractors operating in Harris County and surrounding energy corridor communities.",
  },
  {
    slug: "oklahoma-city-ok",
    name: "Oklahoma City, OK",
    state: "Oklahoma",
    region: "Mid-Continent",
    metaTitle: "Natural Gas Contractor Insurance — Oklahoma City, OK | NG Insurance Online",
    metaDescription:
      "GL, contractor pollution liability, WC, bonds, and commercial auto for Oklahoma gas contractors. Specialty markets, A-rated carriers, 15-minute quotes.",
    h1: "Natural Gas Contractor Insurance in Oklahoma City, OK",
    intro: "Oklahoma's largest gas contractor specialty market.",
    blurb:
      "Oklahoma's natural gas industry is among the most active in the nation. We provide specialty insurance for OKC-area gas service contractors, distribution companies, and pipeline crews working across the Mid-Continent basin.",
  },
  {
    slug: "shreveport-la",
    name: "Shreveport, LA",
    state: "Louisiana",
    region: "Mid-South",
    metaTitle: "Natural Gas Contractor Insurance — Shreveport, LA | NG Insurance Online",
    metaDescription:
      "Specialty insurance for Shreveport-area gas contractors. GL, CPL, WC, auto, and bonds. Louisiana-licensed. 15-minute quotes.",
    h1: "Natural Gas Contractor Insurance in Shreveport, LA",
    intro: "Specialty coverage for Louisiana gas and pipeline contractors.",
    blurb:
      "Shreveport sits at the center of the Haynesville Shale play and a dense network of intrastate gas pipelines. We insure natural gas service contractors and pipeline contractors throughout the Shreveport-Bossier region and across Louisiana.",
  },
  {
    slug: "denver-co",
    name: "Denver, CO",
    state: "Colorado",
    region: "Rocky Mountain",
    metaTitle: "Natural Gas Contractor Insurance — Denver, CO | NG Insurance Online",
    metaDescription:
      "Specialty insurance for Denver-area natural gas contractors. GL, CPL, WC, bonds, and commercial auto. Rocky Mountain markets covered.",
    h1: "Natural Gas Contractor Insurance in Denver, CO",
    intro: "Rocky Mountain specialty coverage for CO gas contractors.",
    blurb:
      "Colorado's Front Range is home to hundreds of active natural gas service contractors and distribution companies. We place GL, contractor pollution liability, workers' comp, and bonds for Denver-area and statewide Colorado gas contractors.",
  },
  {
    slug: "casper-wy",
    name: "Casper, WY",
    state: "Wyoming",
    region: "Rocky Mountain",
    metaTitle: "Natural Gas Contractor Insurance — Casper, WY | NG Insurance Online",
    metaDescription:
      "GL, CPL, WC, and bonds for Casper-area Wyoming natural gas contractors. Specialty E&S markets. 15-minute quotes.",
    h1: "Natural Gas Contractor Insurance in Casper, WY",
    intro: "Wyoming gas and pipeline contractor specialists.",
    blurb:
      "Wyoming's Pinedale Anticline and Jonah Field produce significant volumes of natural gas requiring extensive contractor infrastructure. We provide specialty insurance for Casper-area and statewide Wyoming gas contractors and pipeline service companies.",
  },
  {
    slug: "pittsburgh-pa",
    name: "Pittsburgh, PA",
    state: "Pennsylvania",
    region: "Appalachia",
    metaTitle: "Natural Gas Contractor Insurance — Pittsburgh, PA | NG Insurance Online",
    metaDescription:
      "Specialty insurance for Pittsburgh-area Marcellus Shale gas contractors. GL, CPL, WC, auto, bonds. Pennsylvania-licensed.",
    h1: "Natural Gas Contractor Insurance in Pittsburgh, PA",
    intro: "Marcellus Shale contractor insurance specialists.",
    blurb:
      "Pittsburgh is the operational hub for natural gas contractors serving Pennsylvania's prolific Marcellus Shale formation. We insure gas gathering contractors, gas service companies, and pipeline crews throughout southwestern PA and the Appalachian basin.",
  },
  {
    slug: "columbus-oh",
    name: "Columbus, OH",
    state: "Ohio",
    region: "Midwest",
    metaTitle: "Natural Gas Contractor Insurance — Columbus, OH | NG Insurance Online",
    metaDescription:
      "Specialty GL, CPL, WC, bonds, and commercial auto for Columbus-area Ohio gas contractors. A-rated carriers, 15-minute quotes.",
    h1: "Natural Gas Contractor Insurance in Columbus, OH",
    intro: "Ohio Utica/Marcellus gas contractor specialists.",
    blurb:
      "Ohio's Utica and Marcellus Shale plays have created a large and growing natural gas contracting sector centered in and around Columbus. We place full insurance programs for Ohio gas service contractors, distribution companies, and pipeline crews.",
  },
  {
    slug: "charleston-wv",
    name: "Charleston, WV",
    state: "West Virginia",
    region: "Appalachia",
    metaTitle: "Natural Gas Contractor Insurance — Charleston, WV | NG Insurance Online",
    metaDescription:
      "Specialty insurance for West Virginia natural gas contractors. GL, CPL, WC, bonds, commercial auto. Charleston and statewide WV coverage.",
    h1: "Natural Gas Contractor Insurance in Charleston, WV",
    intro: "West Virginia's natural gas contractor specialists.",
    blurb:
      "West Virginia is one of the oldest and most active natural gas producing states in the nation. We provide specialty insurance programs for Charleston-area and statewide WV gas service contractors, pipeline crews, and distribution companies.",
  },
];

export const US_STATES = [
  "Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado",
  "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii", "Idaho",
  "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
  "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi",
  "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey",
  "New Mexico", "New York", "North Carolina", "North Dakota", "Ohio",
  "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina",
  "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virginia",
  "Washington", "West Virginia", "Wisconsin", "Wyoming",
];

export const YEARS_OPTIONS = [
  "Less than 1 year",
  "1–2 years",
  "3–5 years",
  "6–10 years",
  "11–20 years",
  "20+ years",
];

export const QUOTE_SERVICE_TYPES = SERVICES.map((s) => s.title);

// Named exports expected by shared components
export const BRAND = {
  brandShort: "NG Insurance Online",
  brandSub: "Gas Contractor Specialists",
  regionPill: "All 50 States · Gas Contractor Specialists",
};

export const NAV_LINKS = [
  { label: "Services", href: "/services" },
  { label: "Coverage Area", href: "/coverage" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const STATS = SITE.stats;
export const TESTIMONIALS = SITE.testimonials;
export const CREDENTIALS = SITE.credentials;
