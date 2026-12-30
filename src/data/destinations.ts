export interface DestinationPageData {
  slug: string;
  name: string;
  title: string;
  tripCountLabel: string;
  activitiesSummary: string;
  lead: string;
  introShort: string;
  introExtended: string[];
  image: string;
  travelGuide: { title: string; content: string }[];
  faqs: { question: string; answer: string }[];
}

export interface ActivityPageData {
  slug: string;
  title: string;
  shortTitle: string;
  country: "Nepal" | "Bhutan" | "Tibet" | "Multi Country";
  countrySlug: string;
  tripCount: number;
  image: string;
  lead: string;
  intro: string;
  guideTitle: string;
  guideParagraphs: string[];
  faqs: { question: string; answer: string }[];
}

export interface RegionPageData {
  slug: string;
  name: string;
  title: string;
  country: "Nepal";
  parentActivitySlug: string;
  tripCount: number;
  excerpt: string;
  lead: string;
  intro: string;
  image: string;
  guideParagraphs: string[];
  faqs: { question: string; answer: string }[];
}

export const DESTINATIONS: DestinationPageData[] = [
  {
    slug: "nepal",
    name: "Nepal",
    title: "Nepal Tours and Travel Packages",
    tripCountLabel: "87 trips",
    activitiesSummary: "Trekking · Climbing and Expedition · Cultural Tour and Sightseeing",
    lead: "Home to eight of the world's fourteen highest peaks, with teahouse treks, ancient cities and a warm welcome in every valley.",
    introShort:
      "Nepal is a small country with an enormous range of experiences. Within a few hundred kilometers you can go from steamy jungle lowlands to the roof of the world, and from ancient temple squares to remote mountain monasteries.",
    introExtended: [
      "Founded in Kathmandu in 2006, Himalaya Trekking Team designs and operates guided treks, 6,000 m peak climbs, luxury mountain lodge journeys, cultural sightseeing circuits, mountain biking routes, and community voluntourism programs across every corner of Nepal.",
      "Whether you are walking the legendary trails of Everest and Annapurna, exploring restricted valleys like Manaslu, Mustang, and Dolpo, or experiencing UNESCO World Heritage monuments in Kathmandu Valley, our local team manages permits, flights, safety protocols, and warm hospitality end to end.",
    ],
    image: "/images/nepal-stupa.jpg",
    travelGuide: [
      {
        title: "Visa & entry requirements",
        content:
          "Most travelers can obtain a Nepal Tourist Visa on arrival at Tribhuvan International Airport in Kathmandu (15, 30, or 90 days). Ensure your passport has at least six months of remaining validity and two blank pages.",
      },
      {
        title: "Best time to visit Nepal",
        content:
          "Spring (March–May) brings blooming rhododendrons and stable climbing windows, while Autumn (September–November) offers crystal-clear mountain visibility after the monsoon. Winter (December–February) is quiet and crisp at lower and mid elevations.",
      },
      {
        title: "Health, altitude & safety",
        content:
          "Gradual ascent profiles, hydration with Katadyn filtered water, and Wilderness First Aid certified local guides are built into every Himalaya Trekking Team itinerary. Travel insurance with emergency helicopter evacuation coverage is required for high-altitude treks.",
      },
      {
        title: "Permits & trekking regulations",
        content:
          "Depending on your region, treks require National Park or Conservation Area permits (Sagarmatha, ACAP, MCAP, Langtang) and Restricted Area Permits (Manaslu, Upper Mustang, Dolpo, Kanchenjunga). Himalaya Trekking Team arranges all required paperwork prior to departure.",
      },
      {
        title: "Currency, ATMs & tipping",
        content:
          "The Nepalese Rupee (NPR) is used throughout the country. ATMs and exchange counters are plentiful in Kathmandu and Pokhara, while mountain teahouses operate on cash. We provide clear tipping guidelines in your pre-departure briefing.",
      },
    ],
    faqs: [
      {
        question: "What are the most popular treks in Nepal?",
        answer:
          "Everest Base Camp (14 days), Annapurna Base Camp (12 days), Manaslu Circuit (15 days), Annapurna Circuit (13 days), Langtang Valley (10 days), and Ghorepani Poon Hill (9 days) are our top-requested routes.",
      },
      {
        question: "Can I combine trekking with wildlife or cultural tours in Nepal?",
        answer:
          "Yes. Many travelers add a 3-day Chitwan or 4-day Bardiya Jungle Safari, Pokhara lakeside relaxation, or Kathmandu UNESCO heritage days before or after their trek.",
      },
      {
        question: "Do I need a guide to trek in Nepal?",
        answer:
          "Licensed local guides are mandatory in restricted areas (Manaslu, Mustang, Dolpo, Kanchenjunga) and strongly recommended across all national parks for navigation, safety, altitude monitoring, and cultural insight.",
      },
    ],
  },
  {
    slug: "bhutan",
    name: "Bhutan",
    title: "Bhutan Tours and Travel Packages",
    tripCountLabel: "16 trips",
    activitiesSummary: "Trekking · Cultural Tour and Sightseeing · Festival Tours",
    lead: "The Land of the Thunder Dragon, where cliffside monasteries, vibrant Tshechu festivals, and pristine alpine trails meet Gross National Happiness.",
    introShort:
      "Tucked deep in the eastern Himalayas, Bhutan preserves centuries-old Buddhist traditions, carbon-negative pine valleys, and fortress dzongs alongside some of the region's most atmospheric high-ridge treks.",
    introExtended: [
      "Himalaya Trekking Team arranges seamless Bhutan visas, Sustainable Development Fee (SDF) compliance, Drukair/Bhutan Airlines flights from Kathmandu, licensed Bhutanese guides, and curated boutique hotels.",
      "Choose from classic cultural circuits through Paro, Thimphu, and Punakha, masked Tshechu festival journeys, the scenic Druk Path and Jumolhari treks, or exhilarating cycling and motorcycle expeditions.",
    ],
    image: "/images/bhutan-festival.jpg",
    travelGuide: [
      {
        title: "Bhutan visa & Sustainable Development Fee (SDF)",
        content:
          "All international visitors (except Indian nationals) require a pre-arranged Bhutan visa and pay Bhutan's official Sustainable Development Fee (SDF), both coordinated seamlessly by Himalaya Trekking Team as part of your package.",
      },
      {
        title: "Best seasons for Bhutan",
        content:
          "Spring (March–May) and Autumn (September–November) offer clear mountain views, pleasant valley temperatures, and major Tshechu festivals including Paro and Thimphu.",
      },
      {
        title: "Getting to Bhutan",
        content:
          "Direct mountain flights on Drukair and Bhutan Airlines connect Kathmandu, Delhi, Bangkok, and Singapore with Paro International Airport.",
      },
    ],
    faqs: [
      {
        question: "Does Himalaya Trekking Team handle Bhutan visas and flights from Kathmandu?",
        answer:
          "Yes. We arrange your Bhutan tourist visa clearance, Sustainable Development Fee documentation, and optional Kathmandu–Paro flights.",
      },
      {
        question: "What is the best short tour in Bhutan?",
        answer:
          "Our 5-day Bhutan Vistas Tour covers Paro, Tiger's Nest Monastery (Taktsang), Thimphu, and Punakha Dzong at a comfortable pace.",
      },
    ],
  },
  {
    slug: "tibet",
    name: "Tibet",
    title: "Tibet Tours and Travel Packages",
    tripCountLabel: "8 trips",
    activitiesSummary: "Trekking · Cultural Tour and Sightseeing · Cycling and Mountain Biking",
    lead: "Journey across the Roof of the World — from Lhasa's sacred Potala Palace to Everest North Base Camp and the pilgrimage kora of Mount Kailash.",
    introShort:
      "Bordering Nepal along the highest ridge of the Himalayas, Tibet offers dramatic high-plateau highways, turquoise alpine lakes, ancient monasteries, and unforgettable overland crossings from Kathmandu.",
    introExtended: [
      "Himalaya Trekking Team coordinates Tibet Travel Permits, Chinese Group Visas issued in Kathmandu, experienced Tibetan guides, and comfortable plateau vehicles so you can explore Lhasa, Shigatse, Rongbuk Monastery, and Mount Kailash with confidence.",
    ],
    image: "/images/tibet-potala.jpg",
    travelGuide: [
      {
        title: "Tibet permits & visas from Kathmandu",
        content:
          "Foreign travelers entering Tibet from Nepal require a Tibet Travel Permit and Chinese Group Visa processed in Kathmandu. We recommend arriving in Kathmandu 3–4 working days before departure for permit processing.",
      },
      {
        title: "Altitude on the Tibetan Plateau",
        content:
          "Lhasa sits at 3,650 m and Everest North Base Camp reaches 5,200 m. Every overland and Kailash itinerary includes structured acclimatization days in Lhasa and Gyantse/Shigatse.",
      },
    ],
    faqs: [
      {
        question: "When is the best time to travel to Tibet?",
        answer:
          "April through October offers the best road conditions, clear skies over Mount Everest North Face, and open pilgrimage windows for Mount Kailash and Lake Mansarovar.",
      },
    ],
  },
  {
    slug: "multi-country",
    name: "Multi Country",
    title: "Multi Country Himalayan Tours",
    tripCountLabel: "3 trips",
    activitiesSummary: "Nepal & Bhutan · Nepal & Tibet · Nepal, Tibet & Bhutan",
    lead: "Combine the cultural and natural highlights of Nepal, Bhutan, and Tibet in one seamless cross-border Himalayan journey.",
    introShort:
      "Experience two or three Himalayan kingdoms in a single coordinated itinerary, with Kathmandu as your effortless gateway and one trusted local operations team managing every border, permit, and flight.",
    introExtended: [
      "Our Multi Country tours link UNESCO heritage cities and Himalayan viewpoints in Nepal with Lhasa's iconic monasteries in Tibet and the cliffside dzongs of Bhutan.",
    ],
    image: "/images/hero-ama-dablam.jpg",
    travelGuide: [
      {
        title: "Seamless cross-border logistics",
        content:
          "We synchronize Nepal entry visas, Tibet Travel Permits, Bhutan visa clearance, and regional flights between Kathmandu, Lhasa, and Paro.",
      },
    ],
    faqs: [
      {
        question: "How many days do I need for a Nepal, Tibet, and Bhutan tour?",
        answer:
          "Two-country combinations run 15 days (Nepal & Bhutan or Nepal & Tibet), while our complete three-country Nepal, Tibet & Bhutan itinerary spans 20 days.",
      },
    ],
  },
];

