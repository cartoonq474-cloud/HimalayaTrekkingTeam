export interface Representative {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  flagLabel: string;
  channel: "WhatsApp" | "Call";
  phoneDisplay: string;
  phoneRaw: string;
  href: string;
  role: string;
  initials: string;
  accentBg: string;
}

export interface ReviewItem {
  id: string;
  platform: "Tripadvisor" | "Google" | "Trustpilot" | "Exped Review";
  author: string;
  initials: string;
  date: string;
  rating: number;
  title: string;
  excerpt: string;
  fullText: string;
  tripSlug?: string;
}

export interface VideoReviewItem {
  id: string;
  traveler: string;
  trip: string;
  tripSlug: string;
  youtubeId?: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
  linkText?: string;
  linkHref?: string;
}

export interface EbcComparisonOption {
  tier: string;
  badge?: string;
  title: string;
  slug: string;
  days: number;
  priceUsd: number;
  bestFor: string;
  image: string;
  features: { label: string; included: boolean }[];
}

export const SITE_INFO = {
  brandName: "Himalaya Trekking Team",
  slogan: "Experience the Difference",
  foundedYear: 2006,
  founder: "Prem K. Khatry",
  email: "info@himalayatrekkingteam.com",
  calendlyUrl: "https://calendly.com/bd-acethehimalaya/new-meeting",
  headOffice: {
    label: "Head office",
    address: "A1 Business complex, Thamel Marg, Kathmandu, Bagmati Province 44600",
    phones: ["+97714523719", "+97714523720"],
    phonesDisplay: ["+977 1 4523719", "+977 1 4523720"],
    hours: "Sunday to Friday, 10:00 AM to 6:00 PM. Closed on Saturday.",
    email: "info@himalayatrekkingteam.com",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=A1+Business+complex+Thamel+Marg+Kathmandu+44600+Nepal",
  },
  emergencySos: {
    label: "Emergency SOS (24/7)",
    phoneRaw: "+9779802002225",
    phoneDisplay: "+977 9802002225",
    whatsappHref: "https://wa.me/9779802002225",
  },
  legal: {
    copyright: "© Himalaya Trekking Team · Tourism License No. 812 · Company Regd. 43821",
    tourismLicense: "812",
    companyReg: "43821",
    co2CertUrl: "https://www.co2neutralwebsite.com/certificate/7729/en",
  },
  stats: {
    yearsExperience: "20 Years+",
    reviewsTotal: "4,800+",
    trekSuccessRate2025: "97.4%",
    tripadvisorReviews: 3765,
    googleReviews: 888,
    trustpilotReviews: 161,
    expedReviews: 59,
  },
  socials: [
    { name: "Facebook", href: "https://www.facebook.com/acethehimalaya" },
    { name: "Facebook Group", href: "https://www.facebook.com/groups/everestguide" },
    { name: "Instagram", href: "https://www.instagram.com/acethehimalaya/" },
    { name: "YouTube", href: "https://www.youtube.com/@acethehimalayas" },
    { name: "TikTok", href: "https://www.tiktok.com/@acethehimalaya" },
    { name: "X", href: "https://twitter.com/acethehimalaya" },
  ],
  recommendedPlatforms: [
    {
      name: "Tripadvisor",
      count: "3,765 reviews",
      rating: "5.0",
      href: "https://www.tripadvisor.com/Attraction_Review-g293890-d1957215-Reviews-Ace_the_Himalaya-Kathmandu_Kathmandu_Valley_Bagmati_Zone_Central_Region.html",
      logo: "/images/platforms/tripadvisor.svg",
      logoClass: "h-[24px] w-auto",
    },
    {
      name: "Google",
      count: "888 reviews",
      rating: "5.0",
      href: "https://g.page/r/Car__Z_bLuY8EBM/",
      logo: "/images/platforms/google.svg",
      logoClass: "h-[23px] w-auto translate-y-[1px]",
    },
    {
      name: "Trustpilot",
      count: "161 reviews",
      rating: "5.0",
      href: "https://www.trustpilot.com/review/himalayatrekkingteam.com",
      logo: "/images/platforms/trustpilot.svg",
      logoClass: "h-[24px] w-auto -translate-y-[1px]",
    },
    {
      name: "Bookmundi",
      count: "Recommended",
      rating: "5.0",
      href: "https://www.bookmundi.com/companies/ace-holidays-pvt-ltd/c108",
      logo: "/images/platforms/bookmundi-white.png",
      logoClass: "h-[15px] w-auto",
      badgeStyle: "bookmundi" as const,
    },
    {
      name: "MyRealTrip",
      count: "Recommended",
      rating: "5.0",
      href: "https://www.myrealtrip.com/guides/105779",
      logo: "/images/platforms/myrealtrip.svg",
      logoClass: "h-[22px] w-auto translate-y-[1px]",
    },
    {
      name: "Exped Review",
      count: "59 reviews",
      rating: "5.0",
      href: "https://www.expedreview.com/guide/ace-the-himalaya",
      logo: "/images/platforms/expedreview.png",
      logoClass: "h-[32px] w-auto",
    },
  ],
  askAiLinks: [
    {
      name: "ChatGPT",
      href: "https://chatgpt.com/?q=Tell+me+about+Himalaya+Trekking+Team+trekking+company+in+Nepal",
    },
    {
      name: "Google Gemini",
      href: "https://gemini.google.com/app",
    },
    {
      name: "Claude",
      href: "https://claude.ai/new?q=Tell+me+about+Himalaya+Trekking+Team+trekking+company+in+Nepal",
    },
    {
      name: "Perplexity",
      href: "https://www.perplexity.ai/search?q=Himalaya+Trekking+Team+trekking+company+Nepal",
    },
  ],
};

