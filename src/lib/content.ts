// Rich, niche-accurate content blocks + centralized COPY for NG Insurance Online.

import { FileText, Search, ShieldCheck, CheckCircle2, Flame, Clock, Star, Scale, Headphones, Map } from "lucide-react";

interface ServiceDetail {
  heroBlurb: string;
  whatsCovered: string[];
  whoItsFor: string[];
  whyCca: string[];
  faqs: { q: string; a: string }[];
}

// ============================================================
// PROCESS steps — exported SEPARATELY (not under COPY)
// ============================================================
export const PROCESS = [
  {
    step: "01",
    icon: FileText,
    title: "Submit your info",
    description:
      "Complete our short quote form — business name, scope of gas work, state(s), fleet size, and loss history. Takes about 4 minutes.",
  },
  {
    step: "02",
    icon: Search,
    title: "We shop the markets",
    description:
      "Our gas contractor specialists submit your risk to A-rated specialty markets and E&S carriers that actually understand natural gas operations.",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Receive competitive options",
    description:
      "We present your best options with a clear comparison — GL, CPL, WC, auto, and umbrella side by side — within 15 minutes for most risks.",
  },
  {
    step: "04",
    icon: CheckCircle2,
    title: "Bind and get certificates",
    description:
      "Choose your coverage, bind online, and receive certificates of insurance the same day. Electronic delivery to utility companies and municipalities.",
  },
] as const;

// ============================================================
// WHY CHOOSE items — exported SEPARATELY
// ============================================================
export const WHY_CHOOSE = [
  {
    icon: Flame,
    title: "Gas contractor specialists",
    description:
      "We write natural gas contractors exclusively. Our underwriters understand CPL, gas migration liability, and the unique risk profile of gas distribution work.",
  },
  {
    icon: Clock,
    title: "15-minute quotes",
    description:
      "Most gas contractor risks are quoted in 15 minutes or less. We keep dedicated capacity with specialty markets so you're not waiting days for a response.",
  },
  {
    icon: Star,
    title: "A-rated carriers",
    description:
      "We place with Markel, Philadelphia Insurance, James River, and other A-rated markets that utility companies and municipalities recognize and accept.",
  },
  {
    icon: Scale,
    title: "Competitive pricing",
    description:
      "Access to specialty E&S markets means we compete for gas contractor risks that standard carriers decline or price too high.",
  },
  {
    icon: Headphones,
    title: "One-call service",
    description:
      "GL, CPL, WC, auto, bonds — one agency coordinates everything. One call, one renewal date, one certificate contact.",
  },
  {
    icon: Map,
    title: "All 50 states",
    description:
      "Licensed and writing in every state. Whether you're a TX Gulf Coast contractor or a PA Marcellus Shale crew, we cover you.",
  },
] as const;

