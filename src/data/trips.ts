export interface TripDeparture {
  id: string;
  monthKey: string; // e.g. "2027-01"
  monthLabel: string; // e.g. "January 2027"
  shortMonth: string; // e.g. "Jan 2027"
  startDate: string;
  endDate: string;
  status: "AVAILABLE" | "GUARANTEED" | "LIMITED" | "PLACEHOLDER";
  priceUsd: number | null;
}

export interface TripItineraryDay {
  day: number;
  title: string;
  route?: string;
  description: string;
  maxAltitude: string;
  maxAltitudeM?: number;
  overnight?: string;
  meals: string;
  distance?: string;
  duration?: string;
  flight?: string;
  drive?: string;
  photos?: string[];
  note?: {
    title: string;
    body: string;
  };
}

export interface TripGroupDiscount {
  pax: string;
  priceUsd: number;
}

export interface TripRecord {
  slug: string;
  title: string;
  days: number;
  destination: "Nepal" | "Bhutan" | "Tibet" | "Multi Country";
  destinationSlug: string;
  activities: string[];
  region?: string;
  regionSlug?: string;
  tripType: "Group & Private" | "Private";
  priceUsd: number | null; // null => "Price on request" (never invented)
  badge?: string;
  difficultyLevel: 1 | 2 | 3 | 4 | 5;
  difficultyLabel: "Easy" | "Moderate" | "Demanding" | "Strenuous" | "Challenging";
  maxAltitudeM: number;
  maxAltitudeFt: number;
  bestSeason: string;
  accommodation: string;
  mealsSummary: string;
  startEndPoint: string;
  walkingHours: string;
  image: string;
  gallery: string[];
  lead: string;
  overview: string[];
  highlights: string[];
  homeTabs?: string[];
  featuredDestination?: boolean;
  groupDiscounts?: TripGroupDiscount[];
  departures?: TripDeparture[];
  itinerary?: TripItineraryDay[];
  elevationPoints?: { day: number; label: string; meters: number }[];
  inclusions?: { heading: string; items: string[] }[];
  exclusions?: string[];
  packingCategories?: { category: string; items: { name: string; qty: string; note?: string }[] }[];
}

const EBC_ITINERARY: TripItineraryDay[] = [
  {
    day: 1,
    title: "Arrival in Kathmandu (1,400 m / 4,593 ft)",
    route: "Kathmandu",
    description:
      "Upon landing at Tribhuvan International Airport, an Himalaya Trekking Team representative welcomes you and transfers you to your 3-star hotel in Thamel. Attend a pre-trek orientation briefing with your lead guide and review gear requirements.",
    maxAltitude: "Kathmandu (1,400 m / 4,593 ft)",
    maxAltitudeM: 1400,
    drive: "30 mins airport transfer",
    overnight: "Hotel in Kathmandu",
    meals: "Welcome dinner included",
    photos: [
      "/images/kathmandu-heritage.jpg",
      "/images/nepal-stupa.jpg",
      "/images/luxury-lodge.jpg",
    ],
  },
  {
    day: 2,
    title: "Flight to Lukla (2,860 m) and trek to Phakding (2,610 m)",
    route: "Lukla – Phakding",
    description:
      "Take an exhilarating mountain flight to Tenzing-Hillary Airport in Lukla (or via Manthali/Ramechhap during peak months). Meet your porter crew and begin walking gently downhill past Sherpa villages, mani walls, and suspension bridges over the Dudh Koshi River to Phakding.",
    maxAltitude: "Lukla (2,860 m / 9,383 ft)",
    maxAltitudeM: 2860,
    flight: "35 mins from Kathmandu or 20 mins from Manthali",
    drive: "4–5 hrs (if flight operates from Manthali)",
    duration: "3–4 hrs",
    distance: "8 km / 5 mi",
    overnight: "Teahouse in Phakding",
    meals: "Breakfast, lunch and dinner included",
    note: {
      title: "Helicopter Option",
      body: "During peak trekking months (March–May and October–November), regular Lukla flights often reroute through Manthali (Ramechhap). You can upgrade to a direct Kathmandu–Lukla shared or private helicopter flight to skip the early morning highway drive.",
    },
    photos: [
      "/images/everest-heli.jpg",
      "/images/ebc-trek.jpg",
      "/images/hero-ama-dablam.jpg",
    ],
  },
  {
    day: 3,
    title: "Trek from Phakding to Namche Bazaar (3,440 m)",
    route: "Phakding – Namche Bazaar",
    description:
      "Follow the roaring Dudh Koshi river through fragrant pine forests, enter Sagarmatha National Park at Monjo, cross the iconic Hillary Suspension Bridge, and climb steadily up Namche Hill with your first glimpse of Mount Everest along the way.",
    maxAltitude: "Namche Bazaar (3,440 m / 11,286 ft)",
    maxAltitudeM: 3440,
    duration: "6–7 hrs",
    distance: "10.5 km / 6.5 mi",
    overnight: "Teahouse in Namche Bazaar",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/ebc-trek.jpg",
      "/images/solo-female-trekker.jpg",
      "/images/hero-ama-dablam.jpg",
    ],
  },
  {
    day: 4,
    title: "Acclimatization day in Namche Bazaar – Hike to Hotel Everest View (3,880 m)",
    route: "Namche Bazaar – Hotel Everest View (round trip)",
    description:
      "Essential acclimatization day following the 'climb high, sleep low' principle. Hike above Namche to the Syangboche ridge and Hotel Everest View for panoramic vistas of Everest, Lhotse, Nuptse, and Ama Dablam, plus optional visit to Khumjung village.",
    maxAltitude: "Hotel Everest View (3,880 m / 12,730 ft)",
    maxAltitudeM: 3880,
    duration: "4–5 hrs",
    distance: "5 km / 3.1 mi",
    overnight: "Teahouse in Namche Bazaar",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/hero-ama-dablam.jpg",
      "/images/luxury-lodge.jpg",
      "/images/ebc-trek.jpg",
    ],
  },
  {
    day: 5,
    title: "Trek from Namche Bazaar to Tengboche (3,860 m)",
    route: "Namche Bazaar – Tengboche",
    description:
      "Traverse a scenic balcony trail high above the Dudh Koshi before descending to Phunki Tenga for lunch. Climb steadily through rhododendron woods to Tengboche Monastery, the spiritual heart of the Khumbu beneath Ama Dablam.",
    maxAltitude: "Tengboche (3,860 m / 12,664 ft)",
    maxAltitudeM: 3860,
    duration: "5–6 hrs",
    distance: "9.5 km / 5.9 mi",
    overnight: "Teahouse in Tengboche",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/nepal-stupa.jpg",
      "/images/hero-ama-dablam.jpg",
      "/images/langtang-ridge.jpg",
    ],
  },
  {
    day: 6,
    title: "Trek from Tengboche to Dingboche (4,410 m)",
    route: "Tengboche – Dingboche",
    description:
      "Descend through birch and conifer forest to Debuche, cross the Imja Khola, pass Pangboche village, and emerge above the treeline into wind-swept alpine pastures framed by stone-walled barley fields in Dingboche.",
    maxAltitude: "Dingboche (4,410 m / 14,468 ft)",
    maxAltitudeM: 4410,
    duration: "5–6 hrs",
    distance: "11 km / 6.8 mi",
    overnight: "Teahouse in Dingboche",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/manaslu-trek.jpg",
      "/images/hero-ama-dablam.jpg",
      "/images/ebc-trek.jpg",
    ],
  },
  {
    day: 7,
    title: "Acclimatization day in Dingboche – Hike to Nagarjun Hill (5,100 m)",
    route: "Dingboche – Nagarjun Hill (round trip)",
    description:
      "Second structured acclimatization day. Climb the steep ridge of Nagarjun Hill above Dingboche for extraordinary views of Makalu, Island Peak, Ama Dablam, and the Imja Valley before descending to rest and hydrate.",
    maxAltitude: "Nagarjun Hill (5,100 m / 16,732 ft)",
    maxAltitudeM: 5100,
    duration: "4–5 hrs",
    distance: "4.5 km / 2.8 mi",
    overnight: "Teahouse in Dingboche",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/peak-climbing.jpg",
      "/images/hero-ama-dablam.jpg",
      "/images/langtang-ridge.jpg",
    ],
  },
  {
    day: 8,
    title: "Trek from Dingboche to Lobuche (4,910 m)",
    route: "Dingboche – Lobuche",
    description:
      "Walk across alpine tundra to Thukla (Dughla) for lunch, then ascend the steep terminal moraine of the Khumbu Glacier to Thukla Pass, pausing at the solemn mountaineers' memorials before continuing gently to Lobuche.",
    maxAltitude: "Lobuche (4,910 m / 16,108 ft)",
    maxAltitudeM: 4910,
    duration: "5–6 hrs",
    distance: "8.5 km / 5.3 mi",
    overnight: "Teahouse in Lobuche",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/ebc-trek.jpg",
      "/images/peak-climbing.jpg",
      "/images/manaslu-trek.jpg",
    ],
  },
  {
    day: 9,
    title: "Trek to Gorakshep (5,164 m) and Everest Base Camp (5,364 m)",
    route: "Lobuche – Everest Base Camp – Gorakshep",
    description:
      "Follow the rocky moraine ridge beside the Khumbu Glacier to Gorakshep for lunch. Continue along undulating glacial terrain to stand at the legendary Everest Base Camp beneath the towering Khumbu Icefall, then return to Gorakshep for the night.",
    maxAltitude: "Everest Base Camp (5,364 m / 17,598 ft)",
    maxAltitudeM: 5364,
    duration: "7–8 hrs",
    distance: "12 km / 7.5 mi",
    overnight: "Teahouse in Gorakshep",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/ebc-trek.jpg",
      "/images/peak-climbing.jpg",
      "/images/everest-heli.jpg",
    ],
  },
  {
    day: 10,
    title: "Sunrise hike to Kala Patthar (5,555 m) and trek down to Pheriche (4,240 m)",
    route: "Gorakshep – Kala Patthar – Pheriche",
    description:
      "Pre-dawn ascent to Kala Patthar (5,555 m), the highest point of the trek, for an unforgettable sunrise illuminating the entire summit pyramid of Mount Everest, Nuptse, Changtse, and Pumori. Descend to Gorakshep for breakfast and trek down to Pheriche.",
    maxAltitude: "Kala Patthar (5,555 m / 18,225 ft)",
    maxAltitudeM: 5555,
    duration: "7–8 hrs",
    distance: "15 km / 9.3 mi",
    overnight: "Teahouse in Pheriche",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/hero-ama-dablam.jpg",
      "/images/ebc-trek.jpg",
      "/images/peak-climbing.jpg",
    ],
  },
  {
    day: 11,
    title: "Trek from Pheriche to Namche Bazaar (3,440 m)",
    route: "Pheriche – Namche Bazaar",
    description:
      "Enjoy noticeably thicker air as you retrace the trail down through Pangboche, Tengboche, and Phunki Tenga back to vibrant Namche Bazaar for hot showers and celebratory bakery treats.",
    maxAltitude: "Pheriche (4,240 m / 13,910 ft)",
    maxAltitudeM: 4240,
    duration: "6–7 hrs",
    distance: "19.5 km / 12.1 mi",
    overnight: "Teahouse in Namche Bazaar",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/solo-female-trekker.jpg",
      "/images/langtang-ridge.jpg",
      "/images/ebc-trek.jpg",
    ],
  },
  {
    day: 12,
    title: "Trek from Namche Bazaar to Lukla (2,860 m)",
    route: "Namche Bazaar – Lukla",
    description:
      "Your final day on the Khumbu trail descends Namche Hill, recrosses the suspension bridges through Monjo and Phakding, and finishes with a final gentle climb into Lukla for a celebratory evening with your guide and porter crew.",
    maxAltitude: "Namche Bazaar (3,440 m / 11,286 ft)",
    maxAltitudeM: 3440,
    duration: "6–7 hrs",
    distance: "18.5 km / 11.5 mi",
    overnight: "Teahouse in Lukla",
    meals: "Breakfast, lunch and dinner included",
    photos: [
      "/images/ebc-trek.jpg",
      "/images/community-sambhav.jpg",
      "/images/everest-heli.jpg",
    ],
  },
  {
    day: 13,
    title: "Flight back to Kathmandu or Manthali/Ramechhap from Lukla and transfer to hotel",
    route: "Lukla – Kathmandu",
    description:
      "Morning mountain flight back from Lukla to Kathmandu (or Manthali with scenic drive to Kathmandu). Relax at your hotel, explore Thamel for souvenirs, and join Himalaya Trekking Team for a farewell Nepalese dinner.",
    maxAltitude: "Lukla (2,860 m / 9,383 ft)",
    flight: "35 mins to Kathmandu or 20 mins to Manthali",
    drive: "4–5 hrs (if landing at Manthali)",
    overnight: "Hotel in Kathmandu",
    meals: "Breakfast and farewell dinner included",
    note: {
      title: "Helicopter Option",
      body: "Prefer a direct return to Kathmandu without the Manthali highway transfer? Ask our Kathmandu operations desk to arrange a shared or charter helicopter flight straight from Lukla to Tribhuvan International Airport.",
    },
    photos: [
      "/images/everest-heli.jpg",
      "/images/kathmandu-heritage.jpg",
      "/images/nepal-stupa.jpg",
    ],
  },
  {
    day: 14,
    title: "Transfer to the International Airport for your final departure",
    route: "Kathmandu",
    description:
      "After breakfast, an Himalaya Trekking Team airport representative transfers you to Tribhuvan International Airport approximately 3 hours prior to your international flight.",
    maxAltitude: "Kathmandu (1,400 m / 4,593 ft)",
    drive: "30 mins airport transfer",
    meals: "Breakfast included",
  },
];