export const REPRESENTATIVES: Representative[] = [
  {
    id: "sujan",
    name: "Sujan",
    country: "Nepal",
    countryCode: "NP",
    flagLabel: "NP",
    channel: "WhatsApp",
    phoneDisplay: "+977 985 1233710",
    phoneRaw: "+9779851233710",
    href: "https://wa.me/9779851233710",
    role: "Nepal Travel Specialist",
    initials: "SJ",
    accentBg: "#263646",
  },
  {
    id: "prem",
    name: "Prem",
    country: "Nepal",
    countryCode: "NP",
    flagLabel: "NP",
    channel: "WhatsApp",
    phoneDisplay: "+977 985 1102225",
    phoneRaw: "+9779851102225",
    href: "https://wa.me/9779851102225",
    role: "Founder & MD",
    initials: "PK",
    accentBg: "#332a1d",
  },
  {
    id: "kathy",
    name: "Kathy",
    country: "United States",
    countryCode: "US",
    flagLabel: "US",
    channel: "Call",
    phoneDisplay: "+1 877 306 0650",
    phoneRaw: "+18773060650",
    href: "tel:+18773060650",
    role: "North America Representative",
    initials: "KT",
    accentBg: "#2b3a4a",
  },
  {
    id: "melanie",
    name: "Melanie",
    country: "Switzerland",
    countryCode: "CH",
    flagLabel: "CH",
    channel: "WhatsApp",
    phoneDisplay: "+41 76 566 2003",
    phoneRaw: "+41765662003",
    href: "https://wa.me/41765662003",
    role: "Europe Representative",
    initials: "ML",
    accentBg: "#3d2729",
  },
  {
    id: "abex",
    name: "Abex",
    country: "Indonesia",
    countryCode: "ID",
    flagLabel: "ID",
    channel: "WhatsApp",
    phoneDisplay: "+62 812 7016 0460",
    phoneRaw: "+6281270160460",
    href: "https://wa.me/6281270160460",
    role: "Southeast Asia Representative",
    initials: "AB",
    accentBg: "#1e3a34",
  },
  {
    id: "sihyoung",
    name: "Sihyoung",
    country: "South Korea",
    countryCode: "KR",
    flagLabel: "KR",
    channel: "WhatsApp",
    phoneDisplay: "+82 10 9340 1692",
    phoneRaw: "+821093401692",
    href: "https://wa.me/821093401692",
    role: "South Korea Representative",
    initials: "SH",
    accentBg: "#2e2b45",
  },
];

export interface AssociationItem {
  name: string;
  subtitle: string;
  logo: string;
  href: string;
  logoClass: string;
}