export const ACTIVITIES: ActivityPageData[] = [
  {
    slug: "trekking-in-nepal",
    title: "Trekking in Nepal",
    shortTitle: "Trekking",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 37,
    image: "/images/ebc-trek.jpg",
    lead: "From iconic teahouse classics in Everest and Annapurna to remote restricted-area circuits in Manaslu, Mustang, and Dolpo.",
    intro:
      "Nepal is the world's premier trekking destination, offering well-established mountain trails, warm village hospitality, and dramatic elevation changes from lush terraced valleys to 5,500 m Himalayan viewpoints.",
    guideTitle: "Trekking in Nepal: what to know",
    guideParagraphs: [
      "With 37 guided trekking itineraries spanning 4 to 25 days, Himalaya Trekking Team matches every fitness level and timeframe — from family-friendly Poon Hill and Langtang Valley walks to the Everest Three Passes and Kanchenjunga expeditions.",
      "Every trek includes licensed Wilderness First Aid trained local guides, Katadyn filtered drinking water, carefully vetted teahouses, pre-arranged permits, and 24/7 Kathmandu support.",
    ],
    faqs: [
      {
        question: "How hard is trekking in Nepal?",
        answer:
          "Trails range from Level 2 Moderate walks like Poon Hill and Langtang Valley to Level 4 Strenuous treks like Everest Base Camp and Level 5 Demanding high-pass circuits like Everest Three Passes and Dhaulagiri.",
      },
      {
        question: "What is included in a standard Nepal trekking package?",
        answer:
          "Standard packages include Kathmandu hotel nights, airport transfers, domestic flights or overland transport, teahouse lodging, full board meals on the trek, licensed guide and porter crew, permits, and farewell dinner.",
      },
    ],
  },
  {
    slug: "climbing-and-expedition-in-nepal",
    title: "Climbing and Expedition in Nepal",
    shortTitle: "Climbing and Expedition",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 7,
    image: "/images/peak-climbing.jpg",
    lead: "Summit iconic 6,000 m Himalayan trekking peaks including Island Peak, Mera Peak, Lobuche East, and Ama Dablam with veteran Sherpa climbing guides.",
    intro:
      "Step beyond teahouse trails into alpine snow, fixed ropes, crampons, and summit ridges. Our climbing programs combine gradual trekking acclimatization with pre-climb skills refreshers at base camp.",
    guideTitle: "Peak Climbing in Nepal: what to know",
    guideParagraphs: [
      "All climbing departures are led by NMA-certified climbing guides using vetted fixed-line equipment, high-altitude tents, and generous contingency summit windows.",
    ],
    faqs: [
      {
        question: "Which 6,000 m peak is best for first-time climbers?",
        answer:
          "Mera Peak (6,476 m) and Yala Peak (5,520 m) are less technical snow climbs, while Island Peak (6,189 m) and Lobuche East (6,119 m) introduce fixed-line glacier and headwall climbing.",
      },
    ],
  },
  {
    slug: "cultural-tour-sightseeing-in-nepal",
    title: "Cultural Tour and Sightseeing in Nepal",
    shortTitle: "Cultural Tour & Sightseeing",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 12,
    image: "/images/kathmandu-heritage.jpg",
    lead: "Discover UNESCO World Heritage temples, medieval Newari squares, Himalayan sunrise hill stations, and Chitwan wildlife without strenuous hiking.",
    intro:
      "Ideal for families, photographers, and cultural travelers, our Nepal tours pair Kathmandu's ancient architecture with Pokhara's lakeside mountain panoramas and Terai national parks.",
    guideTitle: "Cultural Tours in Nepal: what to know",
    guideParagraphs: [
      "Travel comfortably in private air-conditioned vehicles from our own fleet with expert local cultural historians and flexible daily pacing.",
    ],
    faqs: [
      {
        question: "Are cultural tours suitable for children and senior travelers?",
        answer:
          "Yes. Cultural sightseeing tours involve gentle walking at comfortable elevations and can be customized to private schedules.",
      },
    ],
  },
  {
    slug: "mountain-biking-in-nepal",
    title: "Mountain Biking in Nepal",
    shortTitle: "Mountain Biking",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 4,
    image: "/images/mountain-biking.jpg",
    lead: "Ride dramatic Himalayan singletrack, Kathmandu Valley rims, the Annapurna Circuit, and Upper Mustang's desert canyons.",
    intro:
      "Experience Nepal on two wheels with veteran local biking guides, support vehicles on overland sectors, and mechanical backup throughout.",
    guideTitle: "Mountain Biking in Nepal: what to know",
    guideParagraphs: [
      "From one-day Kathmandu valley rides to 16-day Upper Mustang expeditions, our biking itineraries blend technical descents with high-mountain scenery.",
    ],
    faqs: [
      {
        question: "Can I rent a mountain bike in Kathmandu?",
        answer:
          "Yes. Quality full-suspension and hardtail bikes can be arranged in Kathmandu, or you may bring your own bike.",
      },
    ],
  },
  {
    slug: "luxury-treks-in-nepal",
    title: "Luxury Treks in Nepal",
    shortTitle: "Luxury Treks",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 8,
    image: "/images/luxury-lodge.jpg",
    lead: "Walk the legendary trails of Everest and Annapurna while staying in the Himalayas' finest mountain lodges with 5-star Kathmandu hotels and optional helicopter returns.",
    intro:
      "Designed for travelers who love Himalayan trails but value heated rooms, attached bathrooms, gourmet lodge dining, and seamless private logistics.",
    guideTitle: "Luxury Trekking in Nepal: what to know",
    guideParagraphs: [
      "We partner with the premier mountain lodges in Khumbu and Annapurna, including Hotel Everest View, Yeti Mountain Home, and Ker & Downey properties, plus private charter helicopters where desired.",
    ],
    faqs: [
      {
        question: "How is a Luxury EBC Trek different from Standard EBC?",
        answer:
          "Luxury EBC includes 5-star Kathmandu stays, upgraded mountain lodges with attached baths up to Dingboche, unlimited food and hot drinks, electric blankets, Wi-Fi/charging, and complimentary down jacket & sleeping bag use.",
      },
    ],
  },
  {
    slug: "luxury-tours-in-nepal",
    title: "Luxury Tours in Nepal",
    shortTitle: "Luxury Tours",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 4,
    image: "/images/luxury-lodge.jpg",
    lead: "Curated 5-star heritage retreats, private scenic flights, and boutique wilderness lodges across Kathmandu, Pokhara, and Chitwan.",
    intro:
      "Experience Nepal's rich heritage and Himalayan peaks in effortless comfort with private guides, chauffeur-driven transport, and iconic luxury properties.",
    guideTitle: "Luxury Tours in Nepal: what to know",
    guideParagraphs: [
      "Every luxury tour can be tailored around private Everest helicopter breakfasts, boutique wellness resorts, and exclusive cultural encounters.",
    ],
    faqs: [
      {
        question: "Can luxury tours be customized for honeymoons or anniversaries?",
        answer:
          "Yes, all luxury tours operate as private journeys and can be fully personalized.",
      },
    ],
  },
  {
    slug: "day-trips-in-nepal",
    title: "Day Trips in Nepal",
    shortTitle: "Day Trips",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 12,
    image: "/images/everest-heli.jpg",
    lead: "Make the most of every day in Kathmandu and Pokhara with Everest helicopter tours, mountain flights, UNESCO sightseeing, day hikes, rafting, and paragliding.",
    intro:
      "Perfect for travelers with limited time or those adding unforgettable single-day adventures before or after a multi-day trek.",
    guideTitle: "Day Trips in Nepal: what to know",
    guideParagraphs: [
      "All day trips include hotel pickup and drop-off in Kathmandu or Pokhara and licensed local guides or pilots.",
    ],
    faqs: [
      {
        question: "How long does the Everest Base Camp Helicopter Tour take?",
        answer:
          "The round-trip Everest Helicopter Tour from Kathmandu takes approximately 4 to 5 hours including scenic viewpoints and breakfast at Hotel Everest View.",
      },
    ],
  },
  {
    slug: "voluntourism-in-nepal",
    title: "Voluntourism in Nepal",
    shortTitle: "Voluntourism",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 2,
    image: "/images/community-sambhav.jpg",
    lead: "Travel with purpose through rural school and community rebuilding programs run in direct partnership with Sambhav Nepal.",
    intro:
      "Contribute meaningfully to grassroots education and rural infrastructure in Gorkha District while immersing yourself in genuine Nepali village hospitality.",
    guideTitle: "Voluntourism with Sambhav Nepal: what to know",
    guideParagraphs: [
      "Every voluntourism itinerary is coordinated transparently with local community leaders and Sambhav Nepal to ensure ethical, lasting community benefit.",
    ],
    faqs: [
      {
        question: "Do I need special skills to join a volunteer program?",
        answer:
          "No specialized credentials are required — enthusiasm, cultural sensitivity, and teamwork are most valued.",
      },
    ],
  },
  {
    slug: "extend-your-trip-in-nepal",
    title: "Extend Your Trip in Nepal",
    shortTitle: "Extend Your Trip",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 8,
    image: "/images/abc-trek.jpg",
    lead: "Add Chitwan or Bardiya wildlife safaris, rafting, paragliding, mountain flights, or valley heritage days onto your main Himalayan itinerary.",
    intro:
      "Turn your trekking holiday into a complete Nepal experience by pairing mountain trails with lowland jungles and adventure sports.",
    guideTitle: "Trip Extensions in Nepal",
    guideParagraphs: [
      "Our Kathmandu desk coordinates seamless transfers directly between Pokhara, Chitwan, Bardiya, and Tribhuvan International Airport.",
    ],
    faqs: [],
  },
  {
    slug: "other-activities-in-nepal",
    title: "Other Activities in Nepal",
    shortTitle: "Other Activities",
    country: "Nepal",
    countrySlug: "nepal",
    tripCount: 8,
    image: "/images/everest-heli.jpg",
    lead: "Discover wildlife safaris, whitewater rafting, paragliding, ultralight flights, and helicopter sightseeing across Nepal.",
    intro:
      "Beyond trekking and climbing, Nepal's rivers, skies, and national parks offer exhilarating short adventures.",
    guideTitle: "Adventure Activities in Nepal",
    guideParagraphs: [
      "Explore Pokhara skies by paraglider or ultralight, raft the Trishuli River, or track one-horned rhinos and Bengal tigers in Chitwan and Bardiya.",
    ],
    faqs: [],
  },
  {
    slug: "trekking-in-bhutan",
    title: "Trekking in Bhutan",
    shortTitle: "Trekking",
    country: "Bhutan",
    countrySlug: "bhutan",
    tripCount: 3,
    image: "/images/langtang-ridge.jpg",
    lead: "Camp beneath pristine eastern Himalayan ridges on the Druk Path, Jumolhari, and Laya Gasa treks.",
    intro:
      "Bhutan's fully supported camping treks traverse high alpine lakes, rhododendron forests, and remote yak-herding settlements far from crowds.",
    guideTitle: "Trekking in Bhutan: what to know",
    guideParagraphs: [
      "All Bhutan treks include full camp crew, pack horses/yaks, dining and sleeping tents, licensed Bhutanese trekking guides, visas, and SDF fees.",
    ],
    faqs: [],
  },
  {
    slug: "cultural-tour-and-sightseeing-in-bhutan",
    title: "Cultural Tour and Sightseeing in Bhutan",
    shortTitle: "Cultural Tour and Sightseeing",
    country: "Bhutan",
    countrySlug: "bhutan",
    tripCount: 4,
    image: "/images/punakha-dzong.jpg",
    lead: "Explore Paro Taktsang (Tiger's Nest), Punakha Dzong, Thimphu markets, and hidden glacial valleys with licensed Bhutanese guides.",
    intro:
      "Experience Bhutan's living Buddhist heritage, fortress architecture, and serene Himalayan valleys at a relaxed pace.",
    guideTitle: "Cultural Tours in Bhutan",
    guideParagraphs: [
      "Our cultural itineraries balance iconic highlights with authentic farmhouse visits, traditional archery demonstrations, and forest walks.",
    ],
    faqs: [],
  },
  {
    slug: "festival-tours-in-bhutan",
    title: "Festival Tours in Bhutan",
    shortTitle: "Festival Tours",
    country: "Bhutan",
    countrySlug: "bhutan",
    tripCount: 7,
    image: "/images/bhutan-festival.jpg",
    lead: "Witness sacred Cham mask dances and vibrant monastery courtyards during Bhutan's annual Tshechu festivals.",
    intro:
      "Time your journey around Paro Tshechu, Punakha Tsechu, Bumthang, or Trongsa festivals for a colorful celebration of Bhutanese spirituality.",
    guideTitle: "Bhutan Festival Tours",
    guideParagraphs: [
      "Festival dates follow the Bhutanese lunar calendar and sell out early — we recommend booking 6–9 months ahead for prime Paro and Punakha departures.",
    ],
    faqs: [],
  },
  {
    slug: "cycling-and-mountain-biking-in-bhutan",
    title: "Cycling and Mountain Biking in Bhutan",
    shortTitle: "Cycling and Mountain Biking",
    country: "Bhutan",
    countrySlug: "bhutan",
    tripCount: 1,
    image: "/images/mountain-biking.jpg",
    lead: "Pedal scenic Himalayan passes and pine-forested valleys across western Bhutan with full vehicle support.",
    intro: "An unforgettable 8-day cycling adventure linking Paro, Thimphu, Dochula Pass, and Punakha.",
    guideTitle: "Cycling in Bhutan",
    guideParagraphs: [
      "Supported by a backup vehicle and experienced Bhutanese cycling guide, riders enjoy smooth mountain climbs and sweeping valley descents.",
    ],
    faqs: [],
  },
  {
    slug: "motorcycling-in-bhutan",
    title: "Motorcycling in Bhutan",
    shortTitle: "Motorcycling",
    country: "Bhutan",
    countrySlug: "bhutan",
    tripCount: 1,
    image: "/images/bhutan-tigers-nest.jpg",
    lead: "Ride winding Himalayan highways across Bhutan's dramatic mountain passes on a 12-day guided motorcycle expedition.",
    intro: "Cruise from Paro through Dochula, Punakha, Phobjikha, Trongsa, and Bumthang with mechanic and sweep vehicle support.",
    guideTitle: "Motorcycling in Bhutan",
    guideParagraphs: [
      "Includes Royal Enfield / adventure motorcycle hire, fuel, backup vehicle, visas, SDF, hotels, and experienced road captain.",
    ],
    faqs: [],
  },
  {
    slug: "trekking-in-tibet",
    title: "Trekking in Tibet",
    shortTitle: "Trekking",
    country: "Tibet",
    countrySlug: "tibet",
    tripCount: 1,
    image: "/images/peak-climbing.jpg",
    lead: "Trek across the high Tibetan plateau to Everest North Side Advanced Base Camp (6,340 m).",
    intro: "A rare high-altitude expedition trekking up the East Rongbuk Glacier beneath the sheer north face of Mount Everest.",
    guideTitle: "Trekking in Tibet",
    guideParagraphs: [
      "Includes Lhasa cultural acclimatization, Rongbuk Monastery visit, yak support, high-altitude tents, and full Tibetan permit handling.",
    ],
    faqs: [],
  },
  {
    slug: "cultural-tour-and-sightseeing-in-tibet",
    title: "Cultural Tour and Sightseeing in Tibet",
    shortTitle: "Cultural Tour and Sightseeing",
    country: "Tibet",
    countrySlug: "tibet",
    tripCount: 6,
    image: "/images/tibet-potala.jpg",
    lead: "Journey from Kathmandu to Lhasa, Everest North Base Camp, and sacred Mount Kailash & Lake Mansarovar.",
    intro: "Explore Tibet's iconic palaces, ancient monasteries, turquoise plateau lakes, and dramatic Himalayan overland highways.",
    guideTitle: "Cultural Tours in Tibet",
    guideParagraphs: [
      "All itineraries include Tibet Travel Permits, Chinese Group Visa coordination in Kathmandu, Tibetan cultural guides, and acclimatization pacing.",
    ],
    faqs: [],
  },
  {
    slug: "cycling-and-mountain-biking-in-tibet",
    title: "Cycling and Mountain Biking in Tibet",
    shortTitle: "Cycling and Mountain Biking",
    country: "Tibet",
    countrySlug: "tibet",
    tripCount: 1,
    image: "/images/kailash-tibet.jpg",
    lead: "Cycle the legendary Friendship Highway from Lhasa across 5,000 m Tibetan passes to Everest Base Camp and down to Kathmandu.",
    intro: "One of the world's great high-altitude cycling journeys with full support truck, camp/hotel logistics, and Tibetan crew.",
    guideTitle: "Cycling in Tibet",
    guideParagraphs: [
      "Spanning 21 days with gradual elevation gain, this classic route crosses Kamba La, Karo La, and Pang La passes.",
    ],
    faqs: [],
  },
  {
    slug: "nepal-and-tibet",
    title: "Nepal and Tibet Tours",
    shortTitle: "Nepal and Tibet",
    country: "Multi Country",
    countrySlug: "multi-country",
    tripCount: 1,
    image: "/images/tibet-potala.jpg",
    lead: "Pair Kathmandu's UNESCO heritage valleys with Lhasa's Potala Palace and dramatic Himalayan overland crossings.",
    intro: "Experience both sides of the Himalayas in one seamless 15-day cross-border itinerary.",
    guideTitle: "Nepal and Tibet Multi-Country Travel",
    guideParagraphs: [
      "We coordinate all Nepali visas, Tibet Travel Permits, Chinese Group Visas, and flights between Kathmandu and Lhasa.",
    ],
    faqs: [],
  },
  {
    slug: "nepal-and-bhutan",
    title: "Nepal and Bhutan Tours",
    shortTitle: "Nepal and Bhutan",
    country: "Multi Country",
    countrySlug: "multi-country",
    tripCount: 1,
    image: "/images/bhutan-tigers-nest.jpg",
    lead: "Discover Kathmandu, Pokhara, and Chitwan in Nepal alongside Paro, Thimphu, and Punakha in Bhutan.",
    intro: "A 15-day Himalayan cultural immersion combining two unforgettable mountain kingdoms.",
    guideTitle: "Nepal and Bhutan Multi-Country Travel",
    guideParagraphs: [
      "Includes direct mountain flights from Kathmandu to Paro, Bhutan visas and SDF, and dedicated local guides in both countries.",
    ],
    faqs: [],
  },
  {
    slug: "nepal-tibet-and-bhutan",
    title: "Nepal, Tibet and Bhutan Tours",
    shortTitle: "Nepal, Tibet and Bhutan",
    country: "Multi Country",
    countrySlug: "multi-country",
    tripCount: 1,
    image: "/images/hero-ama-dablam.jpg",
    lead: "The ultimate 20-day Himalayan trilogy uniting Nepal, Tibet, and Bhutan in one seamless journey.",
    intro: "Witness Kathmandu's medieval squares, Lhasa's sacred monasteries, and Bhutan's Tiger's Nest Monastery in a single epic trip.",
    guideTitle: "Three-Kingdom Himalayan Journey",
    guideParagraphs: [
      "Coordinated end to end by our Kathmandu operations desk with vetted local teams in Lhasa and Paro.",
    ],
    faqs: [],
  },
];