const EBC_DEPARTURES: TripDeparture[] = [
  { id: "ebc-2701-1", monthKey: "2027-01", monthLabel: "January 2027", shortMonth: "Jan 2027", startDate: "Jan 03, 2027", endDate: "Jan 16, 2027", status: "AVAILABLE", priceUsd: 1550 },
  { id: "ebc-2701-2", monthKey: "2027-01", monthLabel: "January 2027", shortMonth: "Jan 2027", startDate: "Jan 05, 2027", endDate: "Jan 18, 2027", status: "AVAILABLE", priceUsd: 1550 },
  { id: "ebc-2701-3", monthKey: "2027-01", monthLabel: "January 2027", shortMonth: "Jan 2027", startDate: "Jan 11, 2027", endDate: "Jan 24, 2027", status: "AVAILABLE", priceUsd: 1550 },
  { id: "ebc-2701-4", monthKey: "2027-01", monthLabel: "January 2027", shortMonth: "Jan 2027", startDate: "Jan 15, 2027", endDate: "Jan 28, 2027", status: "AVAILABLE", priceUsd: 1550 },
  { id: "ebc-2703-1", monthKey: "2027-03", monthLabel: "March 2027", shortMonth: "Mar 2027", startDate: "Spring 2027 — Exact date via inquiry", endDate: "14-day schedule", status: "PLACEHOLDER", priceUsd: 1550 },
  { id: "ebc-2704-1", monthKey: "2027-04", monthLabel: "April 2027", shortMonth: "Apr 2027", startDate: "Spring 2027 — Exact date via inquiry", endDate: "14-day schedule", status: "PLACEHOLDER", priceUsd: 1550 },
  { id: "ebc-2705-1", monthKey: "2027-05", monthLabel: "May 2027", shortMonth: "May 2027", startDate: "Spring 2027 — Exact date via inquiry", endDate: "14-day schedule", status: "PLACEHOLDER", priceUsd: 1550 },
  { id: "ebc-2709-1", monthKey: "2027-09", monthLabel: "September 2027", shortMonth: "Sep 2027", startDate: "Autumn 2027 — Exact date via inquiry", endDate: "14-day schedule", status: "PLACEHOLDER", priceUsd: 1550 },
  { id: "ebc-2710-1", monthKey: "2027-10", monthLabel: "October 2027", shortMonth: "Oct 2027", startDate: "Autumn 2027 — Exact date via inquiry", endDate: "14-day schedule", status: "PLACEHOLDER", priceUsd: 1550 },
  { id: "ebc-2711-1", monthKey: "2027-11", monthLabel: "November 2027", shortMonth: "Nov 2027", startDate: "Autumn 2027 — Exact date via inquiry", endDate: "14-day schedule", status: "PLACEHOLDER", priceUsd: 1550 },
];

