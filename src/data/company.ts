export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  department: "Leadership" | "Worldwide Representatives" | "Operations & Sales" | "Senior Trekking & Climbing Guides";
  bio: string;
  experience: string;
  initials: string;
  accentBg: string;
}

export interface CompanyPageData {
  slug: string;
  title: string;
  breadcrumb: string;
  eyebrow: string;
  lead: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  ctaText?: string;
  ctaHref?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    slug: "prem-k-khatry",
    name: "Prem K. Khatry",
    role: "Founder, Managing Director & CEO",
    department: "Leadership",
    bio: "Before founding Himalaya Trekking Team in 2006, Prem spent over a decade working as a mountain guide across Nepal's Himalayas. Growing up in rural Gorkha District inspired both his deep commitment to ethical mountain tourism and his founding of Sambhav Nepal in 2007 to support rural schools, healthcare, women's empowerment, and disaster relief.",
    experience: "30+ years Himalayan guiding & travel leadership",
    initials: "PK",
    accentBg: "#2e2619",
  },
  {
    slug: "sujan-khatry",
    name: "Sujan",
    role: "Nepal Travel Specialist & Operations",
    department: "Worldwide Representatives",
    bio: "Based in Kathmandu, Sujan guides travelers worldwide through trip selection, custom private itineraries, permits, and pre-departure preparation via WhatsApp (+977 985 1233710) and video consultations.",
    experience: "Nepal, Bhutan & Tibet Trip Planning",
    initials: "SJ",
    accentBg: "#213347",
  },
  {
    slug: "kathy-us-rep",
    name: "Kathy",
    role: "United States Representative",
    department: "Worldwide Representatives",
    bio: "Kathy supports North American travelers with time-zone friendly phone consultations (+1 877 306 0650), pre-trek gear preparation, and group coordination.",
    experience: "North America Traveler Support",
    initials: "KT",
    accentBg: "#2b3b4e",
  },
  {
    slug: "melanie-ch-rep",
    name: "Melanie",
    role: "Switzerland & Europe Representative",
    department: "Worldwide Representatives",
    bio: "Based in Switzerland, Melanie assists European trekkers with route comparisons, multi-country planning, and preparation advice via WhatsApp (+41 76 566 2003).",
    experience: "European Traveler Advisory",
    initials: "ML",
    accentBg: "#3d2729",
  },
  {
    slug: "abex-id-rep",
    name: "Abex",
    role: "Indonesia & Southeast Asia Representative",
    department: "Worldwide Representatives",
    bio: "Abex helps travelers from Indonesia and across Southeast Asia plan Himalayan treks, climbing trips, and private group departures (+62 812 7016 0460).",
    experience: "Southeast Asia Trekking Groups",
    initials: "AB",
    accentBg: "#1e3a34",
  },
  {
    slug: "sihyoung-kr-rep",
    name: "Sihyoung",
    role: "South Korea Representative",
    department: "Worldwide Representatives",
    bio: "Sihyoung assists Korean-speaking trekkers planning Everest, Annapurna, Manaslu, and Bhutan adventures (+82 10 9340 1692).",
    experience: "South Korea Himalayan Advisory",
    initials: "SH",
    accentBg: "#2e2b45",
  },
  {
    slug: "ram-senior-guide",
    name: "Ram (Senior Guide)",
    role: "Lead Trekking Guide",
    department: "Senior Trekking & Climbing Guides",
    bio: "Frequently praised in traveler reviews on Tripadvisor and Google, Ram leads Everest Base Camp, Annapurna, and high-pass expeditions with Wilderness First Aid certification and warm encouragement.",
    experience: "15+ years leading Khumbu & Annapurna treks",
    initials: "RM",
    accentBg: "#1f3a3d",
  },
  {
    slug: "raj-senior-guide",
    name: "Raj (Senior Guide)",
    role: "Lead Trekking Guide",
    department: "Senior Trekking & Climbing Guides",
    bio: "Licensed Nepal mountain guide specializing in Everest Base Camp, Gokyo Lakes, and Annapurna Base Camp small-group and private treks.",
    experience: "12+ years Himalayan guiding",
    initials: "RJ",
    accentBg: "#2e3b2b",
  },
  {
    slug: "pasang-sherpa-climbing-guide",
    name: "Pasang Sherpa",
    role: "NMA Certified Peak Climbing Guide",
    department: "Senior Trekking & Climbing Guides",
    bio: "Veteran high-altitude climbing leader specializing in Island Peak, Mera Peak, Lobuche East, and Ama Dablam technical safety and rope management.",
    experience: "NMA Certified Alpine Climbing Leader",
    initials: "PS",
    accentBg: "#33394a",
  },
  {
    slug: "dipak-operations-lead",
    name: "Dipak",
    role: "Kathmandu Logistics & Permit Coordinator",
    department: "Operations & Sales",
    bio: "Manages domestic Lukla/Pokhara flight scheduling, national park and restricted-area permits, and 24/7 emergency operations from our Thamel head office.",
    experience: "Kathmandu Operations & Fleet Dispatch",
    initials: "DP",
    accentBg: "#3b2f24",
  },
  {
    slug: "sita-sustainability-officer",
    name: "Sita",
    role: "Sustainability & Community Coordinator",
    department: "Operations & Sales",
    bio: "Oversees Travelife Certified compliance audits, Katadyn filtration deployment, and community voluntourism coordination with Sambhav Nepal.",
    experience: "GSTC & Travelife Sustainability Compliance",
    initials: "ST",
    accentBg: "#1e3d32",
  },
  {
    slug: "pemba-sherpa-guide",
    name: "Pemba Sherpa",
    role: "Senior Khumbu & High Passes Guide",
    department: "Senior Trekking & Climbing Guides",
    bio: "Raised in Solukhumbu, Pemba brings unmatched knowledge of Everest Three Passes, Gokyo Valley, and Sherpa monastic heritage.",
    experience: "14+ years Khumbu specialist",
    initials: "PB",
    accentBg: "#2a3441",
  },
];