// ============================================================
// COPY — all page-level text used by components
// ============================================================
export const COPY = {
  hero: {
    h1Lead: "Natural Gas Contractor",
    h1Highlight: "Insurance Specialists",
    subcopy:
      "Specialty GL, contractor pollution liability, workers' comp, commercial auto, and bonds for natural gas service contractors, pipeline crews, and gas distribution companies — 15-minute quotes from A-rated carriers.",
    statValue: "19+",
    statLabel: "Years Insuring Gas Contractors",
    imageAlt: "Natural gas service contractors working on a gas line installation",
  },

  process: {
    lead: "From application to bound certificate, our streamlined process handles your full gas contractor program efficiently.",
  },

  coverage: {
    eyebrow: "What we cover",
    h2Lead: "Complete insurance programs",
    h2Highlight: "built for gas contractors",
    lead: "From GL and CPL to workers' comp and bonds — we coordinate every line of coverage your natural gas contracting business requires.",
    imageAlt: "Natural gas pipeline contractor insurance coverage overview",
    badgeTitle: "Specialty Gas Markets",
    badgeSub: "E&S + Admitted Carriers",
  },

  servicesGrid: {
    h2Lead: "Coverage lines",
    h2Highlight: "for gas contractors",
    lead: "Every coverage line a natural gas service contractor or pipeline crew needs — from core GL and CPL to bonds and equipment coverage.",
  },

  why: {
    eyebrow: "Why choose us",
    h2Lead: "Gas contractor specialists",
    h2Highlight: "since 2005",
    lead: "Nineteen years writing natural gas contractor risks. We know CPL, we know pipeline exclusions, and we know how to get your certificate to the utility company the same day.",
    sidebarTitle: "Our carrier partners",
    sidebarBody:
      "We place natural gas contractor risks with Markel, James River, Philadelphia Insurance, Houston Casualty, and other A-rated specialty carriers with dedicated gas contractor programs.",
  },

  testimonials: {
    eyebrow: "Client stories",
    h2Lead: "Gas contractors trust",
    h2Highlight: "NG Insurance Online",
  },

  footer: {
    ctaTitle: "Get your gas contractor quote",
    ctaSubcopy:
      "15-minute quotes · A-rated carriers · GL + CPL + WC + bonds in one program.",
    description:
      "NG Insurance Online is a specialty division of Contractors Choice Agency. We write natural gas service contractors, pipeline crews, and gas distribution companies in all 50 states.",
  },

  finalCta: {
    h2Lead: "Ready to get your",
    h2Highlight: "gas contractor quote?",
    lead: "Start your application now — most risks receive quotes in 15 minutes. Our specialists are available to answer questions about GL, CPL, bonds, and more.",
  },

  ctaBand: {
    defaultTitle: "Get your gas contractor insurance quote today",
    defaultDescription:
      "A-rated markets · GL + CPL + WC + bonds in one program · 15-minute quotes · all 50 states",
  },

  faq: {
    defaultTitleLead: "Natural gas contractor",
    defaultTitleHighlight: "insurance questions",
  },

  servicesPage: {
    metaTitle: "Natural Gas Contractor Insurance Coverage | NG Insurance Online",
    metaDescription:
      "GL, contractor pollution liability, workers' comp, commercial auto, umbrella, tools & equipment, and bonds for natural gas contractors and pipeline crews.",
    h1Lead: "Gas Contractor Insurance",
    h1Highlight: "Coverage Lines",
    lead: "Every insurance line your natural gas contracting business needs — quoted together, bound together, renewed together.",
    ogTitle: "Natural Gas Contractor Insurance | NG Insurance Online",
    ogDescription:
      "Specialty GL, CPL, WC, auto, umbrella, bonds, and tools coverage for natural gas contractors nationwide.",
    ctaTitle: "Get a gas contractor quote",
    ctaDescription:
      "Tell us about your gas operations and we'll return competitive quotes from A-rated specialty markets within 15 minutes.",
  },

  blogPage: {
    metaTitle: "Natural Gas Contractor Insurance Blog | NG Insurance Online",
    metaDescription:
      "Expert articles on GL, contractor pollution liability, workers' comp, bonds, and risk management for natural gas contractors and pipeline companies.",
    h1Lead: "Gas Contractor Insurance",
    h1Highlight: "Resources",
    lead: "Expert guidance on protecting your natural gas contracting business — GL, CPL, workers' comp, bonds, and more.",
    ogTitle: "Gas Contractor Insurance Blog | NG Insurance Online",
    ogDescription:
      "Expert articles and guides on natural gas contractor insurance — coverage requirements, risk management, and market insights.",
  },

  serviceDetail: {
    h1Suffix: "Insurance for Natural Gas Contractors",
    imageAltSuffix: "insurance for natural gas contractors and pipeline crews",
    category: "Gas Contractor Coverage",
  },

  about: {
    metaTitle: "About NG Insurance Online | Natural Gas Contractor Specialists",
    metaDescription:
      "Since 2005, NG Insurance Online has specialized in natural gas contractor insurance — GL, CPL, WC, bonds, and commercial auto from A-rated specialty carriers.",
    h1Lead: "Specialists in",
    h1Highlight: "Gas Contractor Insurance",
    lead: "Since 2005, we've been placing specialty insurance programs for natural gas service contractors and pipeline crews across all 50 states.",
    imageAlt: "NG Insurance Online team specializing in natural gas contractor insurance",
    storyEyebrow: "Our story",
    storyTitle: "Built for the gas industry",
    storyLead:
      "NG Insurance Online was founded in 2005 by insurance professionals who saw a gap in the market: natural gas contractors were being misclassified, under-insured, or declined by standard carriers who didn't understand their operations. We built a specialty practice around gas contractor risks — from single-crew service companies to multi-rig pipeline contractors.",
    valuesTitle: "What sets us apart",
    timeline: [
      {
        year: "2005",
        title: "Founded as a gas contractor specialty",
        body: "Launched with a focus on placing GL and CPL for natural gas service contractors in Texas and Oklahoma.",
      },
      {
        year: "2010",
        title: "Expanded to workers' comp and commercial auto",
        body: "Added WC and fleet programs as our carrier relationships deepened with Markel, James River, and Philadelphia Insurance.",
      },
      {
        year: "2015",
        title: "Nationwide bonding capability",
        body: "Established dedicated capacity for performance bonds and license bonds for gas contractors bidding on utility and municipal projects.",
      },
      {
        year: "2020",
        title: "E&S market access expanded",
        body: "Added E&S surplus lines capacity for hard-to-place gas contractor risks, including accounts with prior pollution claims.",
      },
      {
        year: "2024",
        title: "All 50 states, full program capacity",
        body: "Writing complete gas contractor programs — GL, CPL, WC, auto, umbrella, bonds — in all 50 states with same-day certificate delivery.",
      },
    ],
    values: [
      {
        icon: "Flame",
        title: "Industry expertise",
        desc: "We write gas contractors exclusively. Our team understands CPL, gas migration liability, and the coverage requirements of major utility companies.",
      },
      {
        icon: "Zap",
        title: "Speed",
        desc: "15-minute quotes, same-day certificates. Gas contractors can't wait three days for a COI — we move fast.",
      },
      {
        icon: "Users",
        title: "One program coordinator",
        desc: "GL, CPL, WC, auto, bonds — one agency, one renewal date, one contact. No juggling multiple brokers for your program lines.",
      },
    ],
  },

  quote: {
    h1Lead: "Get Your Gas Contractor",
    h1Highlight: "Insurance Quote",
    lead: "Tell us about your natural gas operations — we'll return competitive quotes within 15 minutes.",
    businessPlaceholder: "Business name",
    emailPlaceholder: "Email address",
    phonePlaceholder: "Phone number",
    messagePlaceholder:
      "Describe your natural gas operations: service area, scope of work (service lines, distribution mains, appliance hookups), fleet size, payroll estimate, and annual revenue.",
    errorMessage:
      "There was an issue submitting your request. Please call us at (844) 967-5247.",
    trustNicheTitle: "Gas contractor specialists",
    trustNicheDesc:
      "Our team understands natural gas contractor risks — CPL, pipeline exclusions, utility company certificate requirements, and bonding for regulated gas work.",
  },

  contact: {
    h1Lead: "Contact",
    h1Highlight: "NG Insurance Online",
    lead: "Reach our gas contractor insurance specialists. We respond to all inquiries within one business hour.",
    errorMessage:
      "There was an issue sending your message. Please call us at (844) 967-5247.",
  },

  coveragePage: {
    metaTitle: "Natural Gas Contractor Insurance — Coverage Area | NG Insurance Online",
    metaDescription:
      "NG Insurance Online writes GL, CPL, WC, and bonds for natural gas contractors in all 50 states. Featured markets in TX, OK, LA, CO, WY, PA, OH, and WV.",
    h1Lead: "Coverage Area for",
    h1Highlight: "Gas Contractors",
    lead: "We write natural gas contractor insurance programs in all 50 states, with specialty market depth in major gas-producing regions.",
    sectionTitle: "Where we write gas contractor coverage",
    nationwideLead:
      "From Texas Gulf Coast gas distribution contractors to Appalachian shale pipeline crews, we place natural gas contractor insurance programs in every U.S. state using A-rated admitted and E&S markets.",
    faqs: [
      {
        q: "Do you write natural gas contractors in all 50 states?",
        a: "Yes. We are licensed and placing natural gas contractor insurance programs — including GL, CPL, WC, auto, and bonds — in all 50 states.",
      },
      {
        q: "Can you insure a gas contractor with prior pollution claims?",
        a: "Yes. We have access to E&S surplus lines markets that specialize in gas contractor risks with prior CPL claims. These accounts require more information to underwrite but we have placed many with prior claims history.",
      },
      {
        q: "What states have the most active gas contractor markets?",
        a: "Texas, Oklahoma, Pennsylvania, Ohio, West Virginia, Louisiana, Colorado, and Wyoming represent our highest-volume natural gas contractor markets due to active shale and conventional gas production.",
      },
    ],
  },

  homeFaqs: [
    {
      q: "What types of natural gas contractors do you insure?",
      a: "We insure natural gas service contractors, gas distribution contractors, intrastate pipeline contractors, gas appliance hookup technicians, meter set crews, gas gathering system contractors, and related trade contractors who work with natural gas as their primary scope of work.",
    },
    {
      q: "What is Contractor Pollution Liability (CPL) and why do gas contractors need it?",
      a: "Contractor Pollution Liability (CPL) covers cleanup costs and third-party damages from pollution conditions arising from your gas contractor operations — including gas migration, leaks, indoor accumulation events, and underground releases. Standard GL policies exclude most pollution events, making CPL essential for natural gas contractors.",
    },
    {
      q: "How fast can I get a certificate of insurance?",
      a: "For most natural gas contractor risks, we can quote in 15 minutes and deliver a certificate of insurance the same day after binding. Electronic delivery is available for utility companies, municipalities, and general contractors.",
    },
    {
      q: "What is the difference between GL and CPL for a gas contractor?",
      a: "General Liability (GL) covers bodily injury and property damage from your operations — for example, a customer tripping over your equipment. Contractor Pollution Liability (CPL) is triggered by a pollution condition — for example, a gas migration event that causes property damage or a health claim to a neighboring homeowner. Gas contractors typically need both.",
    },
    {
      q: "Do you write bonds for gas contractors?",
      a: "Yes. We write license bonds, permit bonds, performance bonds, and payment bonds for natural gas contractors. These are frequently required by state utility commissions, municipalities, and private utility companies as a condition of doing regulated gas work.",
    },
    {
      q: "Can you insure a gas contractor with multiple states of operation?",
      a: "Yes. Our programs are designed for contractors who work across state lines — GL and CPL policies can be endorsed for all states where you operate, and WC can be written with coverage in multiple states.",
    },
    {
      q: "What carriers do you use for natural gas contractor insurance?",
      a: "We place with Markel, James River Insurance, Philadelphia Insurance Companies, Houston Casualty Company, Nationwide, Berkley One, and other A-rated specialty and E&S carriers with dedicated natural gas contractor programs.",
    },
    {
      q: "What information do I need to get a gas contractor quote?",
      a: "To quote your program, we need: business name and years in operation, states where you work, scope of gas contractor operations (service lines, distribution mains, appliance hookups, etc.), annual revenue and payroll, fleet description, and 3-5 years of loss history. Most quotes are returned in 15 minutes.",
    },
    {
      q: "Do you insure gas contractors with prior pollution claims?",
      a: "Yes, in many cases. Prior CPL claims are underwritten on a case-by-case basis. We access E&S markets with higher risk tolerance for gas contractor risks with loss history. Provide full details of prior claims and we'll work to find a market.",
    },
    {
      q: "How much does general liability insurance cost for a gas contractor?",
      a: "Natural gas contractor GL premiums vary widely based on your annual revenue, scope of work, states of operation, and loss history. Small gas service contractors may pay $2,500–$6,000 annually for GL. Larger pipeline contractors may pay $15,000–$50,000 or more. CPL, WC, and umbrella are priced separately.",
    },
  ],
};