export const ASSOCIATIONS: AssociationItem[] = [
  {
    name: "Travelife Certified",
    subtitle: "Excellence in Sustainability",
    logo: "/images/associations/travelife-certified.png",
    href: "https://www.travelife.info/",
    logoClass: "max-h-[46px] max-w-[146px]",
  },
  {
    name: "TAAN",
    subtitle: "Trekking Agencies' Association of Nepal",
    logo: "/images/associations/taan.png",
    href: "https://www.taan.org.np/",
    logoClass: "max-h-[44px] max-w-[168px]",
  },
  {
    name: "NMA",
    subtitle: "Nepal Mountaineering Association",
    logo: "/images/associations/nma.png",
    href: "https://www.nepalmountaineering.org/",
    logoClass: "max-h-[38px] max-w-[192px]",
  },
  {
    name: "ATTA",
    subtitle: "Adventure Travel Trade Association",
    logo: "/images/associations/atta.svg",
    href: "https://www.adventuretravel.biz/",
    logoClass: "max-h-[42px] max-w-[180px]",
  },
  {
    name: "KEEP",
    subtitle: "Kathmandu Environmental Education Project",
    logo: "/images/associations/keep.svg",
    href: "https://keepnepal.org/",
    logoClass: "max-h-[46px] max-w-[148px]",
  },
  {
    name: "PATA",
    subtitle: "Pacific Asia Travel Association",
    logo: "/images/associations/pata.png",
    href: "https://www.pata.org/",
    logoClass: "max-h-[46px] max-w-[126px]",
  },
  {
    name: "ATCF",
    subtitle: "Adventure Travel Conservation Fund",
    logo: "/images/associations/atcf.png",
    href: "https://www.adventuretravelconservationfund.org/",
    logoClass: "max-h-[48px] max-w-[100px]",
  },
  {
    name: "STI",
    subtitle: "Sustainable Travel International",
    logo: "/images/associations/sti.png",
    href: "https://sustainabletravel.org/",
    logoClass: "max-h-[38px] max-w-[186px]",
  },
  {
    name: "Leave No Trace",
    subtitle: "Center for Outdoor Ethics",
    logo: "/images/associations/leave-no-trace.png",
    href: "https://lnt.org/",
    logoClass: "max-h-[42px] max-w-[162px]",
  },
  {
    name: "TAP",
    subtitle: "Travel Alliance Partners",
    logo: "/images/associations/tap.png",
    href: "https://www.tapintotravel.com/",
    logoClass: "max-h-[48px] max-w-[120px]",
  },
];

export const WHY_ACE_PILLARS = [
  {
    title: "Local Himalayan Experts",
    description:
      "Dedicated local professionals are primarily based in our travel destinations and work exclusively for Himalaya Trekking Team to give you an authentic Himalayan experience.",
    icon: "compass",
  },
  {
    title: "High Standard of Safety prioritized",
    description:
      "Your safe and secure trip is our top priority. Fully health-trained guides and staff take care of you throughout the journey.",
    icon: "shield",
  },
  {
    title: "Unbeatable Value",
    description:
      "We at Himalaya Trekking Team carefully curate our itineraries with the best possible services to guarantee that we provide you with the best trip that is value for money.",
    icon: "badge-dollar",
  },
  {
    title: "Top-Notch Service",
    description:
      "Well-experienced professional guides and staff are at your service to provide you with best quality trip experience.",
    icon: "award",
  },
  {
    title: "Socially Responsible",
    description:
      "Himalaya Trekking Team believes in giving back to society primarily through various charity works and encouraging local participation in social causes.",
    icon: "heart",
  },
  {
    title: "Guaranteed Departures",
    description:
      "Our trips have guaranteed departure dates. Once your booking is confirmed, your trip is guaranteed to run irrespective of the number of participants.",
    icon: "calendar-check",
  },
];