export const EBC_PACKING_LIST = [
  {
    category: "General (Essential Gear)",
    items: [
      {
        name: "80L Duffel Bag (for porter)",
        qty: "1 pc",
        note: "Complimentary 80-liter Himalaya Trekking Team duffel bag provided at your Kathmandu briefing (yours to keep).",
      },
      {
        name: "30–35L Daypack with rain cover",
        qty: "1 pc",
        note: "Comfortable waist-belt pack for carrying daily water, extra layers, camera, and valuables.",
      },
      {
        name: "Four-season Sleeping Bag (-15°C to -20°C)",
        qty: "1 pc",
        note: "Essential for chilly high-altitude teahouses above 4,000 m. Available for rent in Kathmandu at USD 35.",
      },
      {
        name: "Adjustable trekking poles",
        qty: "1 pair",
        note: "Lightweight collapsible poles reduce knee strain on steep ascents and descents.",
      },
      {
        name: "Dry bags / Ziploc pouches",
        qty: "1 set",
        note: "Keep electronics, spare clothes, and documents dry inside your duffel and daypack.",
      },
    ],
  },
  {
    category: "Head",
    items: [
      {
        name: "Warm fleece or wool beanie",
        qty: "1 pc",
        note: "Covers your ears during crisp early-morning starts and at high camps.",
      },
      {
        name: "Sun hat / wide-brimmed cap",
        qty: "1 pc",
        note: "Protects face and neck from intense high-altitude UV exposure on exposed ridges.",
      },
      {
        name: "UV-protection glacier sunglasses",
        qty: "1 pc",
        note: "Category 3 or 4 polarized lenses to prevent snow glare and wind irritation.",
      },
      {
        name: "Neck gaiter / Buff",
        qty: "2 pcs",
        note: "Versatile shield against trail dust, cold valley winds, and sunburn.",
      },
      {
        name: "Headlamp with spare batteries",
        qty: "1 pc",
        note: "Mandatory for the pre-dawn Kala Patthar sunrise climb and power outages in teahouses.",
      },
    ],
  },
  {
    category: "Upper Body",
    items: [
      {
        name: "Moisture-wicking thermal base layers",
        qty: "2–3 pcs",
        note: "Merino wool or synthetic long-sleeve tops that dry fast and resist odor.",
      },
      {
        name: "Insulated fleece mid-layer jacket",
        qty: "1 pc",
        note: "Breathable warmth for brisk mornings and evenings in teahouse dining rooms.",
      },
      {
        name: "Warm expedition down jacket",
        qty: "1 pc",
        note: "Hooded 700+ fill down jacket for high camps and Kala Patthar. Available for rent in Kathmandu at USD 35.",
      },
      {
        name: "Waterproof & windproof Gore-Tex hardshell",
        qty: "1 pc",
        note: "Breathable outer shell with pit zips to block icy Khumbu winds and sudden snow squalls.",
      },
    ],
  },
  {
    category: "Lower Body",
    items: [
      {
        name: "Thermal base leggings",
        qty: "2 pcs",
        note: "Merino or synthetic leggings for layering under trekking pants and sleeping warm.",
      },
      {
        name: "Quick-dry trekking trousers",
        qty: "2 pcs",
        note: "Lightweight, articulated hiking pants for lower and mid-elevation trail days.",
      },
      {
        name: "Fleece-lined trekking pants",
        qty: "1 pc",
        note: "Extra wind protection and warmth for Lobuche, Gorakshep, and Kala Patthar.",
      },
      {
        name: "Waterproof shell over-trousers",
        qty: "1 pc",
        note: "Side-zip waterproof pants that pull on easily over boots in rain or snow.",
      },
    ],
  },
  {
    category: "Hand",
    items: [
      {
        name: "Lightweight merino/fleece liner gloves",
        qty: "1 pair",
        note: "Great for brisk morning walks and operating your phone or camera without bare hands.",
      },
      {
        name: "Insulated waterproof mountaineering gloves",
        qty: "1 pair",
        note: "Windproof outer gloves or mittens for sub-zero temperatures above 4,500 m.",
      },
    ],
  },
  {
    category: "Footwear",
    items: [
      {
        name: "Broken-in waterproof ankle-support hiking boots",
        qty: "1 pair",
        note: "Sturdy vibram-soled boots worn in well before your trip to prevent blisters.",
      },
      {
        name: "Merino wool trekking socks",
        qty: "4–5 pairs",
        note: "Cushioned mid-weight hiking socks that wick sweat and keep feet dry.",
      },
      {
        name: "Thermal summit socks",
        qty: "1 pair",
        note: "Heavyweight wool socks reserved for Kala Patthar sunrise and cold nights.",
      },
      {
        name: "Camp shoes / lightweight sandals",
        qty: "1 pair",
        note: "Comfortable slip-on shoes or trainers for relaxing in teahouses after trekking.",
      },
      {
        name: "Microspikes",
        qty: "1 pair",
        note: "Recommended for icy or packed-snow sections between November and March.",
      },
    ],
  },
  {
    category: "Undergarments and Sleeping Clothes",
    items: [
      {
        name: "Breathable quick-dry underwear",
        qty: "5–6 pairs",
        note: "Moisture-wicking synthetic or merino pairs (avoid cotton on the trail).",
      },
      {
        name: "Sports bras",
        qty: "2–3 pcs",
        note: "Comfortable, chafe-free breathable support for multi-day hiking.",
      },
      {
        name: "Dedicated warm sleepwear set",
        qty: "1 set",
        note: "Clean thermal top and bottom kept dry strictly for sleeping in teahouses.",
      },
    ],
  },
  {
    category: "Personal First Aid and Toiletries",
    items: [
      {
        name: "Personal prescription medications",
        qty: "As needed",
        note: "Pack in original labeled containers inside your daypack (including altitude meds if prescribed).",
      },
      {
        name: "Blister plasters & leukotape",
        qty: "1 kit",
        note: "Apply early at the first hint of a hot spot on heels or toes.",
      },
      {
        name: "SPF 50+ sunscreen & SPF lip balm",
        qty: "1 set",
        note: "High-altitude UV radiation is intense even on overcast days.",
      },
      {
        name: "Oral rehydration salts (electrolytes)",
        qty: "10 sachets",
        note: "Helps maintain hydration and energy at elevation.",
      },
      {
        name: "Biodegradable soap, wet wipes & hand sanitizer",
        qty: "1 set",
        note: "Quick-dry travel towel and toiletries for mountain teahouse stops.",
      },
    ],
  },
  {
    category: "Other Essentials",
    items: [
      {
        name: "Reusable 1L water bottles (Nalgene/insulated)",
        qty: "2 pcs",
        note: "Refilled daily via our Katadyn filtration system; double as a hot-water bottle at night.",
      },
      {
        name: "Power bank (10,000–20,000 mAh)",
        qty: "1 pc",
        note: "Cold batteries drain quickly above 4,000 m; keep your power bank inside your sleeping bag.",
      },
      {
        name: "Passport, visa, insurance copy & passport photos",
        qty: "1 set",
        note: "Keep hard copies and offline digital backups for trekking permits and domestic flights.",
      },
      {
        name: "Nepali Rupees cash (small denominations)",
        qty: "1 set",
        note: "For Wi-Fi, device charging, hot showers, snacks, and crew tips along the trail.",
      },
    ],
  },
  {
    category: "Optional Items",
    items: [
      {
        name: "Camera & extra cold-weather batteries",
        qty: "1 set",
        note: "Carry spare batteries in an inner pocket close to body heat.",
      },
      {
        name: "Favorite trail snacks & energy bars",
        qty: "As needed",
        note: "Nuts, dried fruit, and chocolate bars for quick energy between teahouses.",
      },
      {
        name: "Kindle, journal, or playing cards",
        qty: "Optional",
        note: "Great for relaxed afternoons and evenings in mountain teahouse dining halls.",
      },
    ],
  },
];

export const EBC_INCLUSIONS = [
  {
    heading: "Accommodation",
    items: [
      "2 nights in a 3-star hotel in Kathmandu with breakfast (twin-sharing)",
      "11 nights in carefully vetted mountain teahouses (attached bathroom up to Namche Bazaar where available)",
    ],
  },
  {
    heading: "Meals & Drinking Water",
    items: [
      "Full board meals during the trek (12 breakfasts, 11 lunches, 11 dinners on a set menu basis)",
      "Hot drinks (tea/coffee) 3 times per day during the trek",
      "Safe drinking water filtered with Katadyn Pocket Water Filter throughout the trek",
      "Welcome and farewell Nepalese dinner in Kathmandu",
    ],
  },
  {
    heading: "Transportation & Domestic Flight",
    items: [
      "All airport pickups and drop-offs in private vehicle",
      "Round-trip domestic flights Kathmandu/Manthali – Lukla – Kathmandu/Manthali with airport taxes",
    ],
  },
  {
    heading: "Guide and Staff",
    items: [
      "Experienced, English-speaking, Wilderness First Aid trained local Himalaya Trekking Team trekking guide",
      "Assistant guide for groups of 6 or more trekkers",
      "Dedicated porters (1 porter per 2 trekkers, max 9 kg per trekker) with full salary, meals, lodging, equipment, and insurance",
    ],
  },
  {
    heading: "Permits & Entrance Fees",
    items: [
      "Khumbu Pasang Lhamu Rural Municipality Entrance Permit",
      "Sagarmatha National Park Entry Permit",
    ],
  },
  {
    heading: "Benefits and Takeaways",
    items: [
      "Complimentary Himalaya Trekking Team 80L duffel bag, trekking map, and trip completion certificate",
      "Oximeter monitoring and comprehensive group first-aid medical kit carried by lead guide",
    ],
  },
  {
    heading: "Administrative & Taxes",
    items: [
      "All applicable Nepali government taxes, VAT, and official agency service charges",
    ],
  },
];