export const HOME_FAQS = COPY.homeFaqs;

export const GENERAL_FAQS = [
  ...COPY.homeFaqs,
  {
    q: "What is a gas contractor umbrella policy and when do I need one?",
    a: "A commercial umbrella policy provides excess liability coverage above your GL, auto, and employer's liability limits. Many utility companies and municipalities require gas contractors to carry $2M–$5M in umbrella coverage. We can structure your umbrella to sit on top of all primary lines.",
  },
  {
    q: "Can you insure a gas contractor who also does HVAC or plumbing work?",
    a: "Yes. We regularly insure multi-trade contractors for whom natural gas work is a primary line. We'll structure the GL and CPL to cover all your scopes of work under one program.",
  },
  {
    q: "Do I need CPL if I only do appliance hookups and service line work?",
    a: "Yes, we recommend CPL even for appliance hookup contractors. Gas migration from a faulty hookup can trigger a pollution condition — and standard GL will deny those claims. CPL is relatively affordable and provides critical protection.",
  },
  {
    q: "What is a performance bond and how do gas contractors get one?",
    a: "A performance bond guarantees that you'll complete a contracted project according to its terms. Gas contractors bidding on utility projects or municipal gas distribution work are commonly required to post performance bonds. We work with surety companies to issue bonds quickly, often within 24–48 hours of a complete application.",
  },
  {
    q: "How do I add additional insureds to my gas contractor policy?",
    a: "Additional insured endorsements are standard practice in the gas contracting industry. When you bind with us, we'll automatically add any required additional insureds — utility companies, project owners, general contractors — to your GL and CPL policies.",
  },
  {
    q: "What is the policy period for natural gas contractor GL coverage?",
    a: "Most GL and CPL policies are written on a 12-month policy period with annual renewal. Multi-year options may be available for larger accounts with stable loss history.",
  },
  {
    q: "Can I get same-day coverage for a new gas contracting job?",
    a: "In many cases, yes. If you have an active policy with us, we can often add locations or projects same-day. For new clients, we work to bind within the same business day for most standard risks.",
  },
  {
    q: "Do you insure gas contractors who do work in underground confined spaces?",
    a: "Yes. Confined space work is common in gas distribution contracting and can be covered under GL and WC. Some carriers may require a confined space safety program as a condition of coverage.",
  },
  {
    q: "What happens if my gas company non-renews my CPL policy?",
    a: "Non-renewal due to a prior claim is one of the most common situations we handle. We have access to E&S markets that will consider gas contractor risks with prior CPL claims. Contact us immediately when you receive a non-renewal notice so we have enough time to place alternative coverage.",
  },
  {
    q: "Is there a minimum revenue or size requirement to get coverage?",
    a: "No minimum size requirement. We write solo gas service contractors with $50K in annual revenue and multi-state pipeline contractors with $10M+ in revenue. Every size of gas contracting business can access our markets.",
  },
];