export const WHY_ACE_19_REASONS = [
  {
    id: "local-experts",
    title: "1. Local Himalayan Experts",
    body: "Founded in Kathmandu in 2006 by former mountain guide Prem K. Khatry, Himalaya Trekking Team combines over 20 years of company operations with deep regional trail knowledge across Nepal, Bhutan, and Tibet.",
  },
  {
    id: "safety",
    title: "2. High Standard of Safety",
    body: "Wilderness First Aid trained guides, daily oxygen saturation and pulse monitoring at altitude, conservative acclimatization schedules, and 24/7 emergency evacuation coordination.",
  },
  {
    id: "unbeatable-value",
    title: "3. Unbeatable Value",
    body: "Direct local operations without overseas middlemen allow us to deliver superior logistics, lodges, equipment support, and experienced crews at transparent prices.",
  },
  {
    id: "top-notch-service",
    title: "4. Top-Notch Service",
    body: "From airport greeting in Kathmandu to celebration farewell dinners and 24/7 WhatsApp trip support, every detail is handled by dedicated in-house staff.",
  },
  {
    id: "ecotourism",
    title: "5. Travelife Certified Ecotourism",
    body: "Independently assessed against GSTC Criteria, Himalaya Trekking Team is Travelife Certified for responsible tourism, waste reduction, and environmental protection.",
  },
  {
    id: "socially-responsible",
    title: "6. Socially Responsible",
    body: "Since 2007 we have partnered with Sambhav Nepal to fund schools, health labs, women's livelihood programs, and disaster relief across rural Gorkha and Himalayan communities.",
  },
  {
    id: "ethical-treatment",
    title: "7. Ethical Guide & Porter Treatment",
    body: "We enforce strict weight limits, fair wages, comprehensive insurance, warm mountain gear, and full food and lodging provisions for every guide and porter.",
  },
  {
    id: "guaranteed-departures",
    title: "8. Guaranteed Departures",
    body: "Once your booking is confirmed on a scheduled group departure, your trip is guaranteed to run regardless of final group size.",
  },
  {
    id: "easy-booking",
    title: "9. Easy Online Booking & Lifetime Deposit",
    body: "Simple deposit confirmation with Lifetime Deposit Protection so you can reschedule with flexibility if travel plans change.",
  },
  {
    id: "fast-response",
    title: "10. Fast & Personal Response",
    body: "Local Kathmandu specialists and regional representatives in the US, Switzerland, Indonesia, and South Korea answer inquiries promptly across time zones.",
  },
  {
    id: "award-winning",
    title: "11. Award-Winning Reputation",
    body: "Recipient of the Tripadvisor Travellers' Choice Best of the Best award in 2026, 2025, 2024, and 2022 — awarded to less than 1% of experiences worldwide.",
  },
  {
    id: "filtered-water",
    title: "12. Katadyn Filtered Drinking Water",
    body: "Guides carry Katadyn water filtration systems on treks, providing clean drinking water while reducing single-use plastic bottles and saving USD 1–5 per bottle on the trail.",
  },
  {
    id: "group-discounts",
    title: "13. Transparent Group Discounts",
    body: "Clear tiered per-person pricing for couples, families, and larger groups published openly on trip pages.",
  },
  {
    id: "pre-booked-flights",
    title: "14. Pre-Booked Domestic Flights & Permits",
    body: "All Lukla, Pokhara, and remote sector flights plus TIMS, National Park, and Restricted Area Permits are arranged in advance by our operations desk.",
  },
  {
    id: "independent-reviews",
    title: "15. Over 4,800 Independent Reviews",
    body: "Verified 5.0 ratings across Tripadvisor (3,765+), Google (888+), Trustpilot (161+), and Exped Review (59+), never edited or removed.",
  },
  {
    id: "fully-insured",
    title: "16. Public Liability & Staff Insurance",
    body: "Himalaya Trekking Team maintains public liability coverage along with medical and evacuation insurance for all field staff.",
  },
  {
    id: "fully-licensed",
    title: "17. Fully Licensed & Affiliated",
    body: "Government registered (Tourism License No. 812, Company Regd. 43821) and proud members of TAAN, NMA, ATTA, KEEP, and PATA.",
  },
  {
    id: "guide-porter-ratio",
    title: "18. Optimal Guide-to-Trekker Ratio",
    body: "Small group sizes with assistant guides on larger groups and dedicated porter support ensure personalized pacing and high summit/base camp success (97.4% in 2025).",
  },
  {
    id: "beyond-nepal",
    title: "19. Seamless Journeys Beyond Nepal",
    body: "Vetted multi-country logistics connecting Nepal with Bhutan cultural tours, festivals, treks, and Tibet overland or Kailash expeditions.",
  },
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: "r1",
    platform: "Tripadvisor",
    author: "Andy P",
    initials: "AP",
    date: "Dec 2026",
    rating: 5,
    title: "An incredible two weeks with Himalaya Trekking Team.",
    excerpt:
      "I can’t thank Himalaya Trekking Team and our guide Ram enough. Ram was exceptional and from the first moment we knew we were in good hands. Every detail from Kathmandu pickup to Kala Patthar sunrise was seamless.",
    fullText:
      "I can’t thank Himalaya Trekking Team and our guide Ram enough. Ram was exceptional and from the first moment we knew we were in good hands. Every single day on the trail was paced thoughtfully, health checks were thorough, and the camaraderie among our crew made the Everest Base Camp journey unforgettable.",
    tripSlug: "everest-base-camp-trek",
  },
  {
    id: "r2",
    platform: "Tripadvisor",
    author: "Kate P",
    initials: "KP",
    date: "Dec 2026",
    rating: 5,
    title: "Pikey Peak and Renjo La Pass",
    excerpt:
      "I had an amazing experience with Himalaya Trekking Team! I did a 3 week trek from Pikey Peak to Gokyo Valley and then the Renjo La Pass, it has been an unforgettable adventure as a first-time solo traveller.",
    fullText:
      "I had an amazing experience with Himalaya Trekking Team! I did a 3 week trek from Pikey Peak to Gokyo Valley and then the Renjo La Pass, it has been an unforgettable trip! As a first time solo traveller (who is a complete worrier) the experience has completely exceeded every expectation.",
    tripSlug: "gokyo-and-renjo-la-pass-trek",
  },
  {
    id: "r3",
    platform: "Tripadvisor",
    author: "Helena N",
    initials: "HN",
    date: "Nov 2026",
    rating: 5,
    title: "Spectacular journey amazing guide 🙏🏻🇳🇵",
    excerpt:
      "Fabulous journey!!! An amazing week in the Annapurna region. From start to finish I cannot thank Himalaya Trekking Team enough for their support, warmth, and local expertise.",
    fullText:
      "Fabulous journey!!! An amazing week in the Annapurna region. From start to finish I cannot thank Himalaya Trekking Team enough for their support, lodge selection, and constant care on the trail.",
    tripSlug: "annapurna-base-camp-trek",
  },
  {
    id: "r4",
    platform: "Tripadvisor",
    author: "Alice W",
    initials: "AW",
    date: "Nov 2026",
    rating: 5,
    title: "ABC trek",
    excerpt:
      "We had a fantastic experience trekking to Annapurna Base Camp with Himalaya Trekking Team. From start to finish, everything was so well organised and welcoming.",
    fullText:
      "We had a fantastic experience trekking to Annapurna Base Camp with Himalaya Trekking Team. From start to finish, everything was so well organised — permits, private transfers, teahouses, and an encouraging guide.",
    tripSlug: "annapurna-base-camp-trek",
  },
  {
    id: "r5",
    platform: "Tripadvisor",
    author: "Novy C",
    initials: "NC",
    date: "Nov 2026",
    rating: 5,
    title: "We made it",
    excerpt:
      "It was indeed a rewarding trek and we enjoyed every minute of it. Despite mountain weather shifts and rocky trails, our Himalaya Trekking Team kept morale high and everyone safe.",
    fullText:
      "It was indeed an epic trek and we enjoyed every minute of it. Despite the trail obstacles, river crossings, and high altitude, our our local guides handled every adjustment calmly and professionally.",
    tripSlug: "manaslu-circuit-trek",
  },
  {
    id: "r6",
    platform: "Tripadvisor",
    author: "Denzel",
    initials: "D",
    date: "Oct 2026",
    rating: 5,
    title: "Great support from the team throughout the hike",
    excerpt:
      "I booked the trip only a few weeks prior and was unprepared for the trip. However, I did not suffer due to my unpreparedness thanks to the incredible support from Himalaya Trekking Team.",
    fullText:
      "I booked the trip only a few weeks prior and was unprepared for the trip. However, I did not suffer due to my unpreparedness thanks to the clear pre-trip briefing, gear guidance in Thamel, and patient pacing from our guide.",
    tripSlug: "everest-base-camp-trek",
  },
  {
    id: "r7",
    platform: "Tripadvisor",
    author: "Mrittika K",
    initials: "MK",
    date: "Oct 2026",
    rating: 5,
    title: "EBC - Solo Trek",
    excerpt:
      "I recently completed the Everest Base Camp trek as a solo female traveler with Himalaya Trekking Team, and I genuinely could not have asked for a safer or warmer team.",
    fullText:
      "I recently completed the Everest Base Camp trek as a solo female traveler with Himalaya Trekking Team, and I genuinely could not have asked for a better experience. Every check-in felt thoughtful and respectful.",
    tripSlug: "everest-base-camp-trek",
  },
  {
    id: "r8",
    platform: "Tripadvisor",
    author: "Paul B",
    initials: "PB",
    date: "Sep 2026",
    rating: 5,
    title: "60th Birthday at EBC",
    excerpt:
      "I booked an EBC trek for my 60th Birthday early September with Himalaya Trekking Team, everything was perfect from the moment I landed in Kathmandu.",
    fullText:
      "I booked an EBC trek for my 60th Birthday early September with Himalaya Trekking Team, everything was perfect from the moment I landed in Kathmandu — they even surprised me with a birthday cake in the Khumbu!",
    tripSlug: "everest-base-camp-trek",
  },
  {
    id: "r9",
    platform: "Google",
    author: "Jill Plackett",
    initials: "JP",
    date: "Dec 2026",
    rating: 5,
    title: "Unforgettable Himalayan Experience",
    excerpt:
      "Our recent trekking trip with Himalaya Trekking Team was excellent. The whole experience was amazing and our guide Ram & his team of amazing porters were fantastic.",
    fullText:
      "Our recent trekking trip with Himalaya Trekking Team was excellent. The whole experience was amazing and our tour guide Ram & his team of amazing porters were fantastic. It was Ram's constant encouragement, patience & positive spirit that carried us to the top.",
    tripSlug: "everest-base-camp-trek",
  },
  {
    id: "r10",
    platform: "Google",
    author: "Sarah M",
    initials: "SM",
    date: "Nov 2026",
    rating: 5,
    title: "Recommend to anyone and everyone who reads this!",
    excerpt:
      "We had a fantastic trip. We went very early in the season and pretty much had the mountain to ourselves. Himalaya Trekking Team handled every flight and lodge effortlessly.",
    fullText:
      "We had a fantastic trip. We went very early in the season (the first trek) and pretty much had the mountain to ourselves. It was incredibly peaceful and professionally organized.",
    tripSlug: "annapurna-circuit-trek",
  },
  {
    id: "r11",
    platform: "Trustpilot",
    author: "Daniel R",
    initials: "DR",
    date: "Oct 2026",
    rating: 5,
    title: "Amazing trip to EBC with Himalaya Trekking Team",
    excerpt:
      "Himalaya Trekking Team was an awesome company to go with and deal with. Their attention to detail was exceptional. Quick to answer questions before and during the trek.",
    fullText:
      "Himalaya Trekking Team was an awesome company to go with and deal with. Their attention to detail was exceptional. Quick to answer questions, transparent pricing, and Katadyn filtered water saved us money and plastic.",
    tripSlug: "everest-base-camp-trek",
  },
  {
    id: "r12",
    platform: "Exped Review",
    author: "Anonymous",
    initials: "A",
    date: "Dec 2026",
    rating: 5,
    title: "EBC with Helicopter Return",
    excerpt:
      "Trekking to Everest Base Camp with Himalaya Trekking Team was an incredible experience, and our helicopter return made the journey even more memorable.",
    fullText:
      "Trekking to Everest Base Camp with Himalaya Trekking Team was an incredible experience, and our helicopter return made the journey even more memorable. A huge thank you to our guide Ram for his positive attitude and great pacing.",
    tripSlug: "ebc-trek-with-helicopter-return",
  },
];