export const COMPANY_PAGES: CompanyPageData[] = [
  {
    slug: "book-with-confidence",
    title: "Book with Confidence",
    breadcrumb: "Book with Confidence",
    eyebrow: "TRAVELER PROTECTION",
    lead: "Flexible travel options, Lifetime Deposit Protection, transparent pricing, and 24/7 support before, during, and after your Himalayan journey.",
    sections: [
      {
        heading: "Lifetime Deposit Protection",
        paragraphs: [
          "Plans can change unexpectedly. When you confirm a trip with Himalaya Trekking Team, your deposit is protected for life — allowing you to reschedule your dates or transfer your credit toward another Nepal, Bhutan, or Tibet itinerary.",
        ],
      },
      {
        heading: "Guaranteed Departures & Direct Local Support",
        paragraphs: [
          "Every confirmed group departure is guaranteed to run regardless of final group size. You book directly with our government-licensed Kathmandu office (Tourism License No. 812) with 24/7 emergency SOS access (+977 9802002225).",
        ],
      },
    ],
    ctaText: "Browse All Trips",
    ctaHref: "/find-trips/",
  },
  {
    slug: "awards",
    title: "Awards and Achievements",
    breadcrumb: "Awards and Achievements",
    eyebrow: "RECOGNITION",
    lead: "Honored by travelers worldwide and independent sustainability auditors across more than two decades of Himalayan operations.",
    sections: [
      {
        heading: "Tripadvisor Travellers' Choice Best of the Best (2022, 2024, 2025 & 2026)",
        paragraphs: [
          "Awarded to less than 1% of experiences worldwide, Himalaya Trekking Team's Everest Base Camp Trek and company service have earned repeated Best of the Best recognition based on over 3,765 verified Tripadvisor reviews.",
        ],
      },
      {
        heading: "Travelife Certified for Sustainability",
        paragraphs: [
          "Following an independent on-site audit aligned with Global Sustainable Tourism Council (GSTC) Criteria, Himalaya Trekking Team achieved full Travelife Certified status.",
        ],
      },
    ],
    ctaText: "Read Traveler Reviews",
    ctaHref: "/reviews/",
  },
  {
    slug: "affiliations",
    title: "Our Affiliations",
    breadcrumb: "Our Affiliations",
    eyebrow: "CREDENTIALS & PARTNERS",
    lead: "Himalaya Trekking Team is fully licensed by the Government of Nepal and proud to maintain active membership with leading international trekking, mountaineering, and sustainability bodies.",
    sections: [
      {
        heading: "Government Licensing & Official Memberships",
        paragraphs: [
          "Operating under Nepal Tourism License No. 812 and Company Registration No. 43821, we are active members of the Trekking Agencies' Association of Nepal (TAAN), Nepal Mountaineering Association (NMA), Adventure Travel Trade Association (ATTA), Kathmandu Environmental Education Project (KEEP), Pacific Asia Travel Association (PATA), Adventure Travel Conservation Fund (ATCF), Sustainable Travel International, Leave No Trace, and Travelife.",
        ],
      },
    ],
  },
  {
    slug: "legal-documents",
    title: "Legal Documents",
    breadcrumb: "Legal Documents",
    eyebrow: "TRANSPARENCY",
    lead: "Official registration, taxation, and tourism licensing details for Himalaya Trekking Team (Kathmandu, Nepal).",
    sections: [
      {
        heading: "Official Registration Details",
        paragraphs: [
          "Tourism License No.: 812 · Company Registration No.: 43821 · Registered Office: A1 Business complex, Thamel Marg, Kathmandu, Bagmati Province 44600, Nepal.",
          "Copies of official government certificates, TAAN membership, NMA mountaineering authorization, and Travelife Certification documents are maintained at our Kathmandu head office and available for verification on request.",
        ],
      },
    ],
  },
  {
    slug: "responsible-travel",
    title: "Responsible Travel",
    breadcrumb: "Responsible Travel",
    eyebrow: "SUSTAINABILITY",
    lead: "Protecting fragile Himalayan ecosystems and uplifting local mountain communities through every trek and tour we operate.",
    sections: [
      {
        heading: "Travelife Certified & Plastic-Free Hydration",
        paragraphs: [
          "Every trekking guide carries a Katadyn Pocket Water Filter to eliminate disposable plastic bottles across Sagarmatha, Annapurna, Manaslu, and Langtang trails. We strictly enforce Leave No Trace principles and fair porter welfare.",
        ],
      },
      {
        heading: "Community Investment via Sambhav Nepal",
        paragraphs: [
          "Since 2007, we have partnered with Sambhav Nepal to support 25,000+ rural students, 10 community health laboratories serving 200,000+ residents, women's livelihood projects, and disaster relief.",
        ],
      },
    ],
  },
  {
    slug: "sustainability-policy",
    title: "Sustainability Policy",
    breadcrumb: "Sustainability Policy",
    eyebrow: "TRAVELIFE CERTIFIED",
    lead: "Our formal commitment to GSTC-aligned environmental stewardship, ethical employment, and socio-economic community benefit.",
    sections: [
      {
        heading: "Core Sustainability Commitments",
        paragraphs: [
          "Himalaya Trekking Team integrates measurable sustainability benchmarks across office operations, supplier procurement, mountain transport, teahouse partnerships, and wildlife/cultural excursions.",
        ],
        bullets: [
          "Ethical Guide and Porter Policy with weight caps, fair wages, warm gear, and full insurance",
          "Katadyn water filtration on treks to reduce single-use plastic waste",
          "CO2 Neutral Website commitment and low-impact local sourcing",
          "Zero tolerance for corruption, child exploitation, or trade in forbidden wildlife/heritage souvenirs",
        ],
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    breadcrumb: "Terms and Conditions",
    eyebrow: "BOOKING POLICIES",
    lead: "Clear booking, deposit, Lifetime Deposit Protection, cancellation, insurance, and high-altitude itinerary terms for Himalaya Trekking Team trips.",
    sections: [
      {
        heading: "1. Booking & Deposit",
        paragraphs: [
          "A trip reservation is confirmed upon receipt of the required deposit and completed traveler registration details. Deposits are protected under Himalaya Trekking Team's Lifetime Deposit Protection policy when advance notice is provided.",
        ],
      },
      {
        heading: "2. Mandatory Travel Insurance",
        paragraphs: [
          "All trekking and climbing guests must hold valid travel insurance covering medical treatment and emergency helicopter evacuation up to the maximum elevation of their booked itinerary.",
        ],
      },
      {
        heading: "3. Mountain Weather & Flight Flexibility",
        paragraphs: [
          "Mountain flights (such as Lukla, Jomsom, and Paro) and high passes are subject to Himalayan weather conditions. Our operations team prioritizes traveler safety when adjusting schedules.",
        ],
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    breadcrumb: "Privacy Policy",
    eyebrow: "DATA PROTECTION",
    lead: "How Himalaya Trekking Team collects, uses, and safeguards traveler passport, permit, insurance, and inquiry information.",
    sections: [
      {
        heading: "Use of Traveler Information",
        paragraphs: [
          "Personal details submitted via booking or inquiry forms are used strictly for trip planning, government trekking permit issuance, domestic flight ticketing, hotel reservations, and emergency medical coordination.",
        ],
      },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    breadcrumb: "Cookie Policy",
    eyebrow: "WEBSITE POLICIES",
    lead: "Information on essential, analytics, and preference cookies used across himalayatrekkingteam.com.",
    sections: [
      {
        heading: "How Cookies Are Used",
        paragraphs: [
          "We use essential cookies to keep search filters, theme preferences, and inquiry forms functioning smoothly, alongside privacy-respecting analytics to improve traveler resources.",
        ],
      },
    ],
  },
  {
    slug: "mission-statement",
    title: "Mission Statement",
    breadcrumb: "Mission Statement",
    eyebrow: "OUR PURPOSE",
    lead: "To deliver safe, authentic, and transformative Himalayan adventures while championing responsible tourism and rural Nepali communities.",
    sections: [
      {
        heading: "Vision & Mission",
        paragraphs: [
          "Since 2006, our mission has been to set the benchmark for locally operated adventure travel in Nepal, Bhutan, and Tibet — pairing world-class safety standards with heartfelt Himalayan hospitality.",
        ],
      },
    ],
  },
  {
    slug: "our-fleets",
    title: "Our Fleets",
    breadcrumb: "Our Fleets",
    eyebrow: "TRANSPORTATION",
    lead: "Well-maintained private sedans, 4WD jeeps, Toyota HiAce vans, and tourist coaches operated by experienced mountain drivers.",
    sections: [
      {
        heading: "Safe & Comfortable Ground Transport",
        paragraphs: [
          "From Tribhuvan Airport transfers and Kathmandu heritage drives to rugged Manaslu, Upper Mustang, and Syabrubesi mountain roads, our vehicles undergo regular mechanical inspections and carry first-aid kits.",
        ],
      },
    ],
  },
  {
    slug: "partner-with-ace",
    title: "Partner with Us",
    breadcrumb: "Partner with Us",
    eyebrow: "B2B & COLLABORATIONS",
    lead: "Trusted local ground-handling partner in Nepal, Bhutan, and Tibet for international travel agencies, university expeditions, charity groups, and content creators.",
    sections: [
      {
        heading: "Why Global Travel Partners Work With Himalaya Trekking Team",
        paragraphs: [
          "Benefit from 20+ years of direct Kathmandu operations, Travelife Certified compliance, public liability coverage, dedicated B2B account managers, and consistent 5-star guest satisfaction.",
        ],
      },
    ],
    ctaText: "Contact Our Partnership Desk",
    ctaHref: "/contact-us/",
  },
  {
    slug: "newsletter",
    title: "Sign Up for Newsletter",
    breadcrumb: "Newsletter",
    eyebrow: "STAY UPDATED",
    lead: "Receive seasonal Himalayan trail conditions, new 2027–2028 departure dates, packing checklists, and exclusive offers from Himalaya Trekking Team.",
    sections: [
      {
        heading: "What You'll Receive",
        paragraphs: [
          "Curated trail guides written by our local mountain leaders, early-bird festival tour updates for Bhutan and Mustang, and inspiring Sambhav Nepal community impact milestones.",
        ],
      },
    ],
  },
  {
    slug: "offers",
    title: "Special Offers & Group Discounts",
    breadcrumb: "Offers",
    eyebrow: "VALUE & SAVINGS",
    lead: "Save through transparent group booking tiers, early-bird seasonal departures, and returning traveler benefits.",
    sections: [
      {
        heading: "Group Booking Discounts",
        paragraphs: [
          "Traveling with friends, family, or a club? Our published tiered group pricing (for example, Everest Base Camp from USD 1,550 for 1 pax down to USD 1,380 per person for 10–14 pax) rewards group bookings automatically.",
        ],
      },
    ],
    ctaText: "Find Your Trip",
    ctaHref: "/find-trips/",
  },
  {
    slug: "community-support-through-sambhav-nepal",
    title: "Community Support through Sambhav Nepal",
    breadcrumb: "Community Support",
    eyebrow: "COMMUNITY IMPACT",
    lead: "Partnering with Sambhav Nepal since 2007 to empower rural communities in Gorkha District through education, health labs, women's initiatives, and disaster response.",
    sections: [
      {
        heading: "Measurable Grassroots Impact",
        paragraphs: [
          "Founded by Himalaya Trekking Team MD & CEO Prem K. Khatry, Sambhav Nepal channels tourism-backed support directly into rural mountain villages.",
        ],
        bullets: [
          "25,000+ Gorkha District students supported with winter clothing and school supplies",
          "10 community health laboratories established, benefiting 200,000+ residents",
          "10,800+ women empowered through cultural and livelihood programs",
          "13 ambulances provided during COVID-19 and frontline 2015 earthquake & 2026 flash-flood relief",
        ],
      },
    ],
  },
  {
    slug: "guide-and-porter-policy",
    title: "Guide and Porter Policy",
    breadcrumb: "Guide and Porter Policy",
    eyebrow: "ETHICAL TREKKING",
    lead: "Strict weight limits, fair wages, full medical/evacuation insurance, warm mountain gear, and respectful working conditions for every crew member.",
    sections: [
      {
        heading: "Protecting the People Who Carry the Trail",
        paragraphs: [
          "We limit porter loads strictly (maximum 9 kg per trekker with 1 porter per 2 trekkers), provide warm clothing and shelter allowances, maintain comprehensive staff insurance, and pay living wages above industry baselines.",
        ],
      },
    ],
  },
];

// Additional policy & initiative slugs from /site-map/ mapped cleanly to CompanyPageData
const EXTRA_POLICY_TITLES: Record<string, { title: string; eyebrow: string; lead: string }> = {
  "altitude-for-autism": { title: "Altitude for Autism", eyebrow: "CHARITY INITIATIVE", lead: "Supporting autism awareness and fundraising treks in the Nepal Himalayas." },
  "child-sponsorship-program": { title: "Child Sponsorship Program", eyebrow: "EDUCATION SUPPORT", lead: "Long-term educational sponsorships helping rural Nepali children attend school." },
  "covid-19-emergency-response": { title: "Covid-19 Emergency Response", eyebrow: "COMMUNITY RELIEF", lead: "Documenting our 13-ambulance campaign and rural healthcare mobilization across Gorkha." },
  "everest-base-camp-trek-ad": { title: "Everest Base Camp Trek — 2027 Departures", eyebrow: "SIGNATURE TREK", lead: "Explore Nepal's #1 Tripadvisor Best of the Best 14-day Everest Base Camp Trek from USD 1,500." },
  "nepal-earthquake-relief": { title: "Nepal Earthquake Relief", eyebrow: "DISASTER RESPONSE", lead: "Frontline emergency shelter, school rebuilding, and home reconstruction following the 2015 earthquake." },
  "trishuli-river-clean-up-campaign": { title: "Trishuli River Clean-Up Campaign", eyebrow: "ENVIRONMENTAL ACTION", lead: "Community river conservation and waste clean-up drives organized with local partners." },
  "sustainable-accommodation-policy": { title: "Sustainable Accommodation Policy", eyebrow: "SUSTAINABILITY POLICY", lead: "Our environmental and community standards for selecting Kathmandu hotels and mountain teahouses." },
  "sustainable-accommodation-providers": { title: "Sustainable Accommodation Providers", eyebrow: "SUSTAINABILITY POLICY", lead: "Vetted eco-conscious hotels and Himalayan lodges partnered with Himalaya Trekking Team." },
  "sustainable-anti-corruption-policy": { title: "Sustainable Anti-Corruption Policy", eyebrow: "SUSTAINABILITY POLICY", lead: "Zero-tolerance ethics and transparent business governance across all operations." },
  "sustainable-excursion-and-code-of-conduct-policy": { title: "Sustainable Excursion and Code of Conduct Policy", eyebrow: "SUSTAINABILITY POLICY", lead: "Respectful cultural, wildlife, and monastery guidelines for travelers and guides." },
  "sustainable-forbidden-souvenirs-policy": { title: "Sustainable Forbidden Souvenirs Policy", eyebrow: "SUSTAINABILITY POLICY", lead: "Protecting endangered Himalayan wildlife and ancient cultural artifacts from illegal trade." },
  "sustainable-human-resources-manual-policy": { title: "Sustainable Human Resources Manual Policy", eyebrow: "SUSTAINABILITY POLICY", lead: "Fair employment, equal opportunity, training, and welfare commitments for all our team." },
  "sustainable-partner-agency-policy": { title: "Sustainable Partner Agency Policy", eyebrow: "SUSTAINABILITY POLICY", lead: "Sustainability expectations shared with our partner operators in Bhutan, Tibet, and overseas." },
  "sustainable-procurement-policy": { title: "Sustainable Procurement Policy", eyebrow: "SUSTAINABILITY POLICY", lead: "Prioritizing local Nepali suppliers, reusable materials, and low-waste purchasing." },
  "sustainable-transportation-policy": { title: "Sustainable Transportation Policy", eyebrow: "SUSTAINABILITY POLICY", lead: "Fuel efficiency, regular vehicle maintenance, and responsible mountain transit guidelines." },
  "terms-and-conditions-old": { title: "Terms and Conditions (Archive)", eyebrow: "ARCHIVE", lead: "Archived reference version of Himalaya Trekking Team's previous booking terms. Please refer to our current Terms & Conditions for active bookings." },
};

export const ALL_COMPANY_PAGES: CompanyPageData[] = [
  ...COMPANY_PAGES,
  ...Object.entries(EXTRA_POLICY_TITLES).map(([slug, meta]) => ({
    slug,
    title: meta.title,
    breadcrumb: meta.title,
    eyebrow: meta.eyebrow,
    lead: meta.lead,
    sections: [
      {
        heading: "Policy & Program Overview",
        paragraphs: [
          meta.lead,
          "As a Travelife Certified trekking and tour operator licensed in Nepal since 2006 (Tourism License No. 812), Himalaya Trekking Team maintains full written documentation of this policy at our Kathmandu head office and reviews compliance annually against GSTC Criteria.",
        ],
      },
    ],
    ctaText: "Contact Our Team",
    ctaHref: "/contact-us/",
  })),
];

export function getCompanyPageBySlug(slug: string): CompanyPageData | undefined {
  return ALL_COMPANY_PAGES.find((p) => p.slug === slug);
}

export function getTeamMemberBySlug(slug: string): TeamMember | undefined {
  return TEAM_MEMBERS.find((m) => m.slug === slug);
}
