export interface MegaMenuTab {
  tabName: string;
  viewAllText?: string;
  viewAllHref?: string;
  trips: { text: string; href: string }[];
}

export interface MegaMenuColumn {
  heading: string;
  links: { text: string; href: string }[];
}

export type MegaMenuItem =
  | {
      key: string;
      label: string;
      type: "tabbed";
      destHeading: string;
      destHref?: string;
      tabs: MegaMenuTab[];
    }
  | {
      key: string;
      label: string;
      type: "columns";
      cols: MegaMenuColumn[];
    };

export const HEADER_MENUS: MegaMenuItem[] = [
  {
    key: "nepal",
    label: "Nepal",
    type: "tabbed",
    destHeading: "NEPAL",
    destHref: "/nepal/",
    tabs: [
      {
        tabName: "Trekking in Nepal",
        viewAllText: "View all 33 trips",
        viewAllHref: "/trekking-in-nepal/",
        trips: [
          { text: "Everest View Heli Trek - 8 Days", href: "/trip/everest-view-heli-trek/" },
          { text: "Everest Panorama Trek - 9 Days", href: "/trip/everest-panorama-trek/" },
          { text: "Everest Base Camp Trek with Helicopter Return - 12 Days", href: "/trip/ebc-trek-with-helicopter-return/" },
          { text: "Everest Base Camp Trek - 14 Days", href: "/trip/everest-base-camp-trek/" },
          { text: "Gokyo Lake Trek - 13 Days", href: "/trip/gokyo-lake-trek/" },
          { text: "Gokyo and Renjo La Pass Trek - 14 Days", href: "/trip/gokyo-and-renjo-la-pass-trek/" },
          { text: "Gokyo to Everest Base Camp Trek - 17 Days", href: "/trip/gokyo-to-everest-base-camp-trek/" },
          { text: "Gokyo to Everest Base Camp Trek with Heli Return - 15 Days", href: "/trip/gokyo-to-everest-base-camp-trek-with-heli-return/" },
          { text: "Everest Base Camp Trek without Lukla Flight - 17 Days", href: "/trip/everest-base-camp-trek-without-lukla-flight/" },
          { text: "Everest Base Camp with Island Peak - 19 Days", href: "/trip/everest-base-camp-with-island-peak/" },
          { text: "Everest Three Passes Trek - 20 Days", href: "/trip/everest-three-passes-trek/" },
          { text: "Everest High Passes and Island Peak - 23 Days", href: "/trip/everest-high-passes-and-island-peak/" },
          { text: "Classical Everest Base Camp Trek - 21 Days", href: "/trip/classical-everest-base-camp-trek/" },
          { text: "Langtang Valley Trek - 10 Days", href: "/trip/langtang-valley-trek/" },
          { text: "Langtang Helambu Trek - 17 Days", href: "/trip/langtang-helambu-trek/" },
          { text: "Langtang Valley Ganja La Pass Trek - 14 Days", href: "/trip/langtang-valley-ganja-la-pass-trek/" },
          { text: "Ghorepani Poon Hill Trek - 9 Days", href: "/trip/ghorepani-poon-hill-trek/" },
          { text: "Mardi Himal Trek - 10 Days", href: "/trip/mardi-himal-trek/" },
          { text: "Khopra Danda Trek - 11 Days", href: "/trip/khopra-danda-trek/" },
          { text: "Annapurna Base Camp Trek - 12 Days", href: "/trip/annapurna-base-camp-trek/" },
          { text: "Short Annapurna Base Camp Trek - 10 Days", href: "/trip/short-annapurna-base-camp-trek/" },
          { text: "Annapurna Circuit Trek - 13 Days", href: "/trip/annapurna-circuit-trek/" },
          { text: "Annapurna Circuit with Tilicho Lake Trek - 17 Days", href: "/trip/annapurna-circuit-with-tilicho-lake-trek/" },
          { text: "Nar Phu Valley Trek with Annapurna Circuit - 17 Days", href: "/trip/nar-phu-valley-trek-with-annapurna-circuit/" },
          { text: "Himalayan Highlights - 13 Days", href: "/trip/himalayan-highlights/" },
          { text: "Manaslu Circuit Trek - 15 Days", href: "/trip/manaslu-circuit-trek/" },
          { text: "Tsum Valley Trek - 16 Days", href: "/trip/tsum-valley-trek/" },
          { text: "Manaslu Tsum Valley Trek - 21 Days", href: "/trip/manaslu-tsum-valley-trek/" },
          { text: "Upper Mustang Trek (Drive & Trek) - 15 Days", href: "/trip/upper-mustang-trek/" },
          { text: "Dhaulagiri Circuit Trek - 20 Days", href: "/trip/dhaulagiri-circuit-trek/" },
          { text: "Upper Dolpo Trek - 25 Days", href: "/trip/upper-dolpo-trek/" },
          { text: "Kanchenjunga Base Camp Trek - 22 Days", href: "/trip/kanchenjunga-base-camp-trek/" },
          { text: "Shivapuri-Chisapani Trek - 4 Days", href: "/trip/shivapuri-chisapani-trek/" },
        ],
      },
      {
        tabName: "Climbing and Expedition",
        viewAllText: "View all 7 trips",
        viewAllHref: "/climbing-and-expedition-in-nepal/",
        trips: [
          { text: "Yala Peak Climbing - 13 Days", href: "/trip/yala-peak-climbing/" },
          { text: "Island Peak Climbing - 15 Days", href: "/trip/island-peak-climbing/" },
          { text: "Mera Peak Climbing - 19 Days", href: "/trip/mera-peak-climbing/" },
          { text: "Everest Base Camp and Lobuche East - 18 Days", href: "/trip/everest-base-camp-and-lobuche-east/" },
          { text: "Tent Peak Climbing with Annapurna Base Camp - 18 Days", href: "/trip/annapurna-base-camp-and-tent-peak/" },
          { text: "Pisang Peak and Thorong La Pass - 21 Days", href: "/trip/pisang-peak-thorung-la-pass/" },
          { text: "Ama Dablam Expedition - 29 Days", href: "/trip/ama-dablam-expedition/" },
        ],
      },
      {
        tabName: "Luxury Treks",
        viewAllText: "View all 7 trips",
        viewAllHref: "/luxury-treks-in-nepal/",
        trips: [
          { text: "Luxury Everest View Heli Trek - 7 Days", href: "/trip/luxury-everest-view-heli-trek/" },
          { text: "Annapurna in Luxury - 9 Days", href: "/trip/annapurna-in-luxury/" },
          { text: "VIP Everest Base Camp Trek - 10 Days", href: "/trip/vvip-everest-base-camp-trek/" },
          { text: "Everest View Luxury Trek - 11 Days", href: "/trip/everest-view-luxury-trek/" },
          { text: "Everest Base Camp Luxury Trek - 14 Days", href: "/trip/everest-base-camp-luxury-trek/" },
          { text: "Luxury Everest Base Camp Trek with Helicopter Return - 11 Days", href: "/trip/luxury-everest-base-camp-trek-with-helicopter-return/" },
          { text: "Mt Everest Base Camp to Gokyo Trek - 19 Days", href: "/trip/mt-everest-base-camp-to-gokyo-trek/" },
        ],
      },
      {
        tabName: "Cultural Tour and Sightseeing",
        viewAllText: "View all 12 trips",
        viewAllHref: "/cultural-tour-sightseeing-in-nepal/",
        trips: [
          { text: "Kathmandu Heritage Tour - 2 Days", href: "/trip/kathmandu-heritage-tour/" },
          { text: "Glimpses of Kathmandu & Nagarkot - 5 Days", href: "/trip/glimpses-of-kathmandu-nagarkot/" },
          { text: "Kathmandu and Pokhara Unveiled - 5 Days", href: "/trip/kathmandu-and-pokhara-unveiled/" },
          { text: "Discover Kathmandu - 5 Days", href: "/trip/discover-kathmandu/" },
          { text: "Glimpse of Nepal - 8 Days", href: "/trip/glimpse-of-nepal/" },
          { text: "Nepal Heritage Tour - 10 Days", href: "/trip/nepal-heritage-tour/" },
          { text: "Nepal Adventure Tour - 11 Days", href: "/trip/nepal-adventure-tour/" },
          { text: "Nepal Multi Sports Adventure - 11 Days", href: "/trip/nepal-multi-sports-adventure/" },
          { text: "Nepal Vista - 10 Days", href: "/trip/nepal-vista/" },
          { text: "Nepal Highlights - 14 Days", href: "/trip/nepal-highlights/" },
          { text: "Experience Nepal - 15 Days", href: "/trip/experience-nepal/" },
          { text: "Upper Mustang Tiji Festival Tour 2027 - 14 Days", href: "/trip/upper-mustang-tiji-festival-tour/" },
        ],
      },
      {
        tabName: "Cycling and Mountain Biking",
        viewAllText: "View all 4 trips",
        viewAllHref: "/mountain-biking-in-nepal/",
        trips: [
          { text: "One Day Biking Trip – Kathmandu - 1 Day", href: "/trip/one-day-biking-trip-kathmandu/" },
          { text: "Annapurna Circuit Biking - 14 Days", href: "/trip/annapurna-circuit-biking/" },
          { text: "Upper Mustang Biking - 16 Days", href: "/trip/upper-mustang-biking/" },
          { text: "Kathmandu Valley Rim Biking - 8 Days", href: "/trip/kathmandu-valley-rim-biking/" },
        ],
      },
      {
        tabName: "Luxury Tours",
        viewAllText: "View all 4 trips",
        viewAllHref: "/luxury-tours-in-nepal/",
        trips: [
          { text: "Kathmandu Luxury Tour - 3 Days", href: "/trip/kathmandu-luxury-tour/" },
          { text: "Kathmandu and Pokhara Luxury Tour - 5 Days", href: "/trip/kathmandu-and-pokhara-luxury-tour/" },
          { text: "Nepal Multi Sport Luxury Adventure - 11 Days", href: "/trip/nepal-multi-sport-luxury-adventure/" },
          { text: "Best of Nepal - 14 Days", href: "/trip/best-of-nepal/" },
        ],
      },
      {
        tabName: "Day Trips",
        viewAllText: "View all 12 trips",
        viewAllHref: "/day-trips-in-nepal/",
        trips: [
          { text: "Day Tour to UNESCO Heritage Sites - 1 Day", href: "/trip/day-tour-to-unesco-heritage-sites/" },
          { text: "Kathmandu Uncovered with Nagarkot - 1 Day", href: "/trip/kathmandu-uncovered-with-nagarkot/" },
          { text: "Scenic Mountain Flight (Everest Flight) - 1 Day", href: "/trip/scenic-mountain-flight-everest-flight/" },
          { text: "Everest Base Camp Helicopter Tour - 1 Day", href: "/trip/everest-base-camp-helicopter-tour/" },
          { text: "One Day Biking Trip – Kathmandu - 1 Day", href: "/trip/one-day-biking-trip-kathmandu/" },
          { text: "Pokhara and Annapurna Heli Sightseeing - 1 Day", href: "/trip/pokhara-and-annapurna-heli-sightseeing/" },
          { text: "Jamacho Day Hike - 1 Day", href: "/trip/jamacho-day-hike-one-day-hiking-trip/" },
          { text: "Ultra Light Flight - 1 Day", href: "/trip/ultra-light-flight/" },
          { text: "Everest Base Camp Heli Tour with Gokyo Extension - 1 Day", href: "/trip/everest-base-camp-heli-tour-with-gokyo-extension/" },
          { text: "Paragliding in Nepal (Pokhara) - 1 Day", href: "/trip/paragliding-in-nepal-pokhara/" },
          { text: "Langtang Heli Sightseeing - 1 Day", href: "/trip/langtang-heli-sightseeing/" },
          { text: "Trishuli River Rafting - 1 Day", href: "/trip/trishuli-river-rafting/" },
        ],
      },
      {
        tabName: "Multi Country Tours",
        viewAllText: "View all 3 trips",
        viewAllHref: "/multi-country/",
        trips: [
          { text: "Nepal and Tibet - 15 Days", href: "/trip/nepal-and-tibet/" },
          { text: "Nepal and Bhutan - 15 Days", href: "/trip/nepal-and-bhutan/" },
          { text: "Nepal, Tibet and Bhutan - 20 Days", href: "/trip/nepal-tibet-and-bhutan/" },
        ],
      },
      {
        tabName: "Voluntourism Trips",
        viewAllText: "View all 2 trips",
        viewAllHref: "/voluntourism-in-nepal/",
        trips: [
          { text: "Arupokhari School Volunteer Program - 14 Days", href: "/trip/arupokhari-school-volunteer-program/" },
          { text: "Rebuild Home Volunteer Program - 9 Days", href: "/trip/rebuild-home-volunteer-program/" },
        ],
      },
      {
        tabName: "Extend Your Trip",
        viewAllText: "View all 8 trips",
        viewAllHref: "/extend-your-trip-in-nepal/",
        trips: [
          { text: "Bardiya Jungle Safari - 4 Days", href: "/trip/bardia-jungle-safari/" },
          { text: "Chitwan Jungle Safari - 3 Days", href: "/trip/chitwan-jungle-safari/" },
          { text: "One Day Biking Trip – Kathmandu - 1 Day", href: "/trip/one-day-biking-trip-kathmandu/" },
          { text: "Trishuli River Rafting - 1 Day", href: "/trip/trishuli-river-rafting/" },
          { text: "Paragliding in Nepal (Pokhara) - 1 Day", href: "/trip/paragliding-in-nepal-pokhara/" },
          { text: "Ultra Light Flight - 1 Day", href: "/trip/ultra-light-flight/" },
          { text: "Scenic Mountain Flight (Everest Flight) - 1 Day", href: "/trip/scenic-mountain-flight-everest-flight/" },
          { text: "Day Tour to UNESCO Heritage Sites - 1 Day", href: "/trip/day-tour-to-unesco-heritage-sites/" },
        ],
      },
    ],
  },
  {
    key: "bhutan",
    label: "Bhutan",
    type: "tabbed",
    destHeading: "BHUTAN",
    destHref: "/bhutan/",
    tabs: [
      {
        tabName: "Cultural Tour and Sightseeing",
        viewAllText: "View all 4 trips",
        viewAllHref: "/cultural-tour-and-sightseeing-in-bhutan/",
        trips: [
          { text: "Bhutan Vistas Tour - 5 Days", href: "/trip/bhutan-vistas-tour/" },
          { text: "Bhutan Cultural Tour - 10 Days", href: "/trip/cultural-heartland-tour/" },
          { text: "Hidden Valley - 11 Days", href: "/trip/hidden-valley/" },
          { text: "Bhutan Multi Sports Tour - 11 Days", href: "/trip/bhutan-multi-sports-tour/" },
        ],
      },
      {
        tabName: "Trekking in Bhutan",
        viewAllText: "View all 3 trips",
        viewAllHref: "/trekking-in-bhutan/",
        trips: [
          { text: "Druk Path Trek - 8 Days", href: "/trip/druk-path-trek/" },
          { text: "Jumolhari Trek - 12 Days", href: "/trip/chomalhari-trek/" },
          { text: "Laya Gasa Trek - 18 Days", href: "/trip/laya-ghasa-trek/" },
        ],
      },
      {
        tabName: "Festival Tours",
        viewAllText: "View all 7 trips",
        viewAllHref: "/festival-tours-in-bhutan/",
        trips: [
          { text: "Paro Tshechu Festival - 8 Days", href: "/trip/paro-tshechu-festival/" },
          { text: "Punakha Tsechu - 9 Days", href: "/trip/punakha-tsechu/" },
          { text: "Trongsa Lhuntse Tshechu - 11 Days", href: "/trip/trongsa-lhuntse-tshechu/" },
          { text: "Mongar and Trashigang - 16 Days", href: "/trip/mongar-and-trashigang/" },
          { text: "Bumthang Tangbi - 11 Days", href: "/trip/bumthang-tangbi/" },
          { text: "Bhutan Ura Yakchoe - 12 Days", href: "/trip/bhutan-ura-yakchoe/" },
          { text: "Tamshingphala Choepa - 12 Days", href: "/trip/tamshingphala-choepa/" },
        ],
      },
      {
        tabName: "Cycling and Mountain Biking",
        viewAllText: "View all 1 trips",
        viewAllHref: "/cycling-and-mountain-biking-in-bhutan/",
        trips: [{ text: "Bhutan Biking - 8 Days", href: "/trip/bhutan-biking/" }],
      },
      {
        tabName: "Motorcycling",
        viewAllText: "View all 1 trips",
        viewAllHref: "/motorcycling-in-bhutan/",
        trips: [{ text: "Bhutan Motorcycle Tour - 12 Days", href: "/trip/bhutan-motorcycle-tour/" }],
      },
    ],
  },
  {
    key: "tibet",
    label: "Tibet",
    type: "tabbed",
    destHeading: "TIBET",
    destHref: "/tibet/",
    tabs: [
      {
        tabName: "Cultural Tour and Sightseeing",
        viewAllText: "View all 5 trips",
        viewAllHref: "/cultural-tour-and-sightseeing-in-tibet/",
        trips: [
          { text: "Lhasa Tour from Kathmandu - 10 Days", href: "/trip/lhasa-tour-from-kathmandu/" },
          { text: "Lhasa Overland Tour from Kathmandu - 13 Days", href: "/trip/lhasa-overland-tour-from-kathmandu/" },
          { text: "Kathmandu to Lhasa Overland Tour with EBC - 15 Days", href: "/trip/kathmandu-to-lhasa-overland-tour-with-ebc/" },
          { text: "Tibet Tour with Everest Base Camp via Lhasa - 15 Days", href: "/trip/tibet-tour-with-everest-base-camp-via-lhasa/" },
          { text: "Kailash Mansarovar Yatra - 16 Days", href: "/trip/kailash-mansarovar-yatra/" },
        ],
      },
      {
        tabName: "Trekking in Tibet",
        viewAllText: "View all 1 trips",
        viewAllHref: "/trekking-in-tibet/",
        trips: [
          { text: "Tibet Advance Everest Base Camp - 21 Days", href: "/trip/tibet-advance-everest-base-camp/" },
        ],
      },
      {
        tabName: "Cycling and Mountain Biking",
        viewAllText: "View all 1 trips",
        viewAllHref: "/cycling-and-mountain-biking-in-tibet/",
        trips: [
          { text: "Everest Base Camp Biking Tour - 21 Days", href: "/trip/everest-base-camp-biking-tour/" },
        ],
      },
    ],
  },
  {
    key: "nepal-treks",
    label: "Nepal Treks",
    type: "tabbed",
    destHeading: "NEPAL TREKS",
    tabs: [
      {
        tabName: "Everest Region",
        viewAllText: "View all 17 trips",
        viewAllHref: "/everest-region/",
        trips: [
          { text: "Everest Base Camp Trek - 14 Days", href: "/trip/everest-base-camp-trek/" },
          { text: "Everest Base Camp Trek with Helicopter Return - 12 Days", href: "/trip/ebc-trek-with-helicopter-return/" },
          { text: "Everest Base Camp Luxury Trek - 14 Days", href: "/trip/everest-base-camp-luxury-trek/" },
          { text: "Gokyo to Everest Base Camp Trek - 17 Days", href: "/trip/gokyo-to-everest-base-camp-trek/" },
          { text: "Gokyo Lake Trek - 13 Days", href: "/trip/gokyo-lake-trek/" },
          { text: "Everest Base Camp with Island Peak - 19 Days", href: "/trip/everest-base-camp-with-island-peak/" },
          { text: "Everest Three Passes Trek - 20 Days", href: "/trip/everest-three-passes-trek/" },
          { text: "Everest Panorama Trek - 9 Days", href: "/trip/everest-panorama-trek/" },
          { text: "Everest View Heli Trek - 8 Days", href: "/trip/everest-view-heli-trek/" },
          { text: "Luxury Everest Base Camp Trek with Helicopter Return - 11 Days", href: "/trip/luxury-everest-base-camp-trek-with-helicopter-return/" },
          { text: "VIP Everest Base Camp Trek - 10 Days", href: "/trip/vvip-everest-base-camp-trek/" },
          { text: "Gokyo and Renjo La Pass Trek - 14 Days", href: "/trip/gokyo-and-renjo-la-pass-trek/" },
          { text: "Everest Base Camp Trek without Lukla Flight - 17 Days", href: "/trip/everest-base-camp-trek-without-lukla-flight/" },
          { text: "Mt Everest Base Camp to Gokyo Trek - 19 Days", href: "/trip/mt-everest-base-camp-to-gokyo-trek/" },
          { text: "Gokyo to Everest Base Camp Trek with Heli Return - 15 Days", href: "/trip/gokyo-to-everest-base-camp-trek-with-heli-return/" },
          { text: "Classical Everest Base Camp Trek - 21 Days", href: "/trip/classical-everest-base-camp-trek/" },
          { text: "Everest Base Camp Trek with Mani Rimdu Festival 2027 - 16 Days", href: "/trip/everest-base-camp-trek-with-mani-rimdu-festival/" },
        ],
      },
      {
        tabName: "Annapurna Region",
        viewAllText: "View all 9 trips",
        viewAllHref: "/annapurna-region/",
        trips: [
          { text: "Ghorepani Poon Hill Trek - 9 Days", href: "/trip/ghorepani-poon-hill-trek/" },
          { text: "Mardi Himal Trek - 10 Days", href: "/trip/mardi-himal-trek/" },
          { text: "Khopra Danda Trek - 11 Days", href: "/trip/khopra-danda-trek/" },
          { text: "Annapurna Base Camp Trek - 12 Days", href: "/trip/annapurna-base-camp-trek/" },
          { text: "Short Annapurna Base Camp Trek - 10 Days", href: "/trip/short-annapurna-base-camp-trek/" },
          { text: "Annapurna Circuit Trek - 13 Days", href: "/trip/annapurna-circuit-trek/" },
          { text: "Annapurna Circuit with Tilicho Lake Trek - 17 Days", href: "/trip/annapurna-circuit-with-tilicho-lake-trek/" },
          { text: "Nar Phu Valley Trek with Annapurna Circuit - 17 Days", href: "/trip/nar-phu-valley-trek-with-annapurna-circuit/" },
          { text: "Annapurna in Luxury - 9 Days", href: "/trip/annapurna-in-luxury/" },
        ],
      },
      {
        tabName: "Langtang Region",
        viewAllText: "View all 3 trips",
        viewAllHref: "/langtang-region/",
        trips: [
          { text: "Langtang Valley Trek - 10 Days", href: "/trip/langtang-valley-trek/" },
          { text: "Langtang Helambu Trek - 17 Days", href: "/trip/langtang-helambu-trek/" },
          { text: "Langtang Valley Ganja La Pass Trek - 14 Days", href: "/trip/langtang-valley-ganja-la-pass-trek/" },
        ],
      },
      {
        tabName: "Manaslu Region",
        viewAllText: "View all 3 trips",
        viewAllHref: "/manaslu-region/",
        trips: [
          { text: "Manaslu Circuit Trek - 15 Days", href: "/trip/manaslu-circuit-trek/" },
          { text: "Tsum Valley Trek - 16 Days", href: "/trip/tsum-valley-trek/" },
          { text: "Manaslu Tsum Valley Trek - 21 Days", href: "/trip/manaslu-tsum-valley-trek/" },
        ],
      },
      {
        tabName: "Heli Treks",
        trips: [
          { text: "Everest View Heli Trek - 8 Days", href: "/trip/everest-view-heli-trek/" },
          { text: "Everest Base Camp Heli Trek - 11 Days", href: "/trip/everest-base-camp-heli-trek/" },
          { text: "Everest Base Camp Trek with Helicopter Return - 12 Days", href: "/trip/ebc-trek-with-helicopter-return/" },
          { text: "Luxury Everest Base Camp Trek with Helicopter Return - 11 Days", href: "/trip/luxury-everest-base-camp-trek-with-helicopter-return/" },
          { text: "Gokyo to Everest Base Camp Trek with Heli Return - 15 Days", href: "/trip/gokyo-to-everest-base-camp-trek-with-heli-return/" },
          { text: "Annapurna Base Camp Trek with Helicopter Return - 11 Days", href: "/trip/annapurna-base-camp-trek-with-helicopter-return/" },
        ],
      },
      {
        tabName: "Off the Beaten Path Treks",
        trips: [
          { text: "Upper Mustang Trek (Drive & Trek) - 15 Days", href: "/trip/upper-mustang-trek/" },
          { text: "Upper Mustang Tiji Festival Tour 2027 - 14 Days", href: "/trip/upper-mustang-tiji-festival-tour/" },
          { text: "Dhaulagiri Circuit Trek - 20 Days", href: "/trip/dhaulagiri-circuit-trek/" },
          { text: "Upper Dolpo Trek - 25 Days", href: "/trip/upper-dolpo-trek/" },
          { text: "Kanchenjunga Base Camp Trek - 22 Days", href: "/trip/kanchenjunga-base-camp-trek/" },
        ],
      },
    ],
  },
  {
    key: "about-us",
    label: "About Us",
    type: "columns",
    cols: [
      {
        heading: "ABOUT",
        links: [
          { text: "About Us", href: "/about-us/" },
          { text: "Meet Our Team", href: "/team/" },
          { text: "Meet Our Founder", href: "/team/prem-k-khatry/" },
          { text: "Why Choose Us?", href: "/why-ace/" },
          { text: "Our Fleets", href: "/our-fleets/" },
        ],
      },
      {
        heading: "TRUST",
        links: [
          { text: "Book with Confidence", href: "/book-with-confidence/" },
          { text: "Awards and Achievements", href: "/awards/" },
          { text: "Our Affiliations", href: "/affiliations/" },
          { text: "Legal Documents", href: "/legal-documents/" },
          { text: "Responsible Travel", href: "/responsible-travel/" },
          { text: "Customer Reviews", href: "/reviews/" },
          { text: "Video Reviews", href: "/video-reviews/" },
        ],
      },
      {
        heading: "RESOURCES",
        links: [
          { text: "Blog", href: "/blog/" },
          { text: "Sign Up for Newsletter", href: "/newsletter/" },
          { text: "Terms and Conditions", href: "/terms-and-conditions/" },
          { text: "Sustainability Policy", href: "/sustainability-policy/" },
        ],
      },
      {
        heading: "CONTACT",
        links: [
          { text: "Contact Us", href: "/contact-us/" },
          { text: "Partner with Us", href: "/partner-with-ace/" },
        ],
      },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: "Destinations",
    links: [
      { text: "Nepal", href: "/nepal/" },
      { text: "Bhutan", href: "/bhutan/" },
      { text: "Tibet", href: "/tibet/" },
      { text: "Multi Country", href: "/multi-country/" },
    ],
  },
  {
    heading: "Main Activities",
    links: [
      { text: "Trekking in Nepal", href: "/trekking-in-nepal/" },
      { text: "Luxury Treks in Nepal", href: "/luxury-treks-in-nepal/" },
      { text: "Climbing and Expedition in Nepal", href: "/climbing-and-expedition-in-nepal/" },
      { text: "Mountain Biking in Nepal", href: "/mountain-biking-in-nepal/" },
    ],
  },
  {
    heading: "Company",
    links: [
      { text: "About Us", href: "/about-us/" },
      { text: "Meet Our Team", href: "/team/" },
      { text: "19 Reasons to Trek With Us", href: "/why-ace/" },
      { text: "Awards and Achievements", href: "/awards/" },
      { text: "Contact Us", href: "/contact-us/" },
      { text: "Mission Statement", href: "/mission-statement/" },
    ],
  },
  {
    heading: "Useful Links",
    links: [
      { text: "Blog", href: "/blog/" },
      { text: "Terms and Conditions", href: "/terms-and-conditions/" },
      { text: "Sustainability Policy", href: "/sustainability-policy/" },
      { text: "Privacy Policy", href: "/privacy-policy/" },
      { text: "Cookie Policy", href: "/cookie-policy/" },
      { text: "Site Map", href: "/site-map/" },
    ],
  },
];