export const VIDEO_REVIEWS: VideoReviewItem[] = [
  { id: "v1", traveler: "Greg Vanduzer", trip: "Annapurna Base Camp Trek", tripSlug: "annapurna-base-camp-trek", youtubeId: "NZIwxmFGGlI", image: "/images/abc-trek.jpg" },
  { id: "v2", traveler: "Rose Vanduzer", trip: "Annapurna Base Camp Trek", tripSlug: "annapurna-base-camp-trek", youtubeId: "c7i-qidFLno", image: "/images/abc-trek.jpg" },
  { id: "v3", traveler: "Diana Noble", trip: "Annapurna Base Camp Trek", tripSlug: "annapurna-base-camp-trek", youtubeId: "oHWfh_EklDk", image: "/images/langtang-ridge.jpg" },
  { id: "v4", traveler: "Anand & Srinivasan", trip: "Everest Base Camp Trek", tripSlug: "everest-base-camp-trek", image: "/images/ebc-trek.jpg" },
  { id: "v5", traveler: "Anna, Edward, Michelle, Alexa, Samuel", trip: "Annapurna Base Camp Trek", tripSlug: "annapurna-base-camp-trek", image: "/images/abc-trek.jpg" },
  { id: "v6", traveler: "Baptiste, Hugo and Johan", trip: "Annapurna Circuit Trek", tripSlug: "annapurna-circuit-trek", image: "/images/manaslu-trek.jpg" },
  { id: "v7", traveler: "Georgia and Zoe", trip: "Annapurna Base Camp Trek", tripSlug: "annapurna-base-camp-trek", image: "/images/solo-female-trekker.jpg" },
  { id: "v8", traveler: "Patti Shales Lefkos", trip: "Mardi Himal Trek", tripSlug: "mardi-himal-trek", image: "/images/langtang-ridge.jpg" },
  { id: "v9", traveler: "Scott, Michelle & Group", trip: "Everest Base Camp Trek", tripSlug: "everest-base-camp-trek", image: "/images/ebc-trek.jpg" },
  { id: "v10", traveler: "Madhubanti Mukharjee", trip: "Annapurna Base Camp Trek", tripSlug: "annapurna-base-camp-trek", image: "/images/solo-female-trekker.jpg" },
  { id: "v11", traveler: "Libin Shi & Group", trip: "Everest Base Camp Trek", tripSlug: "everest-base-camp-trek", image: "/images/everest-heli.jpg" },
  { id: "v12", traveler: "Anthony & Group", trip: "Everest Base Camp Trek", tripSlug: "everest-base-camp-trek", image: "/images/ebc-trek.jpg" },
  { id: "v13", traveler: "Alex, Saoirse & Elliot", trip: "Everest Base Camp Trek", tripSlug: "everest-base-camp-trek", image: "/images/peak-climbing.jpg" },
  { id: "v14", traveler: "Yuonne, Annielyne, Pepito, Susan & Natividad", trip: "Manaslu Circuit Trek", tripSlug: "manaslu-circuit-trek", image: "/images/manaslu-trek.jpg" },
  { id: "v15", traveler: "Mrittika Kabir", trip: "Everest Base Camp Trek", tripSlug: "everest-base-camp-trek", image: "/images/solo-female-trekker.jpg" },
  { id: "v16", traveler: "Roel Van Heeswijk", trip: "Everest Base Camp Trek", tripSlug: "everest-base-camp-trek", image: "/images/ebc-trek.jpg" },
];