// ============================================================
// SERVICE DETAIL — per-service page content
// ============================================================
export const SERVICE_DETAIL: Record<string, ServiceDetail> = {
  "general-liability": {
    heroBlurb:
      "General Liability insurance is the foundation of every natural gas contractor's insurance program. Our GL policies are written specifically for gas service contractors, pipeline crews, and gas distribution companies — with endorsements for completed operations, products liability, and additional insured status for utility companies.",
    whatsCovered: [
      "Bodily injury to third parties on your job site or from your completed work",
      "Property damage caused by your gas contractor operations",
      "Completed operations coverage for post-job incidents",
      "Products liability for equipment or materials you supply",
      "Personal and advertising injury",
      "Medical payments to injured third parties",
      "Additional insured endorsements for utility companies and project owners",
    ],
    whoItsFor: [
      "Natural gas service contractors (service line installation and repair)",
      "Gas distribution system contractors",
      "Intrastate pipeline contractors",
      "Gas appliance hookup technicians and plumber-gas hybrid contractors",
      "Gas meter set and service restoration crews",
      "Gas gathering system contractors",
    ],
    whyCca: [
      "GL policies written on specialty contractor forms — not standard BOP",
      "Utility-recognized additional insured wording accepted by major gas companies",
      "Completed operations tail coverage options for long-tail gas contractor risks",
      "E&S options for contractors declined by standard carriers",
      "Same-day certificates when you need a COI for a job start",
    ],
    faqs: [
      {
        q: "Does GL cover gas migration events?",
        a: "No. Standard GL policies have pollution exclusions that typically exclude gas migration and release events. You need Contractor Pollution Liability (CPL) for those claims. Our programs pair GL and CPL together to close this gap.",
      },
      {
        q: "What GL limits do utility companies typically require?",
        a: "Most major utility companies require a minimum of $1M per occurrence / $2M aggregate GL, plus additional insured status. Some larger projects require $2M/$4M or higher. We can write GL limits up to $5M per occurrence.",
      },
      {
        q: "Can I get GL with no prior insurance history?",
        a: "Yes. New ventures and contractors without prior GL history can obtain coverage. We have E&S markets that will consider first-time applicants with the right safety programs and scope documentation.",
      },
    ],
  },
  "contractor-pollution-liability": {
    heroBlurb:
      "Contractor Pollution Liability (CPL) is the most critical — and most often missing — coverage for natural gas contractors. A single gas migration event, indoor accumulation claim, or underground release can trigger a multi-million dollar pollution claim that standard GL will deny. Our CPL programs are purpose-built for gas contractor operations.",
    whatsCovered: [
      "Third-party bodily injury from gas migration or release events",
      "Property damage from pollution conditions caused by your operations",
      "Cleanup and remediation costs for gas-related pollution conditions",
      "Indoor gas accumulation incidents from installation or maintenance work",
      "Underground release events from piping work",
      "Emergency response costs",
      "Legal defense costs for pollution claims",
    ],
    whoItsFor: [
      "Natural gas service contractors performing any gas piping or installation work",
      "Pipeline contractors with underground gas systems",
      "Gas appliance installation contractors",
      "Gas distribution system operators and contractors",
      "Any contractor where a gas release or migration could result from their work",
    ],
    whyCca: [
      "CPL specialists — we write more gas contractor CPL than any other line",
      "Access to E&S markets for accounts with prior pollution claims",
      "Occurrence and claims-made CPL form options",
      "CPL structured to match your GL policy for seamless coverage",
      "Experienced claims advocacy if a pollution event occurs",
    ],
    faqs: [
      {
        q: "Is CPL claims-made or occurrence based?",
        a: "CPL is most commonly written on a claims-made form, meaning the policy in effect when the claim is reported covers the loss — not the policy in effect when the pollution condition occurred. We recommend extended reporting period (tail) options to protect against late-reported events.",
      },
      {
        q: "How much does CPL cost for a gas contractor?",
        a: "CPL premiums for gas contractors typically range from $1,500–$8,000 annually depending on your scope of work, revenue, states of operation, and loss history. Accounts with prior claims may pay more but we can still find markets.",
      },
      {
        q: "Can I buy CPL as a standalone policy?",
        a: "Yes. CPL can be purchased as a standalone policy or bundled with your GL. Some specialty markets require GL and CPL to be written together under a combined contractor's program.",
      },
    ],
  },
  "workers-compensation": {
    heroBlurb:
      "Workers' Compensation for natural gas contractors requires carriers who understand the unique hazards of gas operations — high-pressure environments, confined spaces, excavation work, and the physical demands of field crews. Our WC programs are written with specialty carriers who understand gas contractor operations and rate them appropriately.",
    whatsCovered: [
      "Medical expenses for on-the-job injuries",
      "Lost wage replacement during recovery",
      "Permanent disability benefits",
      "Death benefits for surviving family members",
      "Employer's liability for suits arising from workplace injuries",
      "Coverage for excavation, confined space, and high-pressure line work",
      "Multi-state coverage for crews working across state lines",
    ],
    whoItsFor: [
      "Natural gas service companies with field technicians and service crews",
      "Pipeline contractors with manual labor and heavy equipment operators",
      "Gas gathering system contractors",
      "Gas distribution company subcontractors",
      "Any gas contractor with W-2 employees",
    ],
    whyCca: [
      "Specialty WC carriers who understand gas contractor operations",
      "Accurate class code assignment for gas work vs. general construction",
      "Multi-state WC programs for contractors who cross state lines",
      "Experience modification factor (EMR) management guidance",
      "Pay-as-you-go WC options based on actual payroll",
    ],
    faqs: [
      {
        q: "What WC class codes apply to natural gas contractors?",
        a: "Common WC codes for gas contractors include 6325 (gas mains and connections), 8601 (gas plant workers), and various plumbing codes for mixed-trade contractors. Proper class code assignment is critical — misclassification leads to audits and unexpected premium increases.",
      },
      {
        q: "Do subcontractors need their own WC policy?",
        a: "Yes. Any subcontractor you hire who doesn't have their own WC policy may be added to your payroll during audit, increasing your premium. We recommend requiring WC certificates from all subs.",
      },
      {
        q: "Can I get WC if my gas contracting business is new?",
        a: "Yes. New ventures can obtain WC coverage. You'll be assigned a base rate without experience modification for your first 3 years, which adjusts up or down based on your actual claims experience.",
      },
    ],
  },
  "commercial-auto": {
    heroBlurb:
      "Commercial Auto insurance for natural gas contractors covers the service trucks, utility vans, equipment trailers, and heavy vehicles that move your crews and equipment between job sites. Our commercial auto programs include liability, physical damage, and hired/non-owned coverage for fleets of any size.",
    whatsCovered: [
      "Auto liability for bodily injury and property damage",
      "Physical damage (collision and comprehensive) for your vehicles",
      "Hired auto liability for rented vehicles",
      "Non-owned auto liability for employees using personal vehicles",
      "Uninsured/underinsured motorist coverage",
      "Medical payments for vehicle occupants",
      "Trailer interchange coverage for equipment trailers",
    ],
    whoItsFor: [
      "Gas service contractors with service trucks or vans",
      "Pipeline contractors with heavy equipment and flatbed trailers",
      "Gas gathering contractors with multi-vehicle fleets",
      "Gas distribution contractors with large fleets serving utility companies",
    ],
    whyCca: [
      "Fleet programs from 1–100+ vehicles",
      "DOT-compliant coverage for contractors with regulated vehicles",
      "Blanket additional insured endorsements for utility fleets",
      "Competitive rates for gas contractor fleets with good MVR history",
      "Rental reimbursement options to keep crews working after an accident",
    ],
    faqs: [
      {
        q: "Do I need a commercial auto policy or can I use personal auto?",
        a: "Commercial auto is required if you use vehicles for business purposes. Personal auto policies typically exclude coverage when the vehicle is being used for business, so any accident in a personal vehicle used for work could result in a denied claim.",
      },
      {
        q: "Does commercial auto cover my tools and equipment in the vehicle?",
        a: "No. Tools and equipment are not covered under commercial auto policies. You need a separate Tools & Equipment / Inland Marine policy for coverage on tools and equipment in your vehicles.",
      },
      {
        q: "What is hired and non-owned auto coverage?",
        a: "Hired auto covers vehicles you rent or lease temporarily. Non-owned auto covers vehicles owned personally by employees when used for business purposes. Both are important for gas contractors whose crews may use personal vehicles for job site travel.",
      },
    ],
  },
  umbrella: {
    heroBlurb:
      "A Commercial Umbrella policy provides excess liability coverage above your GL, commercial auto, and employer's liability limits — critical for natural gas contractors whose operations expose them to catastrophic loss potential. Most utility companies and municipalities require gas contractors to carry umbrella limits of $2M–$5M.",
    whatsCovered: [
      "Excess coverage above GL per-occurrence and aggregate limits",
      "Excess coverage above commercial auto liability limits",
      "Excess coverage above employer's liability limits",
      "Defense costs above primary policy limits",
      "Broader-than-primary coverage in some cases",
      "Worldwide coverage extensions available",
    ],
    whoItsFor: [
      "Gas contractors with utility company minimum insurance requirements",
      "Pipeline contractors working on large infrastructure projects",
      "Gas distribution system contractors with high exposure volumes",
      "Any gas contractor who wants catastrophic liability protection",
    ],
    whyCca: [
      "Umbrella programs designed to sit over your specific GL, auto, and WC",
      "Limits available from $1M to $25M+",
      "Same carrier umbrella programs for seamless coverage response",
      "Quick certificate issuance to satisfy utility company requirements",
      "Competitive pricing for gas contractor umbrella risks",
    ],
    faqs: [
      {
        q: "How much umbrella coverage does a gas contractor need?",
        a: "Most major utility companies require $2M–$5M in umbrella coverage for gas service contractors. Large pipeline projects may require $10M or more. We'll review your contracts and recommend appropriate limits.",
      },
      {
        q: "Can I get umbrella coverage from a different carrier than my GL?",
        a: "Yes, but it's often better to use the same carrier. A same-carrier umbrella eliminates potential coverage disputes about which policy responds first and ensures seamless claims handling.",
      },
      {
        q: "Does umbrella cover pollution events?",
        a: "Standard umbrella policies generally do not follow the CPL policy and do not provide excess coverage for pollution claims. You need an umbrella that specifically follows your CPL policy, which we can structure for larger accounts.",
      },
    ],
  },
  "tools-and-equipment": {
    heroBlurb:
      "Tools & Equipment coverage (inland marine) protects the specialized meters, pipe fusion machines, leak detectors, pressure testing equipment, and field tools that natural gas contractors depend on. Standard GL does not cover your own equipment — this separate inland marine policy keeps you working after a theft or accident.",
    whatsCovered: [
      "Theft of tools and equipment from vehicles or job sites",
      "Accidental damage or breakage",
      "Pipe fusion machines and welding equipment",
      "Electronic leak detection equipment and gas meters",
      "Pressure testing and purging equipment",
      "Small hand tools and power tools",
      "Equipment on and off the job site",
    ],
    whoItsFor: [
      "Gas service contractors with specialized field equipment",
      "Pipeline contractors with fusion machines and pressure testers",
      "Gas distribution contractors with fleet-mounted equipment",
      "Any gas contractor with significant tool and equipment investment",
    ],
    whyCca: [
      "Blanket equipment coverage with automatic coverage for new purchases",
      "Low deductible options for high-value specialized equipment",
      "Scheduled coverage for individual high-value items",
      "No per-item limit restrictions on blanket programs",
      "Quick claim settlement to minimize job site downtime",
    ],
    faqs: [
      {
        q: "Is my equipment covered while in transit?",
        a: "Yes. Tools & Equipment / Inland Marine coverage follows your equipment wherever it goes — on the job site, in transit, or stored at your shop — as long as it's within the policy territory (usually the continental U.S.).",
      },
      {
        q: "Do I need to list every tool individually?",
        a: "Not necessarily. Blanket inland marine policies cover all your tools and equipment up to a specified blanket limit without scheduling each item. High-value individual items (like fusion machines) can be scheduled separately for full replacement cost.",
      },
      {
        q: "Does my GL policy cover stolen tools?",
        a: "No. GL covers liability — claims against you from third parties. Your own tools and equipment are first-party property, and require a Tools & Equipment or Inland Marine policy for coverage.",
      },
    ],
  },
  bonds: {
    heroBlurb:
      "Contractor Bonds for natural gas contractors include license bonds, permit bonds, performance bonds, and payment bonds required by state utility commissions, municipalities, and private utility companies. We work with surety companies to place bonds quickly — often within 24–48 hours of a complete application.",
    whatsCovered: [
      "License bonds required by state utility commissions",
      "Permit bonds for individual gas work permits",
      "Performance bonds guaranteeing project completion",
      "Payment bonds for labor and material payment on utility projects",
      "Maintenance bonds for warranty periods after project completion",
      "Supply bonds for material or equipment supply contracts",
    ],
    whoItsFor: [
      "Gas contractors bidding on utility company projects",
      "Gas distribution contractors requiring municipal permits",
      "Pipeline contractors with regulatory bonding requirements",
      "Gas service companies with state licensing requirements",
      "Any gas contractor required to post a bond by a client or regulator",
    ],
    whyCca: [
      "Dedicated surety relationships for gas contractor bonds",
      "24–48 hour turnaround for most performance bonds",
      "Single-source bonding combined with your GL, CPL, and WC program",
      "Competitive surety rates for gas contractors with strong financials",
      "Support for ongoing bond facilities for frequent bidders",
    ],
    faqs: [
      {
        q: "What is the difference between a performance bond and a payment bond?",
        a: "A performance bond guarantees you'll complete the project according to its terms. A payment bond guarantees you'll pay your subcontractors and suppliers. On many gas utility projects, both are required simultaneously.",
      },
      {
        q: "How much does a gas contractor performance bond cost?",
        a: "Bond premiums typically range from 1%–3% of the bond amount for gas contractors with good credit and financials. A $100,000 performance bond might cost $1,000–$3,000. Rates vary by surety company and your financial strength.",
      },
      {
        q: "Can I get a bond if I've had a bond claim in the past?",
        a: "Prior bond claims make bonding more difficult but not impossible. We work with specialty surety markets that will consider accounts with prior bond history on a case-by-case basis, often requiring collateral for larger bonds.",
      },
    ],
  },
};

