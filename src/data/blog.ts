export interface BlogCategory {
  slug: string;
  name: string;
  description: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  excerpt: string;
  sections: { id: string; heading: string; paragraphs: string[] }[];
  faqs: { question: string; answer: string }[];
  featured?: boolean;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: "ask-an-expert", name: "Ask an Expert", description: "Practical trekking answers from Himalaya Trekking Team's local guides and travel specialists." },
  { slug: "everest-base-camp-trek", name: "Everest Base Camp Trek Information Hub", description: "Distances, altitude tips, seasons, and packing insights for the Khumbu trail." },
  { slug: "general", name: "General", description: "Himalayan travel planning, visas, packing, and culture across Nepal, Bhutan, and Tibet." },
  { slug: "annapurna-base-camp-trek", name: "Annapurna Base Camp Trek", description: "Routes, weather, and teahouse tips for Annapurna Sanctuary." },
  { slug: "annapurna-circuit-trek", name: "Annapurna Circuit Trek", description: "Thorong La Pass preparation, side trips to Tilicho Lake, and trail updates." },
  { slug: "manaslu-circuit-trek", name: "Manaslu Circuit Trek", description: "Restricted-area permits, Larkya La Pass guidance, and seasonal conditions." },
  { slug: "kailash-mansarovar-yatra", name: "Kailash Mansarovar Yatra", description: "Sacred pilgrimage guidance for Mount Kailash and Lake Mansarovar in Tibet." },
  { slug: "nepal-general", name: "Nepal General", description: "Essential Nepal travel tips, money, SIM cards, food, and culture." },
  { slug: "life-time-experience", name: "Life time Experience", description: "Memorable stories from trekkers and mountaineers across the Himalayas." },
  { slug: "lifestyle", name: "Life Style", description: "Fitness, wellness, and mountain living insights for Himalayan travelers." },
  { slug: "flora-and-fauna", name: "Flora & Fauna", description: "Wildlife, alpine flowers, and national park conservation across Nepal." },
  { slug: "festival", name: "Festival", description: "Mani Rimdu, Tiji, Paro Tshechu, Dashain, and Himalayan cultural celebrations." },
  { slug: "community-support", name: "Community Support", description: "Grassroots education, health, and relief updates with Sambhav Nepal." },
  { slug: "charitable-cause", name: "Charitable Cause", description: "Philanthropy and responsible tourism impact stories." },
  { slug: "awards-and-achievements", name: "Awards and Achievements", description: "Tripadvisor Best of the Best, Travelife Certification, and company milestones." },
  { slug: "adventure-and-fun", name: "Adventure and Fun", description: "Rafting, paragliding, biking, and high-altitude thrills in the Himalayas." },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "solo-female-trekking-in-nepal",
    title: "What Does Trekking in Nepal Look Like for a Solo Female Trekker?",
    categorySlug: "ask-an-expert",
    categoryName: "Ask an Expert",
    date: "29 Dec 2026",
    readTime: "16 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/solo-female-trekker.jpg",
    featured: true,
    excerpt:
      "Honest insights on safety, joining small groups vs hiring a private guide, teahouse comfort, hygiene on the trail, and choosing the right route as a solo female traveler in Nepal.",
    sections: [
      {
        id: "why-nepal-welcomes-solo-women",
        heading: "Why Nepal Is One of Asia's Most Welcoming Destinations for Solo Women",
        paragraphs: [
          "Every spring and autumn, thousands of solo female travelers arrive in Kathmandu to walk the trails of Everest, Annapurna, Langtang, and Manaslu. Mountain hospitality in Nepal is deeply rooted in community warmth and respect, and well-established teahouse corridors make solo trekking both comfortable and deeply rewarding.",
          "With Himalaya Trekking Team, solo women can join guaranteed small-group departures with zero single-supplement penalties on shared rooms, or choose a private guided itinerary with a vetted English-speaking guide (female guides available on advance request).",
        ],
      },
      {
        id: "group-vs-private-guide",
        heading: "Joining a Group Departure vs Booking a Private Trek",
        paragraphs: [
          "Small group departures offer built-in camaraderie over dal bhat dinners, shared transport costs, and a balanced pace overseen by lead and assistant guides. Private treks provide complete schedule flexibility, private room priority where available, and customized rest days.",
        ],
      },
      {
        id: "safety-and-teahouse-comfort",
        heading: "Safety Protocols, Teahouses & Practical Trail Comfort",
        paragraphs: [
          "All our local guides complete Wilderness First Aid training and stay in regular contact with our 24/7 Kathmandu operations desk. Teahouse bedrooms feature lockable doors, warm blankets, and cozy communal dining stoves where trekkers gather every evening.",
          "Pack a reliable headlamp, biodegradable wipes, reusable filtered water bottles (our guides carry Katadyn filters), and thermal sleep layers for cold nights above 4,000 m.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I request a female trekking guide in Nepal?",
        answer:
          "Yes. Himalaya Trekking Team works with experienced licensed female trekking guides; please let us know early during booking so we can assign one to your private departure.",
      },
      {
        question: "Which Nepal trek is best for a first-time solo female trekker?",
        answer:
          "Everest Base Camp, Annapurna Base Camp, Mardi Himal, and Langtang Valley all have busy, well-supported teahouse trails and frequent guaranteed group departures.",
      },
    ],
  },
  {
    slug: "short-vs-long-treks-in-nepal",
    title: "Short vs Long Treks in Nepal: Which Should You Choose?",
    categorySlug: "ask-an-expert",
    categoryName: "Ask an Expert",
    date: "29 Dec 2026",
    readTime: "16 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/langtang-ridge.jpg",
    excerpt:
      "Compare 4–10 day treks like Poon Hill, Mardi Himal, and Langtang against 14–20 day classics like Everest Base Camp, Manaslu Circuit, and Three Passes.",
    sections: [
      {
        id: "comparing-time-and-altitude",
        heading: "Comparing Timeframe, Altitude, and Physical Demand",
        paragraphs: [
          "Short treks (4–10 days) typically stay below 4,500 m, minimize acclimatization risk, and fit easily alongside cultural sightseeing in Kathmandu and Pokhara. Long treks (12–25 days) venture deep into glacial valleys and across 5,000 m+ Himalayan passes.",
        ],
      },
      {
        id: "best-short-treks",
        heading: "Top Short Treks in Nepal",
        paragraphs: [
          "Ghorepani Poon Hill (9 days), Langtang Valley (10 days), Mardi Himal (10 days), and Everest Panorama (9 days) deliver dramatic 8,000 m mountain views without requiring three weeks off work.",
        ],
      },
      {
        id: "best-long-treks",
        heading: "Top Classic & Expedition-Length Treks",
        paragraphs: [
          "Everest Base Camp (14 days), Manaslu Circuit (15 days), Gokyo to EBC (17 days), and Everest Three Passes (20 days) offer deep immersion into high-altitude Sherpa and Tibetan-border mountain culture.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I see Mount Everest on a short trek?",
        answer:
          "Yes — Everest Panorama Trek (9 days) and Everest View Heli Trek (8 days) both offer spectacular views of Mount Everest, Lhotse, and Ama Dablam.",
      },
    ],
  },
  {
    slug: "trekking-permits-in-nepal",
    title: "Trekking Permits in Nepal 2027: Costs, Requirements and How to Get Them",
    categorySlug: "ask-an-expert",
    categoryName: "Ask an Expert",
    date: "28 Dec 2026",
    readTime: "9 min read",
    author: "Himalaya Trekking Team Operations Desk",
    image: "/images/nepal-stupa.jpg",
    excerpt:
      "A clear 2027 breakdown of Sagarmatha, ACAP, MCAP, Langtang National Park, and Restricted Area Permits for Manaslu, Upper Mustang, Dolpo, and Kanchenjunga.",
    sections: [
      {
        id: "standard-conservation-permits",
        heading: "National Park & Conservation Area Permits",
        paragraphs: [
          "Treks in Everest require the Khumbu Pasang Lhamu Rural Municipality Permit and Sagarmatha National Park Entry Permit. Annapurna routes require the Annapurna Conservation Area Project (ACAP) permit, while Langtang requires Langtang National Park entry.",
        ],
      },
      {
        id: "restricted-area-permits",
        heading: "Restricted Area Permits (RAP)",
        paragraphs: [
          "Manaslu, Tsum Valley, Nar Phu, Upper Mustang, Upper Dolpo, and Kanchenjunga require Special Restricted Area Permits issued exclusively through a licensed Nepali trekking agency like Himalaya Trekking Team, with a licensed guide and minimum two trekkers.",
        ],
      },
    ],
    faqs: [
      {
        question: "Does Himalaya Trekking Team include trekking permits in trip packages?",
        answer: "Yes, all mandatory conservation, national park, and municipality permits for your itinerary are arranged and included in our trekking packages.",
      },
    ],
  },
  {
    slug: "everest-base-camp-trek-distance",
    title: "Everest Base Camp Trek Distance Guide: How Far You Walk Each Day",
    categorySlug: "everest-base-camp-trek",
    categoryName: "Everest Base Camp Trek Information Hub",
    date: "27 Dec 2026",
    readTime: "14 min read",
    author: "Himalaya Trekking Team Mountain Guides",
    image: "/images/ebc-trek.jpg",
    excerpt:
      "Day-by-day distance in kilometers and miles, walking hours, and elevation gain along the 130 km round-trip Lukla to Everest Base Camp and Kala Patthar trail.",
    sections: [
      {
        id: "total-ebc-distance",
        heading: "Total Round-Trip Distance: ~130 km (80 Miles)",
        paragraphs: [
          "From Lukla to Everest Base Camp and back covers roughly 130 km (80 miles) spread across 11 walking days — averaging 10 to 15 km (6 to 9 miles) per day at a steady, conversational 'bistari, bistari' (slowly, slowly) pace.",
        ],
      },
      {
        id: "why-pace-matters-more-than-miles",
        heading: "Why Elevation Gain Matters More Than Mileage",
        paragraphs: [
          "At 4,500–5,555 m, oxygen availability drops to roughly half of sea level. Short 8 km days like Dingboche to Lobuche require 5–6 hours of steady effort — which is why Himalaya Trekking Team builds two full acclimatization days into every standard 14-day schedule.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which day is the longest walking day on EBC?",
        answer: "The return descent from Pheriche to Namche Bazaar (~19.5 km) and Namche to Lukla (~18.5 km) cover the greatest distance, though mostly downhill into thicker oxygen-rich air.",
      },
    ],
  },
  {
    slug: "where-is-mount-everest-located",
    title: "Where is Mount Everest Located?",
    categorySlug: "everest-base-camp-trek",
    categoryName: "Everest Base Camp Trek Information Hub",
    date: "22 Dec 2026",
    readTime: "7 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/hero-ama-dablam.jpg",
    excerpt: "Exact geographic location of Mount Everest (Sagarmatha / Chomolungma) on the Nepal–Tibet border, elevation, and how to reach both South and North Base Camps.",
    sections: [
      {
        id: "everest-geography",
        heading: "Mahalangur Himal on the Nepal–Tibet Border",
        paragraphs: [
          "Mount Everest (8,848.86 m / 29,031.7 ft) rises in the Mahalangur Himal sub-range along the international border between Nepal's Solukhumbu District (Sagarmatha National Park) and Tibet's Tingri County.",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "things-to-know-before-visiting-nepal",
    title: "25 Essential Things to Know Before Visiting Nepal",
    categorySlug: "nepal-general",
    categoryName: "Nepal General",
    date: "18 Dec 2026",
    readTime: "15 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/kathmandu-heritage.jpg",
    excerpt: "From Tribhuvan Airport visas and local SIM cards to teahouse etiquette, water filtration, and tipping customs in Nepal.",
    sections: [
      {
        id: "arrival-basics",
        heading: "Visas, Currency & Arrival Logistics",
        paragraphs: [
          "On-arrival tourist visas are smooth and fast at Kathmandu Airport. Bring crisp USD/EUR/GBP bills or withdraw NPR from Thamel ATMs, and pick up an Ncell or NTC SIM card before heading to the mountains.",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "hotel-everest-view",
    title: "Hotel Everest View: One of the World’s Highest Luxury Hotels",
    categorySlug: "everest-base-camp-trek",
    categoryName: "Everest Base Camp Trek Information Hub",
    date: "15 Dec 2026",
    readTime: "8 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/luxury-lodge.jpg",
    excerpt: "Perched at 3,880 m above Namche Bazaar, discover the history, views, and luxury trekking itineraries featuring Hotel Everest View.",
    sections: [
      {
        id: "about-hev",
        heading: "Panoramic Everest Views from Every Room",
        paragraphs: [
          "Opened in 1971 inside Sagarmatha National Park, Hotel Everest View sits at 3,880 m overlooking Mount Everest, Lhotse, and Ama Dablam — a highlight of both our Namche acclimatization hike and our Luxury Everest View Heli Trek.",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "solo-vs-group-trek-in-nepal",
    title: "Solo vs Group Trek in Nepal",
    categorySlug: "ask-an-expert",
    categoryName: "Ask an Expert",
    date: "10 Dec 2026",
    readTime: "10 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/abc-trek.jpg",
    excerpt: "Weigh cost, pacing, camaraderie, safety, and permit regulations when deciding between a solo private trek and a small-group Himalayan departure.",
    sections: [
      {
        id: "making-your-choice",
        heading: "Which Style Matches Your Travel Goals?",
        paragraphs: [
          "Group departures offer shared costs, guaranteed dates, and international friendships, while private treks give you full control over start dates, daily stops, and lodge upgrades.",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "how-to-choose-best-trekking-company-in-nepal",
    title: "How to Choose the Best Trekking Company in Nepal",
    categorySlug: "ask-an-expert",
    categoryName: "Ask an Expert",
    date: "04 Dec 2026",
    readTime: "11 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/ebc-trek.jpg",
    excerpt: "A checklist covering government licensing, Wilderness First Aid training, Travelife sustainability certification, ethical porter welfare, and independent reviews.",
    sections: [
      {
        id: "key-criteria",
        heading: "Five Non-Negotiable Credentials to Check",
        paragraphs: [
          "Verify official Nepal Tourism Board licensing, TAAN/NMA membership, independent sustainability audits like Travelife Certification, transparent porter weight/insurance policies, and verified reviews across Tripadvisor and Google.",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "how-to-choose-the-best-company-for-everest-base-camp-trek",
    title: "How to Choose the Best Company for Everest Base Camp Trek?",
    categorySlug: "everest-base-camp-trek",
    categoryName: "Everest Base Camp Trek Information Hub",
    date: "29 Nov 2026",
    readTime: "12 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/everest-heli.jpg",
    excerpt: "What separates top Khumbu operators from budget brokers — from Lukla flight management to oximeter health checks and Katadyn water filtration.",
    sections: [
      {
        id: "khumbu-operations",
        heading: "Local Operations Matter Most on the Everest Trail",
        paragraphs: [
          "Direct local Kathmandu operators manage Lukla weather delays, mountain lodge allocations, and medical contingencies rapidly without overseas middleman bottlenecks.",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "manaslu-circuit-trek-in-autumn",
    title: "Manaslu Circuit Trek in Autumn: Weather, Trails, and What to Expect",
    categorySlug: "manaslu-circuit-trek",
    categoryName: "Manaslu Circuit Trek",
    date: "21 Nov 2026",
    readTime: "10 min read",
    author: "Himalaya Trekking Team Mountain Guides",
    image: "/images/manaslu-trek.jpg",
    excerpt: "Why September through November delivers crisp skies, stable Larkya La Pass crossings, and vibrant harvest culture along the Manaslu trail.",
    sections: [
      {
        id: "autumn-conditions",
        heading: "Clear Skies and Crisp Mornings Around Mt. Manaslu",
        paragraphs: [
          "Post-monsoon visibility makes autumn the premier window for Manaslu Circuit, with daytime temperatures of 10–18°C in lower valleys and freezing mornings near Dharamsala and Larkya La (5,160 m).",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "best-trekking-seasons-in-nepal",
    title: "Best Trekking Seasons in Nepal",
    categorySlug: "general",
    categoryName: "General",
    date: "14 Nov 2026",
    readTime: "13 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/abc-trek.jpg",
    excerpt: "Month-by-month breakdown of Spring, Autumn, Winter, and Monsoon (rain-shadow) trekking across Nepal's mountain regions.",
    sections: [
      {
        id: "four-seasons",
        heading: "Spring, Autumn, Winter & Rain-Shadow Summer",
        paragraphs: [
          "March–May and September–November are Nepal's peak trekking seasons, while December–February suits clear lower-elevation trails and June–August opens dry trans-Himalayan kingdoms like Upper Mustang and Upper Dolpo.",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "safety-tips-for-the-manaslu-circuit-trek",
    title: "Safety Tips for the Manaslu Circuit Trek",
    categorySlug: "manaslu-circuit-trek",
    categoryName: "Manaslu Circuit Trek",
    date: "08 Nov 2026",
    readTime: "9 min read",
    author: "Himalaya Trekking Team Mountain Guides",
    image: "/images/manaslu-trek.jpg",
    excerpt: "Acclimatization in Samagaon and Samdo, crossing Larkya La safely before afternoon winds, and packing for remote alpine weather.",
    sections: [
      {
        id: "larkya-la-safety",
        heading: "Acclimatization & Early Pass Starts",
        paragraphs: [
          "Schedule a full acclimatization day in Samagaon (hike to Pungyen Gompa or Manaslu Base Camp) and start crossing Larkya La before dawn to reach Bimthang under calm skies.",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "can-a-first-timer-trek-manaslu-circuit",
    title: "Can a First-Timer Trek the Manaslu Circuit?",
    categorySlug: "manaslu-circuit-trek",
    categoryName: "Manaslu Circuit Trek",
    date: "02 Nov 2026",
    readTime: "8 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/manaslu-trek.jpg",
    excerpt: "Fitness benchmarks, trail terrain, and honest guidance for active beginners considering Manaslu as their first Himalayan circuit.",
    sections: [
      {
        id: "beginner-readiness",
        heading: "Achievable with Preparation and Proper Pacing",
        paragraphs: [
          "Fit first-time Himalayan trekkers regularly complete Manaslu Circuit with Himalaya Trekking Team thanks to gradual altitude gain, comfortable teahouse support, and porter assistance.",
        ],
      },
    ],
    faqs: [],
  },
  {
    slug: "is-manaslu-circuit-trek-worth-it",
    title: "Is Manaslu Circuit Trek Worth It?",
    categorySlug: "manaslu-circuit-trek",
    categoryName: "Manaslu Circuit Trek",
    date: "26 Oct 2026",
    readTime: "9 min read",
    author: "Himalaya Trekking Team Editorial Team",
    image: "/images/manaslu-trek.jpg",
    excerpt: "How Manaslu compares to Annapurna Circuit and Everest Base Camp in scenery, cultural authenticity, trail solitude, and value.",
    sections: [
      {
        id: "why-trekkers-love-manaslu",
        heading: "Solitude, Dramatic Gorges, and Authentic Tibetan Culture",
        paragraphs: [
          "With a fraction of the foot traffic of EBC and dramatic transitions from subtropical Budhi Gandaki gorges to high alpine monasteries, Manaslu is consistently ranked by returning trekkers as Nepal's favorite circuit.",
        ],
      },
    ],
    faqs: [],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

export function getBlogCategoryBySlug(slug: string): BlogCategory | undefined {
  return BLOG_CATEGORIES.find((c) => c.slug === slug);
}