export const EBC_POPULAR_OPTIONS: EbcComparisonOption[] = [
  {
    tier: "Standard",
    badge: "Travelers’ Choice",
    title: "Everest Base Camp Trek",
    slug: "everest-base-camp-trek",
    days: 14,
    priceUsd: 1500,
    bestFor:
      "Ideal for budget-conscious, physically fit trekkers who don’t mind basic amenities and want the classic EBC experience without frills.",
    image: "/images/ebc-trek.jpg",
    features: [
      { label: "3-star hotel in Kathmandu", included: true },
      { label: "Standard teahouse in the mountains", included: true },
      { label: "Attached bathroom up to Namche", included: true },
      { label: "Hot showers available up to Namche", included: true },
      { label: "Meals on a set menu basis", included: true },
      { label: "Hot drinks available 3 times per day", included: true },
      { label: "Filtered water", included: true },
      { label: "Electric blankets", included: false },
      { label: "Wi-Fi and charging", included: false },
      { label: "Sleeping bag and down jacket", included: false },
      { label: "Helicopter return", included: false },
    ],
  },
  {
    tier: "Fly back",
    title: "Everest Base Camp Trek with Helicopter Return",
    slug: "ebc-trek-with-helicopter-return",
    days: 12,
    priceUsd: 2300,
    bestFor:
      "Best suited for trekkers who want the full EBC experience but prefer to skip the descent on foot.",
    image: "/images/everest-heli.jpg",
    features: [
      { label: "3-star hotel in Kathmandu", included: true },
      { label: "Standard teahouse in the mountains", included: true },
      { label: "Attached bathroom up to Namche", included: true },
      { label: "Hot showers available up to Namche", included: true },
      { label: "Meals on a set menu basis", included: true },
      { label: "Hot drinks available 3 times per day", included: true },
      { label: "Filtered water", included: true },
      { label: "Electric blankets", included: false },
      { label: "Wi-Fi and charging", included: false },
      { label: "Sleeping bag and down jacket", included: false },
      { label: "Helicopter return from Gorakshep", included: true },
    ],
  },
  {
    tier: "Luxury",
    title: "Everest Base Camp Luxury Trek",
    slug: "everest-base-camp-luxury-trek",
    days: 14,
    priceUsd: 3150,
    bestFor:
      "Perfect for trekkers who want maximum comfort throughout the journey, including premium lodging and extras.",
    image: "/images/luxury-lodge.jpg",
    features: [
      { label: "5-star hotel in Kathmandu", included: true },
      { label: "Luxury mountain lodges where available", included: true },
      { label: "Attached bathroom up to Dingboche", included: true },
      { label: "Hot showers throughout the trek", included: true },
      { label: "Unlimited food from lodge menus", included: true },
      { label: "Unlimited hot drinks throughout", included: true },
      { label: "Boiled and filtered drinking water", included: true },
      { label: "Electric blankets", included: true },
      { label: "Wi-Fi and charging", included: true },
      { label: "Sleeping bag and down jacket for use", included: true },
      { label: "Helicopter return", included: false },
    ],
  },
];

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "Why trek with Himalaya Trekking Team?",
    answer:
      "Founded in 2006 by former mountain guide Prem K. Khatry, Himalaya Trekking Team combines 20+ years of local operations, Travelife Certified sustainability, Wilderness First Aid trained guides, a 97.4% trek success rate in 2025, and over 4,800 independent 5-star traveler reviews.",
    linkText: "Read 19 reasons to choose Himalaya Trekking Team",
    linkHref: "/why-ace/",
  },
  {
    question: "Can a first-timer trek in Nepal?",
    answer:
      "Yes. Many of our guests are first-time Himalayan trekkers. Routes like Ghorepani Poon Hill (9 days), Langtang Valley (10 days), and Mardi Himal (10 days) are ideal introductions, and even Everest Base Camp or Annapurna Base Camp are very achievable with steady preparation and our gradual acclimatization schedules.",
  },
  {
    question: "Can you recommend the best trek in Nepal based on my fitness and interests?",
    answer:
      "Absolutely. For classic high-mountain icons choose Everest Base Camp or Annapurna Base Camp; for diverse landscapes and high passes consider Annapurna Circuit or Manaslu Circuit; for shorter scenic hikes choose Poon Hill or Langtang Valley. Use our Find Trips tool or speak with our local travel experts for tailored advice.",
    linkText: "Use the Trip Finder",
    linkHref: "/find-trips/",
  },
  {
    question: "What is your booking process?",
    answer:
      "Choose your trip and preferred departure date (group or private), submit your booking or inquiry, and confirm your spot with an initial deposit backed by our Lifetime Deposit Protection. Our Kathmandu team then handles permits, flights, hotels, and pre-trek briefings.",
    linkText: "Book with Confidence",
    linkHref: "/book-with-confidence/",
  },
  {
    question: "How does Himalaya Trekking Team ensure safe travel?",
    answer:
      "Every lead guide holds Wilderness First Aid training and carries a pulse oximeter, comprehensive medical kit, and Katadyn water filter. Itineraries include built-in acclimatization days, and our 24/7 Kathmandu operations desk coordinates rapid helicopter rescue if required.",
  },
  {
    question: "Who are your guides, and how experienced are they?",
    answer:
      "Our guides are licensed, English-speaking Nepali mountain professionals who work directly with Himalaya Trekking Team. Many grew up in the Khumbu, Annapurna, Manaslu, and Langtang valleys and bring years of high-altitude guiding experience.",
  },
  {
    question: "Can I customize a private trek or tour itinerary with Himalaya Trekking Team?",
    answer:
      "Yes. Almost every itinerary in Nepal, Bhutan, and Tibet can be tailored as a private trip with your chosen start date, pace, lodge comfort tier, helicopter upgrades, or cultural extensions.",
  },
  {
    question: "How does Himalaya Trekking Team support sustainable trekking?",
    answer:
      "As a Travelife Certified operator, we follow GSTC sustainability criteria, provide Katadyn water filtration to eliminate single-use plastic bottles, follow strict ethical porter policies, and invest in rural education, health, and disaster relief through Sambhav Nepal.",
  },
  {
    question: "Is filtered drinking water available on the trek?",
    answer:
      "Yes. Our trekking guides carry Katadyn Pocket Water Filters on the trail so you have reliable, safe drinking water throughout the trek while reducing plastic bottle waste and saving USD 1 to 5 per bottle.",
  },
  {
    question: "Do you offer luxury trekking and tour packages?",
    answer:
      "Yes. We operate dedicated Luxury Treks and Luxury Tours featuring 5-star Kathmandu hotels, the finest available mountain lodges in Everest and Annapurna, optional helicopter returns, and private VIP departures.",
    linkText: "Explore Luxury Treks in Nepal",
    linkHref: "/luxury-treks-in-nepal/",
  },
  {
    question: "Do I need travel insurance to trek in Nepal?",
    answer:
      "Yes. Comprehensive travel insurance covering medical expenses, high-altitude trekking up to your route's maximum elevation (e.g., 5,555 m for EBC), and emergency helicopter evacuation is mandatory for all trekking and climbing trips.",
  },
  {
    question: "Where can I exchange money upon arrival in Nepal?",
    answer:
      "You can exchange major currencies at Tribhuvan International Airport upon arrival or at licensed money exchange counters throughout Thamel in Kathmandu, as well as ATMs in Kathmandu and Pokhara. Bring Nepalese Rupees in small notes for mountain trails.",
  },
  {
    question: "What is your booking and cancellation policy?",
    answer:
      "Our flexible Terms & Conditions include Lifetime Deposit Protection, allowing you to postpone or transfer your deposit toward another date or trip with advance notice. Full policy details are published transparently online.",
    linkText: "Read Terms & Conditions",
    linkHref: "/terms-and-conditions/",
  },
  {
    question: "What kind of physical training is necessary for trek preparation?",
    answer:
      "We recommend starting 8–12 weeks before departure with regular cardio (brisk walking, hiking with a 5–7 kg daypack, stair climbing, running, or cycling) plus core and leg strength exercises so you can comfortably walk 5–7 hours on consecutive days.",
  },
  {
    question: "Why do travelers rate Himalaya Trekking Team so highly on TripAdvisor?",
    answer:
      "Travelers consistently highlight our attentive local guides, transparent communication, meticulous safety protocols, honest pricing, and genuine warmth — earning us the Tripadvisor Travellers' Choice Best of the Best award in 2022, 2024, 2025, and 2026.",
  },
];

export const SAMBHAV_NEPAL_IMPACT = [
  "Supported 25,000+ students in Gorkha District community schools with winter clothing, school bags, and other supplies.",
  "Established and supported 10 health laboratories, benefiting 200,000+ people.",
  "Empowered 10,800+ women through cultural promotion and livelihood development projects.",
  "Provided 13 ambulances during COVID-19 and served as a frontline responder during the 2015 earthquake.",
  "Served as a frontline responder in the relief and recovery efforts following the Bhote Koshi Flash Flood (August 2026) and Budhi Gandaki Flash Flood (October 2026).",
  "Supported 37 students in pursuing PCL-level higher education, creating better opportunities for their future careers.",
];