// ============================================================
// AZ_REGIONS — must be objects with name + note
// ============================================================
export const AZ_REGIONS = [
  { name: "Texas & Gulf Coast", note: "Houston energy corridor, Gulf Coast gas distribution" },
  { name: "Oklahoma & Mid-Continent", note: "OKC, Tulsa, Mid-Continent basin contractors" },
  { name: "Louisiana & Mid-South", note: "Haynesville Shale, intrastate pipeline contractors" },
  { name: "Colorado & Rocky Mountain", note: "DJ Basin, Front Range gas service contractors" },
  { name: "Wyoming & Mountain West", note: "Pinedale Anticline, Jonah Field gas contractors" },
  { name: "Pennsylvania & Appalachia", note: "Marcellus Shale, Pittsburgh-area pipeline crews" },
  { name: "Ohio & Midwest", note: "Utica/Marcellus shale, Columbus-area gas contractors" },
  { name: "West Virginia & Appalachia", note: "Appalachian basin gas distribution and pipeline" },
  { name: "All Other States", note: "Licensed and placing gas contractor coverage in all 50 states" },
];

// ============================================================
// Re-export constants from site.ts for backward compatibility
// ============================================================
export { US_STATES, YEARS_OPTIONS, QUOTE_SERVICE_TYPES } from "./site";