export const EBC_EXCLUSIONS = [
  "International airfare and Nepal entry visa fee",
  "Mandatory travel & high-altitude emergency evacuation insurance",
  "Lunch and dinner in Kathmandu (except welcome/farewell dinners)",
  "Hot showers above Namche, Wi-Fi, battery charging, and personal snacks/alcoholic beverages",
  "Personal trekking gear (sleeping bag & down jacket rental available in Kathmandu)",
  "Tips for guides, porters, and drivers",
];

// Compact trip seed entries covering ALL 108 unique trips discovered in /site-map/ & mega-menus.
// Prices are ONLY included where explicitly verified on the live Himalaya Trekking Team reference website;
// unverified trips use null ("Price on request") in strict compliance with Phase 7.
type TripSeed = {
  slug: string;
  title: string;
  days: number;
  dest: "Nepal" | "Bhutan" | "Tibet" | "Multi Country";
  activities: string[];
  region?: string;
  regionSlug?: string;
  tripType?: "Group & Private" | "Private";
  priceUsd?: number | null;
  badge?: string;
  diff?: 1 | 2 | 3 | 4 | 5;
  altM?: number;
  image?: string;
  homeTabs?: string[];
  featured?: boolean;
};

const TRIP_SEEDS: TripSeed[] = [
  // --- EVEREST REGION / NEPAL TREKS ---
  { slug: "everest-base-camp-trek", title: "Everest Base Camp Trek", days: 14, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 1500, badge: "Travellers’ Choice", diff: 4, altM: 5555, image: "/images/ebc-trek.jpg", homeTabs: ["best-sellers"], featured: true },
  { slug: "annapurna-base-camp-trek", title: "Annapurna Base Camp Trek", days: 12, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: 980, diff: 3, altM: 4130, image: "/images/abc-trek.jpg", homeTabs: ["best-sellers"], featured: true },
  { slug: "manaslu-circuit-trek", title: "Manaslu Circuit Trek", days: 15, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Manaslu Region", regionSlug: "manaslu-region", tripType: "Group & Private", priceUsd: 1500, diff: 4, altM: 5160, image: "/images/manaslu-trek.jpg", homeTabs: ["best-sellers"], featured: true },
  { slug: "annapurna-circuit-trek", title: "Annapurna Circuit Trek", days: 13, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: 1250, diff: 4, altM: 5416, image: "/images/abc-trek.jpg", homeTabs: ["best-sellers"], featured: true },
  { slug: "gokyo-to-everest-base-camp-trek", title: "Gokyo to Everest Base Camp Trek", days: 17, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 1750, diff: 4, altM: 5555, image: "/images/ebc-trek.jpg", homeTabs: ["best-sellers"], featured: true },
  { slug: "ebc-trek-with-helicopter-return", title: "Everest Base Camp Trek with Helicopter Return", days: 12, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 2300, diff: 4, altM: 5555, image: "/images/everest-heli.jpg", homeTabs: ["best-sellers"], featured: true },
  { slug: "gokyo-and-renjo-la-pass-trek", title: "Gokyo and Renjo La Pass Trek", days: 14, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 1550, diff: 4, altM: 5360, image: "/images/ebc-trek.jpg", homeTabs: ["best-sellers"] },

  // Luxury & VIP
  { slug: "everest-base-camp-luxury-trek", title: "Everest Base Camp Luxury Trek", days: 14, dest: "Nepal", activities: ["luxury-treks-in-nepal", "trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 3150, diff: 4, altM: 5555, image: "/images/luxury-lodge.jpg", homeTabs: ["luxury"] },
  { slug: "luxury-everest-base-camp-trek-with-helicopter-return", title: "Luxury Everest Base Camp Trek with Helicopter Return", days: 11, dest: "Nepal", activities: ["luxury-treks-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 4350, diff: 3, altM: 5555, image: "/images/everest-heli.jpg", homeTabs: ["luxury"] },
  { slug: "vvip-everest-base-camp-trek", title: "VIP Everest Base Camp Trek", days: 10, dest: "Nepal", activities: ["luxury-treks-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Private", priceUsd: 10500, diff: 3, altM: 5555, image: "/images/luxury-lodge.jpg", homeTabs: ["luxury"] },
  { slug: "annapurna-in-luxury", title: "Annapurna in Luxury", days: 9, dest: "Nepal", activities: ["luxury-treks-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Private", priceUsd: 2350, diff: 2, altM: 2100, image: "/images/luxury-lodge.jpg", homeTabs: ["luxury"] },
  { slug: "luxury-everest-view-heli-trek", title: "Luxury Everest View Heli Trek", days: 7, dest: "Nepal", activities: ["luxury-treks-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 7000, diff: 2, altM: 3880, image: "/images/everest-heli.jpg", homeTabs: ["luxury"] },
  { slug: "everest-view-luxury-trek", title: "Everest View Luxury Trek", days: 11, dest: "Nepal", activities: ["luxury-treks-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 3, altM: 3880, image: "/images/luxury-lodge.jpg" },
  { slug: "mt-everest-base-camp-to-gokyo-trek", title: "Mt Everest Base Camp to Gokyo Trek", days: 19, dest: "Nepal", activities: ["luxury-treks-in-nepal", "trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5555, image: "/images/luxury-lodge.jpg" },
  { slug: "everest-base-camp-deluxe-trek", title: "Everest Base Camp Deluxe Trek", days: 14, dest: "Nepal", activities: ["luxury-treks-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5555, image: "/images/luxury-lodge.jpg" },

  // Peak Climbing
  { slug: "everest-base-camp-with-island-peak", title: "Everest Base Camp with Island Peak", days: 19, dest: "Nepal", activities: ["trekking-in-nepal", "climbing-and-expedition-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 2550, diff: 5, altM: 6189, image: "/images/peak-climbing.jpg", homeTabs: ["climbing"] },
  { slug: "everest-base-camp-and-lobuche-east", title: "Everest Base Camp and Lobuche East", days: 18, dest: "Nepal", activities: ["climbing-and-expedition-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 2500, diff: 5, altM: 6119, image: "/images/peak-climbing.jpg", homeTabs: ["climbing"] },
  { slug: "mera-peak-climbing", title: "Mera Peak Climbing", days: 19, dest: "Nepal", activities: ["climbing-and-expedition-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 2700, diff: 5, altM: 6476, image: "/images/peak-climbing.jpg", homeTabs: ["climbing"] },
  { slug: "island-peak-climbing", title: "Island Peak Climbing", days: 15, dest: "Nepal", activities: ["climbing-and-expedition-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 2600, diff: 5, altM: 6189, image: "/images/peak-climbing.jpg", homeTabs: ["climbing"] },
  { slug: "yala-peak-climbing", title: "Yala Peak Climbing", days: 13, dest: "Nepal", activities: ["climbing-and-expedition-in-nepal"], region: "Langtang Region", regionSlug: "langtang-region", tripType: "Private", priceUsd: null, diff: 4, altM: 5520, image: "/images/peak-climbing.jpg", homeTabs: ["climbing"] },
  { slug: "annapurna-base-camp-and-tent-peak", title: "Tent Peak Climbing with Annapurna Base Camp", days: 18, dest: "Nepal", activities: ["climbing-and-expedition-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Private", priceUsd: 2200, diff: 5, altM: 5663, image: "/images/peak-climbing.jpg", homeTabs: ["climbing"] },
  { slug: "pisang-peak-thorung-la-pass", title: "Pisang Peak and Thorong La Pass", days: 21, dest: "Nepal", activities: ["climbing-and-expedition-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Private", priceUsd: 3460, diff: 5, altM: 6091, image: "/images/peak-climbing.jpg", homeTabs: ["climbing"] },
  { slug: "ama-dablam-expedition", title: "Ama Dablam Expedition", days: 29, dest: "Nepal", activities: ["climbing-and-expedition-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Private", priceUsd: null, diff: 5, altM: 6812, image: "/images/peak-climbing.jpg" },

  // Short Treks
  { slug: "ghorepani-poon-hill-trek", title: "Ghorepani Poon Hill Trek", days: 9, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: 780, diff: 2, altM: 3210, image: "/images/abc-trek.jpg", homeTabs: ["short-treks"] },
  { slug: "langtang-valley-trek", title: "Langtang Valley Trek", days: 10, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Langtang Region", regionSlug: "langtang-region", tripType: "Group & Private", priceUsd: 880, diff: 3, altM: 4984, image: "/images/langtang-ridge.jpg", homeTabs: ["short-treks"] },
  { slug: "mardi-himal-trek", title: "Mardi Himal Trek", days: 10, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: 900, diff: 3, altM: 4500, image: "/images/abc-trek.jpg", homeTabs: ["short-treks"] },
  { slug: "everest-panorama-trek", title: "Everest Panorama Trek", days: 9, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 1300, diff: 2, altM: 3860, image: "/images/ebc-trek.jpg", homeTabs: ["short-treks"] },
  { slug: "everest-view-heli-trek", title: "Everest View Heli Trek", days: 8, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: 2550, diff: 2, altM: 3880, image: "/images/everest-heli.jpg", homeTabs: ["short-treks"] },

  // Remaining Nepal Treks
  { slug: "gokyo-lake-trek", title: "Gokyo Lake Trek", days: 13, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5357, image: "/images/ebc-trek.jpg" },
  { slug: "gokyo-to-everest-base-camp-trek-with-heli-return", title: "Gokyo to Everest Base Camp Trek with Heli Return", days: 15, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5555, image: "/images/everest-heli.jpg" },
  { slug: "everest-base-camp-trek-without-lukla-flight", title: "Everest Base Camp Trek without Lukla Flight", days: 17, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5555, image: "/images/everest-heli.jpg" },
  { slug: "everest-three-passes-trek", title: "Everest Three Passes Trek", days: 20, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 5, altM: 5555, image: "/images/peak-climbing.jpg" },
  { slug: "everest-high-passes-and-island-peak", title: "Everest High Passes and Island Peak", days: 23, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 5, altM: 6189, image: "/images/peak-climbing.jpg" },
  { slug: "classical-everest-base-camp-trek", title: "Classical Everest Base Camp Trek", days: 21, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5555, image: "/images/ebc-trek.jpg" },
  { slug: "everest-base-camp-heli-trek", title: "Everest Base Camp Heli Trek", days: 11, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 3, altM: 5555, image: "/images/everest-heli.jpg" },
  { slug: "everest-base-camp-trek-with-helicopter-return-to-kathmandu", title: "Everest Base Camp Trek with Helicopter Return to Kathmandu", days: 12, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5555, image: "/images/everest-heli.jpg" },
  { slug: "everest-base-camp-trek-with-mani-rimdu-festival", title: "Everest Base Camp Trek with Mani Rimdu Festival 2027", days: 16, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5555, image: "/images/ebc-trek.jpg" },
  { slug: "langtang-helambu-trek", title: "Langtang Helambu Trek", days: 17, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Langtang Region", regionSlug: "langtang-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 4610, image: "/images/langtang-ridge.jpg" },
  { slug: "langtang-valley-ganja-la-pass-trek", title: "Langtang Valley Ganja La Pass Trek", days: 14, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Langtang Region", regionSlug: "langtang-region", tripType: "Private", priceUsd: null, diff: 5, altM: 5130, image: "/images/langtang-ridge.jpg" },
  { slug: "khopra-danda-trek", title: "Khopra Danda Trek", days: 11, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: null, diff: 3, altM: 4660, image: "/images/abc-trek.jpg" },
  { slug: "short-annapurna-base-camp-trek", title: "Short Annapurna Base Camp Trek", days: 10, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: null, diff: 3, altM: 4130, image: "/images/abc-trek.jpg" },
  { slug: "annapurna-base-camp-trek-with-helicopter-return", title: "Annapurna Base Camp Trek with Helicopter Return", days: 11, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: null, diff: 3, altM: 4130, image: "/images/everest-heli.jpg" },
  { slug: "annapurna-circuit-with-tilicho-lake-trek", title: "Annapurna Circuit with Tilicho Lake Trek", days: 17, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5416, image: "/images/abc-trek.jpg" },
  { slug: "nar-phu-valley-trek-with-annapurna-circuit", title: "Nar Phu Valley Trek with Annapurna Circuit", days: 17, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5416, image: "/images/abc-trek.jpg" },
  { slug: "himalayan-highlights", title: "Himalayan Highlights", days: 13, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Group & Private", priceUsd: null, diff: 2, altM: 3210, image: "/images/abc-trek.jpg" },
  { slug: "tsum-valley-trek", title: "Tsum Valley Trek", days: 16, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Manaslu Region", regionSlug: "manaslu-region", tripType: "Group & Private", priceUsd: null, diff: 3, altM: 3700, image: "/images/manaslu-trek.jpg" },
  { slug: "manaslu-tsum-valley-trek", title: "Manaslu Tsum Valley Trek", days: 21, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Manaslu Region", regionSlug: "manaslu-region", tripType: "Group & Private", priceUsd: null, diff: 4, altM: 5160, image: "/images/manaslu-trek.jpg" },
  { slug: "upper-mustang-trek", title: "Upper Mustang Trek (Drive & Trek)", days: 15, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Mustang Region", regionSlug: "mustang-region", tripType: "Group & Private", priceUsd: null, diff: 3, altM: 3840, image: "/images/manaslu-trek.jpg" },
  { slug: "dhaulagiri-circuit-trek", title: "Dhaulagiri Circuit Trek", days: 20, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Dhaulagiri Region", regionSlug: "dhaulagiri-region", tripType: "Private", priceUsd: null, diff: 5, altM: 5360, image: "/images/peak-climbing.jpg" },
  { slug: "upper-dolpo-trek", title: "Upper Dolpo Trek", days: 25, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Dolpo Region", regionSlug: "dolpo-region", tripType: "Private", priceUsd: null, diff: 5, altM: 5350, image: "/images/manaslu-trek.jpg" },
  { slug: "kanchenjunga-base-camp-trek", title: "Kanchenjunga Base Camp Trek", days: 22, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Kanchenjunga Region", regionSlug: "kanchenjunga-region", tripType: "Group & Private", priceUsd: null, diff: 5, altM: 5143, image: "/images/peak-climbing.jpg" },
  { slug: "shivapuri-chisapani-trek", title: "Shivapuri-Chisapani Trek", days: 4, dest: "Nepal", activities: ["trekking-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Group & Private", priceUsd: null, diff: 2, altM: 2563, image: "/images/langtang-ridge.jpg" },

  // Nepal Cultural Tours
  { slug: "kathmandu-heritage-tour", title: "Kathmandu Heritage Tour", days: 2, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Private", priceUsd: null, diff: 1, altM: 1400, image: "/images/kathmandu-heritage.jpg" },
  { slug: "glimpses-of-kathmandu-nagarkot", title: "Glimpses of Kathmandu & Nagarkot", days: 5, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Private", priceUsd: null, diff: 1, altM: 2175, image: "/images/kathmandu-heritage.jpg" },
  { slug: "kathmandu-and-pokhara-unveiled", title: "Kathmandu and Pokhara Unveiled", days: 5, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], tripType: "Private", priceUsd: null, diff: 1, altM: 1600, image: "/images/kathmandu-heritage.jpg" },
  { slug: "discover-kathmandu", title: "Discover Kathmandu", days: 5, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Private", priceUsd: null, diff: 1, altM: 2175, image: "/images/kathmandu-heritage.jpg" },
  { slug: "glimpse-of-nepal", title: "Glimpse of Nepal", days: 8, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 1, altM: 1600, image: "/images/kathmandu-heritage.jpg" },
  { slug: "nepal-heritage-tour", title: "Nepal Heritage Tour", days: 10, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 1, altM: 1600, image: "/images/kathmandu-heritage.jpg" },
  { slug: "nepal-adventure-tour", title: "Nepal Adventure Tour", days: 11, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 2, altM: 2175, image: "/images/ebc-trek.jpg" },
  { slug: "nepal-multi-sports-adventure", title: "Nepal Multi Sports Adventure", days: 11, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 2, altM: 1600, image: "/images/ebc-trek.jpg" },
  { slug: "nepal-vista", title: "Nepal Vista", days: 10, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], tripType: "Private", priceUsd: null, diff: 1, altM: 2175, image: "/images/kathmandu-heritage.jpg" },
  { slug: "nepal-highlights", title: "Nepal Highlights", days: 14, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 2, altM: 2175, image: "/images/ebc-trek.jpg" },
  { slug: "experience-nepal", title: "Experience Nepal", days: 15, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 2, altM: 3210, image: "/images/kathmandu-heritage.jpg" },
  { slug: "upper-mustang-tiji-festival-tour", title: "Upper Mustang Tiji Festival Tour 2027", days: 14, dest: "Nepal", activities: ["cultural-tour-sightseeing-in-nepal"], region: "Mustang Region", regionSlug: "mustang-region", tripType: "Group & Private", priceUsd: null, diff: 3, altM: 3840, image: "/images/manaslu-trek.jpg" },

  // Nepal Mountain Biking
  { slug: "one-day-biking-trip-kathmandu", title: "One Day Biking Trip – Kathmandu", days: 1, dest: "Nepal", activities: ["mountain-biking-in-nepal", "day-trips-in-nepal", "extend-your-trip-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Private", priceUsd: null, diff: 2, altM: 2100, image: "/images/mountain-biking.jpg" },
  { slug: "annapurna-circuit-biking", title: "Annapurna Circuit Biking", days: 14, dest: "Nepal", activities: ["mountain-biking-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Private", priceUsd: null, diff: 5, altM: 5416, image: "/images/mountain-biking.jpg" },
  { slug: "upper-mustang-biking", title: "Upper Mustang Biking", days: 16, dest: "Nepal", activities: ["mountain-biking-in-nepal"], region: "Mustang Region", regionSlug: "mustang-region", tripType: "Private", priceUsd: null, diff: 4, altM: 4230, image: "/images/mountain-biking.jpg" },
  { slug: "kathmandu-valley-rim-biking", title: "Kathmandu Valley Rim Biking", days: 8, dest: "Nepal", activities: ["mountain-biking-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Private", priceUsd: null, diff: 3, altM: 2500, image: "/images/mountain-biking.jpg" },

  // Nepal Luxury Tours
  { slug: "kathmandu-luxury-tour", title: "Kathmandu Luxury Tour", days: 3, dest: "Nepal", activities: ["luxury-tours-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Private", priceUsd: null, diff: 1, altM: 1400, image: "/images/luxury-lodge.jpg" },
  { slug: "kathmandu-and-pokhara-luxury-tour", title: "Kathmandu and Pokhara Luxury Tour", days: 5, dest: "Nepal", activities: ["luxury-tours-in-nepal"], tripType: "Private", priceUsd: null, diff: 1, altM: 1600, image: "/images/luxury-lodge.jpg" },
  { slug: "nepal-multi-sport-luxury-adventure", title: "Nepal Multi Sport Luxury Adventure", days: 11, dest: "Nepal", activities: ["luxury-tours-in-nepal"], tripType: "Private", priceUsd: null, diff: 2, altM: 2175, image: "/images/luxury-lodge.jpg" },
  { slug: "best-of-nepal", title: "Best of Nepal", days: 14, dest: "Nepal", activities: ["luxury-tours-in-nepal"], tripType: "Private", priceUsd: null, diff: 1, altM: 2175, image: "/images/luxury-lodge.jpg" },

  // Nepal Day Trips & Extensions
  { slug: "day-tour-to-unesco-heritage-sites", title: "Day Tour to UNESCO Heritage Sites", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal", "extend-your-trip-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Private", priceUsd: null, diff: 1, altM: 1400, image: "/images/kathmandu-heritage.jpg" },
  { slug: "kathmandu-uncovered-with-nagarkot", title: "Kathmandu Uncovered with Nagarkot", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Private", priceUsd: null, diff: 1, altM: 2175, image: "/images/kathmandu-heritage.jpg" },
  { slug: "scenic-mountain-flight-everest-flight", title: "Scenic Mountain Flight (Everest Flight)", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal", "extend-your-trip-in-nepal", "other-activities-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 1, altM: 7600, image: "/images/everest-heli.jpg" },
  { slug: "everest-base-camp-helicopter-tour", title: "Everest Base Camp Helicopter Tour", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal", "other-activities-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Group & Private", priceUsd: null, diff: 1, altM: 5545, image: "/images/everest-heli.jpg" },
  { slug: "pokhara-and-annapurna-heli-sightseeing", title: "Pokhara and Annapurna Heli Sightseeing", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal", "other-activities-in-nepal"], region: "Annapurna Region", regionSlug: "annapurna-region", tripType: "Private", priceUsd: null, diff: 1, altM: 4130, image: "/images/everest-heli.jpg" },
  { slug: "jamacho-day-hike-one-day-hiking-trip", title: "Jamacho Day Hike", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal"], region: "Kathmandu Valley", regionSlug: "kathmandu-valley", tripType: "Private", priceUsd: null, diff: 2, altM: 2128, image: "/images/langtang-ridge.jpg" },
  { slug: "ultra-light-flight", title: "Ultra Light Flight", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal", "extend-your-trip-in-nepal", "other-activities-in-nepal"], tripType: "Private", priceUsd: null, diff: 1, altM: 3500, image: "/images/everest-heli.jpg" },
  { slug: "everest-base-camp-heli-tour-with-gokyo-extension", title: "Everest Base Camp Heli Tour with Gokyo Extension", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal", "other-activities-in-nepal"], region: "Everest Region", regionSlug: "everest-region", tripType: "Private", priceUsd: null, diff: 1, altM: 5545, image: "/images/everest-heli.jpg" },
  { slug: "paragliding-in-nepal-pokhara", title: "Paragliding in Nepal (Pokhara)", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal", "extend-your-trip-in-nepal", "other-activities-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 1, altM: 1600, image: "/images/abc-trek.jpg" },
  { slug: "langtang-heli-sightseeing", title: "Langtang Heli Sightseeing", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal", "other-activities-in-nepal"], region: "Langtang Region", regionSlug: "langtang-region", tripType: "Private", priceUsd: null, diff: 1, altM: 3870, image: "/images/everest-heli.jpg" },
  { slug: "trishuli-river-rafting", title: "Trishuli River Rafting", days: 1, dest: "Nepal", activities: ["day-trips-in-nepal", "extend-your-trip-in-nepal", "other-activities-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 2, altM: 600, image: "/images/langtang-ridge.jpg" },
  { slug: "bardia-jungle-safari", title: "Bardiya Jungle Safari", days: 4, dest: "Nepal", activities: ["extend-your-trip-in-nepal", "other-activities-in-nepal"], tripType: "Private", priceUsd: null, diff: 1, altM: 300, image: "/images/community-sambhav.jpg" },
  { slug: "chitwan-jungle-safari", title: "Chitwan Jungle Safari", days: 3, dest: "Nepal", activities: ["extend-your-trip-in-nepal", "other-activities-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 1, altM: 415, image: "/images/community-sambhav.jpg" },

  // Voluntourism
  { slug: "arupokhari-school-volunteer-program", title: "Arupokhari School Volunteer Program", days: 14, dest: "Nepal", activities: ["voluntourism-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 1, altM: 1300, image: "/images/community-sambhav.jpg" },
  { slug: "rebuild-home-volunteer-program", title: "Rebuild Home Volunteer Program", days: 9, dest: "Nepal", activities: ["voluntourism-in-nepal"], tripType: "Group & Private", priceUsd: null, diff: 2, altM: 1400, image: "/images/community-sambhav.jpg" },

  // --- BHUTAN (16 trips) ---
  { slug: "bhutan-vistas-tour", title: "Bhutan Vistas Tour", days: 5, dest: "Bhutan", activities: ["cultural-tour-and-sightseeing-in-bhutan"], tripType: "Group & Private", priceUsd: 1560, diff: 1, altM: 3120, image: "/images/punakha-dzong.jpg", homeTabs: ["bhutan"], featured: true },
  { slug: "druk-path-trek", title: "Druk Path Trek", days: 8, dest: "Bhutan", activities: ["trekking-in-bhutan"], tripType: "Group & Private", priceUsd: 2760, diff: 3, altM: 4210, image: "/images/langtang-ridge.jpg", homeTabs: ["bhutan"], featured: true },
  { slug: "paro-tshechu-festival", title: "Paro Tshechu Festival", days: 8, dest: "Bhutan", activities: ["festival-tours-in-bhutan"], tripType: "Group & Private", priceUsd: 2850, diff: 1, altM: 3120, image: "/images/bhutan-festival.jpg", homeTabs: ["bhutan"], featured: true },
  { slug: "cultural-heartland-tour", title: "Bhutan Cultural Tour", days: 10, dest: "Bhutan", activities: ["cultural-tour-and-sightseeing-in-bhutan"], tripType: "Group & Private", priceUsd: 3540, diff: 1, altM: 3400, image: "/images/bhutan-tigers-nest.jpg", featured: true },
  { slug: "bhutan-multi-sports-tour", title: "Bhutan Multi Sports Tour", days: 11, dest: "Bhutan", activities: ["cultural-tour-and-sightseeing-in-bhutan"], tripType: "Private", priceUsd: null, diff: 2, altM: 3120, image: "/images/bhutan-tigers-nest.jpg" },
  { slug: "bhutan-biking", title: "Bhutan Biking", days: 8, dest: "Bhutan", activities: ["cycling-and-mountain-biking-in-bhutan"], tripType: "Private", priceUsd: null, diff: 3, altM: 3140, image: "/images/bhutan-tigers-nest.jpg" },
  { slug: "bhutan-motorcycle-tour", title: "Bhutan Motorcycle Tour", days: 12, dest: "Bhutan", activities: ["motorcycling-in-bhutan"], tripType: "Private", priceUsd: 6625, diff: 3, altM: 3988, image: "/images/bhutan-tigers-nest.jpg", homeTabs: ["bhutan"] },
  { slug: "hidden-valley", title: "Hidden Valley", days: 11, dest: "Bhutan", activities: ["cultural-tour-and-sightseeing-in-bhutan"], tripType: "Private", priceUsd: null, diff: 2, altM: 3400, image: "/images/bhutan-tigers-nest.jpg" },
  { slug: "chomalhari-trek", title: "Jumolhari Trek", days: 12, dest: "Bhutan", activities: ["trekking-in-bhutan"], tripType: "Group & Private", priceUsd: null, diff: 4, altM: 4890, image: "/images/bhutan-tigers-nest.jpg" },
  { slug: "laya-ghasa-trek", title: "Laya Gasa Trek", days: 18, dest: "Bhutan", activities: ["trekking-in-bhutan"], tripType: "Private", priceUsd: null, diff: 5, altM: 5005, image: "/images/bhutan-tigers-nest.jpg" },
  { slug: "punakha-tsechu", title: "Punakha Tsechu", days: 9, dest: "Bhutan", activities: ["festival-tours-in-bhutan"], tripType: "Group & Private", priceUsd: null, diff: 1, altM: 3120, image: "/images/bhutan-festival.jpg" },
  { slug: "trongsa-lhuntse-tshechu", title: "Trongsa Lhuntse Tshechu", days: 11, dest: "Bhutan", activities: ["festival-tours-in-bhutan"], tripType: "Private", priceUsd: null, diff: 1, altM: 3400, image: "/images/bhutan-festival.jpg" },
  { slug: "mongar-and-trashigang", title: "Mongar and Trashigang", days: 16, dest: "Bhutan", activities: ["festival-tours-in-bhutan"], tripType: "Private", priceUsd: null, diff: 2, altM: 3780, image: "/images/bhutan-tigers-nest.jpg" },
  { slug: "bumthang-tangbi", title: "Bumthang Tangbi", days: 11, dest: "Bhutan", activities: ["festival-tours-in-bhutan"], tripType: "Private", priceUsd: null, diff: 1, altM: 3400, image: "/images/bhutan-festival.jpg" },
  { slug: "bhutan-ura-yakchoe", title: "Bhutan Ura Yakchoe", days: 12, dest: "Bhutan", activities: ["festival-tours-in-bhutan"], tripType: "Private", priceUsd: null, diff: 1, altM: 3400, image: "/images/bhutan-festival.jpg" },
  { slug: "tamshingphala-choepa", title: "Tamshingphala Choepa", days: 12, dest: "Bhutan", activities: ["festival-tours-in-bhutan"], tripType: "Private", priceUsd: null, diff: 1, altM: 3400, image: "/images/bhutan-festival.jpg" },

  // --- TIBET (8 trips) ---
  { slug: "kailash-mansarovar-yatra", title: "Kailash Mansarovar Yatra", days: 16, dest: "Tibet", activities: ["cultural-tour-and-sightseeing-in-tibet"], tripType: "Group & Private", priceUsd: 2850, diff: 4, altM: 5630, image: "/images/kailash-tibet.jpg", featured: true },
  { slug: "lhasa-tour-from-kathmandu", title: "Lhasa Tour from Kathmandu", days: 10, dest: "Tibet", activities: ["cultural-tour-and-sightseeing-in-tibet"], tripType: "Group & Private", priceUsd: 1135, diff: 2, altM: 3650, image: "/images/tibet-potala.jpg", featured: true },
  { slug: "kathmandu-to-lhasa-overland-tour-with-ebc", title: "Kathmandu to Lhasa Overland Tour with EBC", days: 15, dest: "Tibet", activities: ["cultural-tour-and-sightseeing-in-tibet"], tripType: "Group & Private", priceUsd: 1835, diff: 3, altM: 5200, image: "/images/tibet-potala.jpg", featured: true },
  { slug: "tibet-everest-base-camp-tour", title: "Tibet Everest Base Camp Tour", days: 14, dest: "Tibet", activities: ["cultural-tour-and-sightseeing-in-tibet"], tripType: "Group & Private", priceUsd: 1815, diff: 3, altM: 5200, image: "/images/tibet-potala.jpg", featured: true },
  { slug: "lhasa-overland-tour-from-kathmandu", title: "Lhasa Overland Tour from Kathmandu", days: 13, dest: "Tibet", activities: ["cultural-tour-and-sightseeing-in-tibet"], tripType: "Group & Private", priceUsd: 1680, diff: 3, altM: 5200, image: "/images/tibet-potala.jpg", featured: true },
  { slug: "tibet-tour-with-everest-base-camp-via-lhasa", title: "Tibet Tour with Everest Base Camp via Lhasa", days: 15, dest: "Tibet", activities: ["cultural-tour-and-sightseeing-in-tibet"], tripType: "Group & Private", priceUsd: null, diff: 3, altM: 5200, image: "/images/tibet-potala.jpg" },
  { slug: "tibet-advance-everest-base-camp", title: "Tibet Advance Everest Base Camp", days: 21, dest: "Tibet", activities: ["trekking-in-tibet"], tripType: "Private", priceUsd: null, diff: 5, altM: 6340, image: "/images/tibet-potala.jpg" },
  { slug: "everest-base-camp-biking-tour", title: "Everest Base Camp Biking Tour", days: 21, dest: "Tibet", activities: ["cycling-and-mountain-biking-in-tibet"], tripType: "Private", priceUsd: null, diff: 5, altM: 5200, image: "/images/tibet-potala.jpg" },

  // --- MULTI COUNTRY (3 trips) ---
  { slug: "nepal-and-tibet", title: "Nepal and Tibet", days: 15, dest: "Multi Country", activities: ["nepal-and-tibet"], tripType: "Private", priceUsd: null, diff: 2, altM: 5200, image: "/images/tibet-potala.jpg", featured: true },
  { slug: "nepal-and-bhutan", title: "Nepal and Bhutan", days: 15, dest: "Multi Country", activities: ["nepal-and-bhutan"], tripType: "Private", priceUsd: null, diff: 1, altM: 3120, image: "/images/bhutan-tigers-nest.jpg", featured: true },
  { slug: "nepal-tibet-and-bhutan", title: "Nepal, Tibet and Bhutan", days: 20, dest: "Multi Country", activities: ["nepal-tibet-and-bhutan"], tripType: "Private", priceUsd: null, diff: 2, altM: 5200, image: "/images/bhutan-tigers-nest.jpg", featured: true },
];

const DIFF_LABELS: Record<1 | 2 | 3 | 4 | 5, TripRecord["difficultyLabel"]> = {
  1: "Easy",
  2: "Moderate",
  3: "Demanding",
  4: "Strenuous",
  5: "Challenging",
};

function destToSlug(dest: TripSeed["dest"]): string {
  if (dest === "Multi Country") return "multi-country";
  return dest.toLowerCase();
}

function buildGenericItinerary(seed: TripSeed): TripItineraryDay[] {
  const days: TripItineraryDay[] = [];
  const total = Math.max(1, Math.min(seed.days, 12));
  for (let i = 1; i <= total; i++) {
    let title = `Trail & exploration along ${seed.title}`;
    let desc = `Guided stage of ${seed.title} with our local Himalaya Trekking Team crew, paced for comfort, photography, and acclimatization. Detailed custom day-by-day schedule available on request.`;
    if (i === 1) {
      title = seed.days === 1 ? `${seed.title} — Full Day Experience` : `Arrival in ${seed.dest === "Bhutan" ? "Paro" : "Kathmandu"} & Trip Briefing`;
      desc =
        seed.days === 1
          ? `Morning hotel pickup by your Himalaya Trekking Team guide for ${seed.title}, followed by full guided sightseeing/activity and return drop-off.`
          : `Welcome airport transfer, hotel check-in, and pre-departure orientation with your Himalaya Trekking Team specialist.`;
    } else if (i === total && seed.days > 1) {
      title = `Final Departure Transfer`;
      desc = `Breakfast at hotel followed by private airport transfer for your onward journey.`;
    } else if (i === Math.ceil(total * 0.65)) {
      title = `Highlight Day — High Point / Core Destination (${(seed.altM ?? 3800).toLocaleString()} m)`;
      desc = `Reach the signature viewpoint or cultural centerpiece of ${seed.title}, with generous time for views, photos, and celebration.`;
    }
    const isDeparture = i === total && seed.days > 1;
    days.push({
      day: i,
      title,
      description: desc,
      maxAltitude: `${(seed.altM ?? 3500).toLocaleString()} m`,
      duration: isDeparture ? undefined : (seed.diff ?? 3) >= 4 ? "5–7 hrs" : "4–6 hrs",
      overnight: isDeparture ? undefined : seed.activities.some((a) => a.includes("luxury")) ? "Luxury Lodge / 5-Star Hotel" : "Vetted Teahouse / Hotel",
      meals: isDeparture ? "Breakfast included" : "Breakfast, lunch and dinner included",
    });
  }
  return days;
}

export const ALL_TRIPS: TripRecord[] = TRIP_SEEDS.map((seed) => {
  const diff = seed.diff ?? 3;
  const altM = seed.altM ?? 4200;
  const altFt = Math.round(altM * 3.28084);
  const isEbc = seed.slug === "everest-base-camp-trek";
  const img = seed.image ?? "/images/ebc-trek.jpg";

  return {
    slug: seed.slug,
    title: seed.title,
    days: seed.days,
    destination: seed.dest,
    destinationSlug: destToSlug(seed.dest),
    activities: seed.activities,
    region: seed.region,
    regionSlug: seed.regionSlug,
    tripType: seed.tripType ?? "Group & Private",
    priceUsd: seed.priceUsd ?? null,
    badge: seed.badge,
    difficultyLevel: diff,
    difficultyLabel: DIFF_LABELS[diff],
    maxAltitudeM: altM,
    maxAltitudeFt: altFt,
    bestSeason: seed.dest === "Tibet" ? "Apr – Oct" : "Mar – May, Sep – Nov",
    accommodation: seed.activities.some((a) => a.includes("luxury"))
      ? "5-Star Hotel & Luxury Mountain Lodges"
      : seed.activities.some((a) => a.includes("cultural") || a.includes("festival"))
        ? "3–4 Star Boutique Hotels"
        : "Tea House & Hotel",
    mealsSummary: seed.days === 1 ? "Per itinerary" : "Included on trek / BB in cities",
    startEndPoint: seed.dest === "Bhutan" ? "Paro" : "Kathmandu",
    walkingHours: diff >= 4 ? "5–7 hrs/day" : diff === 3 ? "4–6 hrs/day" : "2–4 hrs/day",
    image: img,
    gallery: isEbc
      ? [
          "/images/ebc-trek.jpg",
          "/images/hero-ama-dablam.jpg",
          "/images/peak-climbing.jpg",
          "/images/everest-heli.jpg",
          "/images/solo-female-trekker.jpg",
        ]
      : [img, "/images/hero-ama-dablam.jpg", "/images/nepal-stupa.jpg", "/images/langtang-ridge.jpg", "/images/abc-trek.jpg"],
    lead: isEbc
      ? "Enjoy an exciting journey across the Khumbu region's trails with the stunning vistas of mountain peaks and the world's highest peak, Mt. Everest."
      : `Experience ${seed.title} with Himalaya Trekking Team's local experts — thoughtfully paced for safety, cultural immersion, and unforgettable Himalayan views.`,
    overview: isEbc
      ? [
          "The 14-day Everest Base Camp Trek is Nepal's most iconic Himalayan journey, taking you from the mountain airstrip at Lukla through Sherpa market town Namche Bazaar and ancient Tengboche Monastery to Everest Base Camp (5,364 m) and the sunrise summit of Kala Patthar (5,555 m).",
          "Operated by Himalaya Trekking Team with over 20 years of Khumbu experience, our itinerary builds in two dedicated acclimatization days (Namche Bazaar and Dingboche), daily oximeter health checks by Wilderness First Aid trained guides, and Katadyn filtered water throughout the trail.",
        ]
      : [
          `Designed and led by Himalaya Trekking Team's local ${seed.dest} team, ${seed.title} blends scenic trails and cultural authenticity with Travelife Certified sustainability and 24/7 operational support.`,
          `Spanning ${seed.days} ${seed.days === 1 ? "day" : "days"} up to ${altM.toLocaleString()} m (${altFt.toLocaleString()} ft), this journey is available for ${seed.tripType ?? "Group & Private"} departures and can be customized to your dates.`,
        ],
    highlights: isEbc
      ? [
          "Stand at Everest Base Camp (5,364 m) beside the dramatic Khumbu Icefall",
          "Watch sunrise light up Mt. Everest, Lhotse, Nuptse, and Pumori from Kala Patthar (5,555 m)",
          "Explore vibrant Sherpa culture in Namche Bazaar and visit Tengboche Monastery",
          "Two structured acclimatization days (Namche & Dingboche) for a 97.4% trek success rate",
          "Katadyn Pocket Water Filtration provided throughout the trek to eliminate single-use plastic",
          "Awarded Tripadvisor Travellers' Choice Best of the Best in 2022, 2024, 2025 & 2026",
        ]
      : [
          `Expert local ${seed.dest} guides trained in Wilderness First Aid and regional culture`,
          `Carefully vetted lodges/hotels, permits, and pre-arranged ground or air logistics`,
          `Travelife Certified sustainable operations supporting Sambhav Nepal community programs`,
          `Lifetime Deposit Protection and 24/7 Kathmandu emergency operations support`,
        ],
    homeTabs: seed.homeTabs,
    featuredDestination: seed.featured,
    groupDiscounts: isEbc
      ? [
          { pax: "1 Pax", priceUsd: 1550 },
          { pax: "2–3 Pax", priceUsd: 1500 },
          { pax: "4–9 Pax", priceUsd: 1450 },
          { pax: "10–14 Pax", priceUsd: 1380 },
        ]
      : undefined,
    departures: isEbc ? EBC_DEPARTURES : undefined,
    itinerary: isEbc ? EBC_ITINERARY : buildGenericItinerary(seed),
    elevationPoints: isEbc
      ? [
          { day: 1, label: "KTM", meters: 1400 },
          { day: 2, label: "Phakding", meters: 2610 },
          { day: 3, label: "Namche", meters: 3440 },
          { day: 4, label: "EVH Hike", meters: 3880 },
          { day: 5, label: "Tengboche", meters: 3860 },
          { day: 6, label: "Dingboche", meters: 4410 },
          { day: 7, label: "Nagarjun", meters: 5100 },
          { day: 8, label: "Lobuche", meters: 4910 },
          { day: 9, label: "EBC", meters: 5364 },
          { day: 10, label: "Kala Patthar", meters: 5555 },
          { day: 11, label: "Namche", meters: 3440 },
          { day: 12, label: "Lukla", meters: 2860 },
          { day: 13, label: "KTM", meters: 1400 },
        ]
      : [
          { day: 1, label: "Start", meters: 1400 },
          { day: Math.max(2, Math.round(seed.days * 0.35)), label: "Mid", meters: Math.round(altM * 0.72) },
          { day: Math.max(3, Math.round(seed.days * 0.65)), label: "High Point", meters: altM },
          { day: Math.max(4, seed.days), label: "Return", meters: 1400 },
        ],
    inclusions: EBC_INCLUSIONS,
    exclusions: EBC_EXCLUSIONS,
    packingCategories: EBC_PACKING_LIST,
  };
});

export function getTripBySlug(slug: string): TripRecord | undefined {
  return ALL_TRIPS.find((t) => t.slug === slug);
}

export function getTripsByTab(tabKey: string): TripRecord[] {
  return ALL_TRIPS.filter((t) => t.homeTabs?.includes(tabKey));
}

export function getTripsByDestination(destSlug: string): TripRecord[] {
  return ALL_TRIPS.filter((t) => t.destinationSlug === destSlug);
}

export function getTripsByActivity(activitySlug: string): TripRecord[] {
  return ALL_TRIPS.filter((t) => t.activities.includes(activitySlug));
}

export function getTripsByRegion(regionSlug: string): TripRecord[] {
  return ALL_TRIPS.filter((t) => t.regionSlug === regionSlug);
}