export const REGIONS: RegionPageData[] = [
  {
    slug: "everest-region",
    name: "Everest Region",
    title: "Everest Region Treks",
    country: "Nepal",
    parentActivitySlug: "trekking-in-nepal",
    tripCount: 27,
    excerpt: "Sherpa villages, glacial valleys, turquoise Gokyo Lakes, and the iconic trails beneath Mt. Everest (8,848.86 m).",
    lead: "Walk in the footsteps of mountaineering legends through Sagarmatha National Park, Namche Bazaar, Tengboche Monastery, and Kala Patthar.",
    intro:
      "The Khumbu (Everest) Region offers the widest variety of Himalayan trekking in Nepal — from 8-day helicopter-assisted panoramas and luxury lodge journeys to classic 14-day Everest Base Camp, Gokyo Lakes, Three High Passes, and 6,000 m peak climbs.",
    image: "/images/ebc-trek.jpg",
    guideParagraphs: [
      "Most treks begin with a scenic mountain flight to Lukla (or helicopter charter / overland road-head option via Salleri/Jiri), climbing steadily along the Dudh Koshi River with structured acclimatization in Namche Bazaar and Dingboche.",
      "Spring (March–May) and Autumn (September–November) provide optimal visibility and flight reliability.",
    ],
    faqs: [
      {
        question: "How many days does an Everest Region trek take?",
        answer:
          "Itineraries range from 7–9 days (Everest View Heli / Everest Panorama) to 14 days (classic EBC) and 17–23 days (Gokyo to EBC, Three Passes, and Island Peak).",
      },
    ],
  },
  {
    slug: "annapurna-region",
    name: "Annapurna Region",
    title: "Annapurna Region Treks",
    country: "Nepal",
    parentActivitySlug: "trekking-in-nepal",
    tripCount: 13,
    excerpt: "Lush rhododendron forests, Gurung & Thakali villages, Annapurna Sanctuary, and the dramatic Thorong La Pass (5,416 m).",
    lead: "Nepal's most diverse trekking region, spanning subtropical terraced valleys to high-altitude amphitheaters surrounded by 8,000 m giants.",
    intro:
      "Accessible from lakeside Pokhara without mountain flights, the Annapurna Conservation Area hosts iconic routes including Annapurna Base Camp, Annapurna Circuit, Mardi Himal, Khopra Danda, and Ghorepani Poon Hill.",
    image: "/images/abc-trek.jpg",
    guideParagraphs: [
      "Annapurna offers unmatched trail variety, comfortable family-run teahouses, and options for every schedule from 9 to 21 days.",
    ],
    faqs: [
      {
        question: "Which Annapurna trek is best for beginners?",
        answer:
          "Ghorepani Poon Hill (9 days) and Mardi Himal (10 days) are fantastic introductory treks with unforgettable sunrise views over Machhapuchhre and Dhaulagiri.",
      },
    ],
  },
  {
    slug: "langtang-region",
    name: "Langtang Region",
    title: "Langtang Region Treks",
    country: "Nepal",
    parentActivitySlug: "trekking-in-nepal",
    tripCount: 4,
    excerpt: "Glacial valleys, sacred Gosainkunda lakes, and warm Tamang hospitality just a scenic drive north of Kathmandu.",
    lead: "Often called the Valley of Glaciers, Langtang delivers soaring Himalayan panoramas and rich Tibetan-influenced Tamang culture without domestic flights.",
    intro:
      "Bordering Tibet directly north of Kathmandu, Langtang National Park features rewarding routes including Langtang Valley (10 days), Langtang Helambu (17 days), Ganja La Pass, and Yala Peak Climbing.",
    image: "/images/langtang-ridge.jpg",
    guideParagraphs: [
      "Reaching Kyanjin Gompa (3,870 m) and hiking Kyanjin Ri or Tserko Ri offers expansive 360-degree views of Langtang Lirung and surrounding glaciers.",
    ],
    faqs: [],
  },
  {
    slug: "manaslu-region",
    name: "Manaslu Region",
    title: "Manaslu Region Treks",
    country: "Nepal",
    parentActivitySlug: "trekking-in-nepal",
    tripCount: 3,
    excerpt: "Untouched restricted-area trails circling Mt. Manaslu (8,163 m), sacred Tsum Valley, and dramatic Larkya La Pass (5,160 m).",
    lead: "Widely celebrated as Nepal's finest off-the-beaten-path teahouse circuit, blending dramatic river gorges with authentic Tibetan-border villages.",
    intro:
      "Circling the world's eighth-highest mountain, the Manaslu Circuit and neighboring Tsum Valley preserve traditional monasteries, mani walls, and tranquil trails far quieter than Everest or Annapurna.",
    image: "/images/manaslu-trek.jpg",
    guideParagraphs: [
      "Because Manaslu is a Restricted Area, trekking requires a licensed local guide, minimum two trekkers (which Himalaya Trekking Team pairs on group departures), and Special Restricted Area Permits.",
    ],
    faqs: [],
  },
  {
    slug: "mustang-region",
    name: "Mustang Region",
    title: "Mustang Region Treks",
    country: "Nepal",
    parentActivitySlug: "trekking-in-nepal",
    tripCount: 3,
    excerpt: "Rain-shadow desert canyons, ochre cliffs, sky caves, and the walled medieval kingdom of Lo Manthang.",
    lead: "Step into the former Kingdom of Lo — a trans-Himalayan cultural treasure that remains dry and trekable even during Nepal's summer monsoon.",
    intro:
      "Upper Mustang sits behind the Annapurna and Dhaulagiri massifs, preserving Tibetan Buddhist monasteries, wind-sculpted canyons, and the colorful Tiji Festival.",
    image: "/images/manaslu-trek.jpg",
    guideParagraphs: [
      "Available as Drive & Trek journeys, Upper Mustang Tiji Festival tours, or mountain biking expeditions.",
    ],
    faqs: [],
  },
  {
    slug: "dhaulagiri-region",
    name: "Dhaulagiri Region",
    title: "Dhaulagiri Region Treks",
    country: "Nepal",
    parentActivitySlug: "trekking-in-nepal",
    tripCount: 1,
    excerpt: "True wilderness camping around Mt. Dhaulagiri (8,167 m) across French Pass (5,360 m) and Dhampus Pass.",
    lead: "A demanding expedition-style circuit for seasoned trekkers seeking remote glaciers, Hidden Valley camps, and towering 8,000 m walls.",
    intro:
      "Fully supported with experienced guides, camp cooks, and porters, the 20-day Dhaulagiri Circuit is one of Nepal's ultimate wilderness challenges.",
    image: "/images/peak-climbing.jpg",
    guideParagraphs: [
      "Requires strong trekking fitness, winter camp readiness, and prior high-altitude experience.",
    ],
    faqs: [],
  },
  {
    slug: "dolpo-region",
    name: "Dolpo Region",
    title: "Dolpo Region Treks",
    country: "Nepal",
    parentActivitySlug: "trekking-in-nepal",
    tripCount: 1,
    excerpt: "Turquoise Phoksundo Lake, ancient Bon monasteries, and wild trans-Himalayan passes in far-western Nepal.",
    lead: "Explore Nepal's largest and least-visited national park on the epic 25-day Upper Dolpo expedition.",
    intro:
      "Immortalized in Peter Matthiessen's The Snow Leopard, Upper Dolpo rewards intrepid trekkers with pristine alpine lakes, ancient Shey Gompa, and timeless Tibetan culture.",
    image: "/images/manaslu-trek.jpg",
    guideParagraphs: [
      "Operates as a full camping expedition with restricted-area permits and experienced wilderness staff.",
    ],
    faqs: [],
  },
  {
    slug: "kanchenjunga-region",
    name: "Kanchenjunga Region",
    title: "Kanchenjunga Region Treks",
    country: "Nepal",
    parentActivitySlug: "trekking-in-nepal",
    tripCount: 1,
    excerpt: "Remote eastern Himalayan trails reaching both North and South Base Camps of Mt. Kanchenjunga (8,586 m).",
    lead: "Trek to the foot of the world's third-highest mountain through biodiverse rhododendron forests and traditional Rai and Limbu villages.",
    intro:
      "Our 22-day Kanchenjunga Base Camp Trek links Pangpema (North) and Oktang (South) across dramatic high passes in Nepal's far east.",
    image: "/images/peak-climbing.jpg",
    guideParagraphs: [
      "Requires Restricted Area Permits and Kanchenjunga Conservation Area entry arranged by Himalaya Trekking Team.",
    ],
    faqs: [],
  },
  {
    slug: "kathmandu-valley",
    name: "Kathmandu Valley",
    title: "Kathmandu Valley Treks & Hikes",
    country: "Nepal",
    parentActivitySlug: "trekking-in-nepal",
    tripCount: 3,
    excerpt: "Short hill-rim trails, Shivapuri forest walks, Nagarkot sunrises, and UNESCO valley heritage right outside Kathmandu.",
    lead: "Experience authentic village paths, mountain views, and ancient valley temples within hours of Kathmandu.",
    intro:
      "Ideal for travelers with a few spare days or families seeking gentle hikes such as Shivapuri-Chisapani (4 days), Jamacho Day Hike, and Kathmandu Valley Rim Biking.",
    image: "/images/kathmandu-heritage.jpg",
    guideParagraphs: [
      "Accessible year-round with mild temperatures and sweeping Langtang and Jugal Himal views on clear mornings.",
    ],
    faqs: [],
  },
];
