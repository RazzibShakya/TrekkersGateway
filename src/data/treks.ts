/**
 * Static trek catalogue. No database yet — this module is the single
 * source of truth for trek content consumed by both the listing/detail
 * pages and the booking API (which validates bookings against it).
 */

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  elevationM?: number;
  distanceKm?: number;
}

export interface Trek {
  /** URL slug, e.g. "annapurna-circuit" — must be unique, kebab-case. */
  slug: string;
  name: string;
  /** e.g. "Annapurna, Nepal" */
  region: string;
  country: string;
  difficulty: "easy" | "moderate" | "challenging" | "strenuous";
  durationDays: number;
  maxAltitudeM: number;
  pricePerPersonUSD: number;
  groupSize: { min: number; max: number };
  /** e.g. ["Mar-May", "Sep-Nov"] */
  bestSeasons: string[];
  /** 1-2 sentence teaser for cards. */
  summary: string;
  /** Full paragraph(s) for the detail page. */
  description: string;
  highlights: string[];
  /** Day-by-day, length should roughly match durationDays. */
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  /** Gallery images — first entry is the cover/hero image. */
  images: { src: string; alt: string }[];
}

export const treks: Trek[] = [
  {
    slug: "everest-base-camp",
    name: "Everest Base Camp Trek",
    region: "Khumbu, Nepal",
    country: "Nepal",
    difficulty: "challenging",
    durationDays: 14,
    maxAltitudeM: 5545,
    pricePerPersonUSD: 1750,
    groupSize: { min: 2, max: 12 },
    bestSeasons: ["Mar-May", "Sep-Nov"],
    summary:
      "Follow the Khumbu valley through Sherpa villages and rhododendron forest to the foot of Everest, with a dawn climb to Kala Patthar for the classic summit panorama.",
    description:
      "The Everest Base Camp Trek is the benchmark high-altitude teahouse trek: fourteen days from the airstrip at Lukla, through Namche Bazaar's Saturday market, the monastery at Tengboche, and the wind-scoured moraine of the Khumbu Glacier to Base Camp itself. Two built-in acclimatization days keep the ascent honest, and the reward is Kala Patthar at dawn — the closest ground-level view of Everest's summit pyramid anywhere on the trail. You're never far from a hot meal or a bed, but the altitude and the terrain still demand real fitness.",
    highlights: [
      "Sunrise over Everest, Nuptse and Lhotse from Kala Patthar (5,545m)",
      "Sagarmatha National Park's pine forest and Himalayan wildlife",
      "Sherpa culture and Saturday market in Namche Bazaar",
      "Tengboche Monastery with Ama Dablam as a backdrop",
      "Standing at Everest Base Camp on the Khumbu Glacier",
      "Suspension bridges strung high over the Dudh Kosi gorge",
    ],
    itinerary: [
      {
        day: 1,
        title: "Fly Kathmandu to Lukla, trek to Phakding",
        description:
          "A short, dramatic mountain flight into Lukla's sloped airstrip, then an easy afternoon walk down to Phakding along the Dudh Kosi to let your body settle in.",
        elevationM: 2610,
        distanceKm: 8,
      },
      {
        day: 2,
        title: "Phakding to Namche Bazaar",
        description:
          "Cross the Dudh Kosi on high suspension bridges and climb steadily through pine forest into the amphitheatre of Namche Bazaar, the Khumbu's trading hub.",
        elevationM: 3440,
        distanceKm: 11,
      },
      {
        day: 3,
        title: "Acclimatization day in Namche",
        description:
          "A rest day with purpose: hike up to the Everest View Hotel for your first sight of Everest itself, then descend back to Namche to sleep at the lower elevation.",
        elevationM: 3880,
      },
      {
        day: 4,
        title: "Namche to Tengboche",
        description:
          "A rolling trail along the valley wall opens onto Ama Dablam before dropping to the river and climbing hard to Tengboche, home to the Khumbu's most important monastery.",
        elevationM: 3860,
        distanceKm: 10,
      },
      {
        day: 5,
        title: "Tengboche to Dingboche",
        description:
          "Descend through rhododendron and juniper, cross the Imja Khola, and climb into the high, walled fields of Dingboche as the landscape turns properly alpine.",
        elevationM: 4410,
        distanceKm: 12,
      },
      {
        day: 6,
        title: "Acclimatization day in Dingboche",
        description:
          "Climb Nangkartshang Peak's lower ridge for sweeping views of Makalu and the Imja valley before returning to Dingboche to sleep low.",
        elevationM: 5000,
      },
      {
        day: 7,
        title: "Dingboche to Lobuche",
        description:
          "Follow the ridge above the Khumbu Glacier's lateral moraine, passing memorial cairns for climbers lost on Everest, to the small settlement of Lobuche.",
        elevationM: 4940,
        distanceKm: 8,
      },
      {
        day: 8,
        title: "Lobuche to Gorak Shep, on to Everest Base Camp",
        description:
          "Trek the glacial moraine to Gorak Shep, drop your pack, and continue to Everest Base Camp itself before returning to Gorak Shep for the night.",
        elevationM: 5364,
        distanceKm: 13,
      },
      {
        day: 9,
        title: "Kala Patthar sunrise, descend to Pheriche",
        description:
          "A pre-dawn climb to Kala Patthar for the definitive view of Everest's summit, then a long descent back down the valley to Pheriche.",
        elevationM: 5545,
        distanceKm: 15,
      },
      {
        day: 10,
        title: "Pheriche to Namche Bazaar",
        description:
          "Retrace the trail down through Tengboche and Sanasa, with the descent making the thinning air noticeably easier to breathe.",
        elevationM: 3440,
        distanceKm: 16,
      },
      {
        day: 11,
        title: "Namche to Lukla",
        description:
          "A last long descent back through Phakding to Lukla, closing the loop on the trail you started eleven days ago.",
        elevationM: 2860,
        distanceKm: 19,
      },
      {
        day: 12,
        title: "Contingency day in Lukla",
        description:
          "A built-in buffer day to absorb any weather delays to the Lukla flight schedule, which runs on mountain time rather than a fixed clock.",
      },
      {
        day: 13,
        title: "Fly Lukla to Kathmandu",
        description:
          "Morning flight back over the foothills to Kathmandu, with the afternoon free to shower properly and explore the city.",
      },
      {
        day: 14,
        title: "Departure day",
        description:
          "Free morning for last-minute shopping in Thamel or a visit to Swayambhunath before your onward flight home.",
      },
    ],
    inclusions: [
      "Airport transfers and Kathmandu–Lukla–Kathmandu flights",
      "All teahouse accommodation on the trek",
      "Three meals a day while trekking",
      "Licensed English-speaking trekking guide and porters",
      "Sagarmatha National Park permit and TIMS card",
      "First-aid kit and basic oximeter checks",
    ],
    exclusions: [
      "International flights to/from Nepal",
      "Nepal entry visa fee",
      "Travel and evacuation insurance",
      "Alcoholic drinks, showers and device charging on the trail",
      "Personal trekking gear",
      "Tips for guides and porters",
    ],
    images: [
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Prayer flags strung across the trail with Ama Dablam's sharp peak rising behind Tengboche",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Trekkers crossing a high suspension bridge over the Dudh Kosi gorge in the Khumbu valley",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Sunrise light hitting Everest's summit pyramid as seen from Kala Patthar",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Stone cairns and khata scarves at the Everest memorials above Dughla",
      },
    ],
  },
  {
    slug: "annapurna-circuit",
    name: "Annapurna Circuit Trek",
    region: "Annapurna, Nepal",
    country: "Nepal",
    difficulty: "challenging",
    durationDays: 16,
    maxAltitudeM: 5416,
    pricePerPersonUSD: 1550,
    groupSize: { min: 2, max: 14 },
    bestSeasons: ["Mar-May", "Sep-Nov"],
    summary:
      "A classic loop around the Annapurna massif, crossing the Thorong La at 5,416m and dropping into the dry Mustang valley before a sunrise finish at Poon Hill.",
    description:
      "The Annapurna Circuit is the trek that shows you every kind of Himalayan terrain in one loop: subtropical rice terraces, pine forest, high alpine desert, and the wind-blasted rubble of the Thorong La pass. It climbs gradually along the Marsyangdi valley to Manang, crosses the pass into the arid Kali Gandaki gorge and the pilgrimage town of Muktinath, then finishes through the Annapurna foothills to a sunrise viewpoint at Poon Hill. The gradual altitude gain over many days makes it more forgiving on the body than shorter, steeper treks.",
    highlights: [
      "Crossing the Thorong La pass at 5,416m",
      "The stark, dry Mustang landscape around Muktinath",
      "Manang's yak-herding culture and Tibetan-influenced villages",
      "Hot springs at Tatopani after the pass crossing",
      "Sunrise over Dhaulagiri and Annapurna from Poon Hill",
      "Rice terraces and subtropical forest in the lower Marsyangdi valley",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kathmandu to Bhulbhule",
        description:
          "A long, scenic drive along the Trishuli and Marsyangdi rivers to the trailhead village of Bhulbhule, where the circuit officially begins.",
        elevationM: 840,
      },
      {
        day: 2,
        title: "Bhulbhule to Jagat",
        description:
          "Follow the Marsyangdi through terraced farmland and waterfalls, climbing gradually through Bahundanda to the stone-paved village of Jagat.",
        elevationM: 1300,
        distanceKm: 15,
      },
      {
        day: 3,
        title: "Jagat to Dharapani",
        description:
          "The valley narrows into forested gorge country as you enter the Manang district, with the trail gaining altitude steadily toward Dharapani.",
        elevationM: 1960,
        distanceKm: 16,
      },
      {
        day: 4,
        title: "Dharapani to Chame",
        description:
          "Pine and fir forest gives way to your first real views of Annapurna II as the trail climbs to Chame, the district headquarters of Manang.",
        elevationM: 2710,
        distanceKm: 15,
      },
      {
        day: 5,
        title: "Chame to Pisang",
        description:
          "A dramatic stretch past a huge curved rock face, with the Paungda Danda cliff and first glimpses of the Annapurna and Pisang peaks.",
        elevationM: 3200,
        distanceKm: 15,
      },
      {
        day: 6,
        title: "Pisang to Manang (upper route)",
        description:
          "Take the quieter high trail via Ghyaru and Ngawal, with wide-open views across the valley to the Annapurnas, before dropping to Manang.",
        elevationM: 3540,
        distanceKm: 17,
      },
      {
        day: 7,
        title: "Acclimatization day in Manang",
        description:
          "A rest day with an optional hike up to the Gangapurna viewpoint or the ice lake trailhead to aid acclimatization before the push toward the pass.",
      },
      {
        day: 8,
        title: "Manang to Yak Kharka",
        description:
          "A short, deliberately easy day gaining modest altitude through yak pasture, keeping the ascent rate safe ahead of the pass.",
        elevationM: 4020,
        distanceKm: 9,
      },
      {
        day: 9,
        title: "Yak Kharka to Thorong Phedi",
        description:
          "Climb steadily to the base camp for the Thorong La, with the terrain turning to scree and the air noticeably thin.",
        elevationM: 4450,
        distanceKm: 8,
      },
      {
        day: 10,
        title: "Cross Thorong La to Muktinath",
        description:
          "A long pre-dawn start for the circuit's high point at 5,416m, followed by a knee-testing descent into the pilgrimage town of Muktinath.",
        elevationM: 5416,
        distanceKm: 16,
      },
      {
        day: 11,
        title: "Muktinath to Marpha",
        description:
          "Drop into the dry Kali Gandaki gorge through Jomsom's windy streets to Marpha, an apple-growing Thakali village of whitewashed stone houses.",
        elevationM: 2670,
        distanceKm: 18,
      },
      {
        day: 12,
        title: "Marpha to Kalopani",
        description:
          "Follow the wide gravel bed of the Kali Gandaki with Dhaulagiri and Annapurna filling the skyline on either side of the world's deepest gorge.",
        elevationM: 2530,
        distanceKm: 15,
      },
      {
        day: 13,
        title: "Kalopani to Tatopani",
        description:
          "A long descent through pine forest and small villages to Tatopani, where natural hot springs are a welcome reward after the pass.",
        elevationM: 1190,
        distanceKm: 20,
      },
      {
        day: 14,
        title: "Tatopani to Ghorepani",
        description:
          "A steep climb back into rhododendron forest, gaining well over 1,500m through the day to reach the ridge-top village of Ghorepani.",
        elevationM: 2860,
        distanceKm: 15,
      },
      {
        day: 15,
        title: "Poon Hill sunrise, descend to Nayapul, drive to Pokhara",
        description:
          "A pre-dawn climb to Poon Hill for sunrise over the Annapurna and Dhaulagiri ranges, then descend through Ulleri to Nayapul for the drive to Pokhara.",
        elevationM: 3210,
        distanceKm: 12,
      },
      {
        day: 16,
        title: "Pokhara to Kathmandu, departure",
        description:
          "A free morning on Phewa Lake in Pokhara before flying or driving back to Kathmandu for your onward journey.",
      },
    ],
    inclusions: [
      "Ground transport from Kathmandu to the trailhead and back",
      "All teahouse accommodation on the trek",
      "Three meals a day while trekking",
      "Licensed English-speaking trekking guide and porters",
      "Annapurna Conservation Area Permit (ACAP) and TIMS card",
      "One night hotel in Pokhara",
    ],
    exclusions: [
      "International flights to/from Nepal",
      "Nepal entry visa fee",
      "Travel and evacuation insurance",
      "Hot showers and device charging on the trail",
      "Personal trekking gear",
      "Tips for guides and porters",
    ],
    images: [
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Prayer flags along the trail beneath Annapurna's snow ridge near Manang",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Trekkers crossing the wind-scoured scree of the Thorong La pass at dawn",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Whitewashed stone houses of Marpha against the dry Mustang hillside",
      },
    ],
  },
  {
    slug: "kilimanjaro-machame",
    name: "Kilimanjaro — Machame Route",
    region: "Kilimanjaro, Tanzania",
    country: "Tanzania",
    difficulty: "strenuous",
    durationDays: 7,
    maxAltitudeM: 5895,
    pricePerPersonUSD: 2400,
    groupSize: { min: 1, max: 10 },
    bestSeasons: ["Jan-Mar", "Jun-Oct"],
    summary:
      "Africa's highest peak via the scenic 'Whiskey Route', climbing through five distinct climate zones to a sunrise summit at Uhuru Peak, 5,895m.",
    description:
      "The Machame Route is the most popular way up Kilimanjaro for good reason: it's scenic, well-graded for acclimatization compared to the shorter routes, and takes you through rainforest, moorland, alpine desert and finally arctic summit zone in the space of a week. The route climbs high and sleeps low through the Barranco Wall en route to Barafu Camp, then makes a midnight push for Uhuru Peak to catch sunrise over the crater rim before descending the far side of the mountain.",
    highlights: [
      "Sunrise from Uhuru Peak, the roof of Africa at 5,895m",
      "Scrambling the Barranco Wall, the route's signature obstacle",
      "Five climate zones in a week, from rainforest to glacier",
      "Camping beneath Kibo's summit ice fields at Barafu Camp",
      "Panoramic views across the Tanzanian plains from Shira Plateau",
    ],
    itinerary: [
      {
        day: 1,
        title: "Machame Gate to Machame Camp",
        description:
          "Enter the national park at Machame Gate and climb through dense montane rainforest, often in mist, to the first camp at the forest's upper edge.",
        elevationM: 2835,
        distanceKm: 11,
      },
      {
        day: 2,
        title: "Machame Camp to Shira Camp",
        description:
          "Break out of the forest onto open moorland with the first full views of Kibo's summit, camping on the wide Shira Plateau.",
        elevationM: 3840,
        distanceKm: 5,
      },
      {
        day: 3,
        title: "Shira Camp to Barranco Camp via Lava Tower",
        description:
          "Climb to the Lava Tower at 4,600m for acclimatization, then descend into the Barranco Valley to camp beneath the towering Barranco Wall.",
        elevationM: 3960,
        distanceKm: 10,
      },
      {
        day: 4,
        title: "Barranco Camp to Karanga Camp",
        description:
          "A hands-on scramble up the Barranco Wall opens onto rolling alpine desert leading to Karanga Camp, the last reliable water point before the summit push.",
        elevationM: 3995,
        distanceKm: 5,
      },
      {
        day: 5,
        title: "Karanga Camp to Barafu Camp",
        description:
          "A short, deliberately easy day across barren scree to Barafu, the summit base camp, followed by an early dinner and a few hours of rest before midnight.",
        elevationM: 4670,
        distanceKm: 4,
      },
      {
        day: 6,
        title: "Summit day: Barafu to Uhuru Peak, descend to Mweka Camp",
        description:
          "A midnight start up steep scree to Stella Point and on to Uhuru Peak for sunrise, then a long knee-jarring descent all the way to Mweka Camp in the forest.",
        elevationM: 5895,
        distanceKm: 15,
      },
      {
        day: 7,
        title: "Mweka Camp to Mweka Gate, drive to Moshi",
        description:
          "A final descent through the forest to Mweka Gate for certificates and a hot meal, then transfer back to your hotel in Moshi.",
        elevationM: 1640,
        distanceKm: 10,
      },
    ],
    inclusions: [
      "Kilimanjaro National Park fees and camping fees",
      "All camping equipment except personal sleeping bag",
      "Three meals a day on the mountain",
      "Licensed guide, assistant guides, cook and porters",
      "Airport transfers in Moshi/Arusha",
      "Emergency oxygen and pulse oximeter checks twice daily",
    ],
    exclusions: [
      "International flights to/from Tanzania",
      "Tanzania entry visa fee",
      "Travel and evacuation insurance",
      "Sleeping bag rental (available locally on request)",
      "Tips for guides, cooks and porters",
      "Hotel nights before/after the climb",
    ],
    images: [
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Sunrise over Kilimanjaro's glaciated summit seen from Stella Point",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Climbers scrambling the rocky steps of the Barranco Wall with Kibo behind",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Tents pitched on the alpine desert of Barafu Camp beneath Kilimanjaro's summit",
      },
    ],
  },
  {
    slug: "torres-del-paine-w-trek",
    name: "Torres del Paine W Trek",
    region: "Patagonia, Chile",
    country: "Chile",
    difficulty: "moderate",
    durationDays: 5,
    maxAltitudeM: 900,
    pricePerPersonUSD: 1600,
    groupSize: { min: 2, max: 12 },
    bestSeasons: ["Nov-Mar"],
    summary:
      "Patagonia's signature trek beneath the granite towers of Torres del Paine, tracing the 'W' shape through the French Valley to Grey Glacier.",
    description:
      "The W Trek gets its name from the shape it traces on the map: three valleys running up from a central lakeside trail, each ending in a different kind of Patagonian spectacle — the granite spires of the Torres, the hanging glaciers of the French Valley, and the crevassed face of Grey Glacier. Refugios and campsites along the route mean you're never carrying more than a day pack of essentials, but Patagonian weather can turn in an hour, so this is a trek that rewards flexibility as much as fitness.",
    highlights: [
      "Sunrise at the Base Torres viewpoint, the trek's iconic granite spires",
      "The hanging glaciers and avalanches of the French Valley",
      "Grey Glacier's blue-white ice face on Lago Grey",
      "Guanaco and Andean condor sightings on the steppe",
      "Refugio-to-refugio hiking with no need to carry a full pack",
    ],
    itinerary: [
      {
        day: 1,
        title: "Puerto Natales to Torres Central, trek to Chileno",
        description:
          "Transfer into the park and begin the climb up the Ascencio Valley to Refugio Chileno, positioning for tomorrow's sunrise hike.",
        elevationM: 850,
        distanceKm: 11,
      },
      {
        day: 2,
        title: "Base Torres viewpoint, transfer to Los Cuernos",
        description:
          "A steep pre-dawn scramble over moraine to the Base Torres viewpoint for sunrise on the granite spires, then descend and transfer along the lakeshore to Los Cuernos.",
        elevationM: 900,
        distanceKm: 14,
      },
      {
        day: 3,
        title: "Los Cuernos to Paine Grande via the French Valley lookout",
        description:
          "Walk the lakeside trail to the mouth of the French Valley for a lookout over its hanging glaciers, then continue to Refugio Paine Grande.",
        elevationM: 260,
        distanceKm: 18,
      },
      {
        day: 4,
        title: "Full-day side trip into the French Valley",
        description:
          "An optional but worthwhile unladen day hike deep into the French Valley, with avalanches regularly crashing off the hanging glaciers above.",
        elevationM: 700,
        distanceKm: 22,
      },
      {
        day: 5,
        title: "Paine Grande to Grey Glacier, return to Puerto Natales",
        description:
          "Walk or catamaran along Lago Grey to the glacier viewpoint before transferring back out of the park to Puerto Natales.",
        elevationM: 250,
        distanceKm: 11,
      },
    ],
    inclusions: [
      "Transfers between Puerto Natales and the park",
      "Refugio or camping accommodation as booked",
      "Three meals a day on the trek",
      "Torres del Paine National Park entrance fee",
      "Bilingual trekking guide",
      "Catamaran crossing on Lago Pehoé",
    ],
    exclusions: [
      "International and domestic flights to Punta Arenas",
      "Travel and evacuation insurance",
      "Sleeping bag rental",
      "Alcoholic drinks",
      "Tips for guides",
    ],
    images: [
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "The three granite Torres del Paine spires reflected in the turquoise base lake at sunrise",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Hanging glacier calving into the French Valley beneath jagged Patagonian peaks",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Blue-white crevassed face of Grey Glacier meeting Lago Grey",
      },
    ],
  },
  {
    slug: "tour-du-mont-blanc",
    name: "Tour du Mont Blanc",
    region: "Chamonix, France / Courmayeur, Italy / Verbier, Switzerland",
    country: "France",
    difficulty: "moderate",
    durationDays: 11,
    maxAltitudeM: 2665,
    pricePerPersonUSD: 2100,
    groupSize: { min: 2, max: 14 },
    bestSeasons: ["Jun-Sep"],
    summary:
      "A full counter-clockwise circuit of the Mont Blanc massif through France, Italy and Switzerland, sleeping in mountain refuges with a fresh valley view every night.",
    description:
      "The Tour du Mont Blanc is Europe's classic long-distance alpine hike: roughly 170km and 10,000m of cumulative ascent looping around the Mont Blanc massif through three countries. Nights are spent in family-run refuges rather than tents, dinner is usually a multi-course affair, and the trail itself passes glaciers, high cols and alpine meadows without ever needing technical climbing skill — just sustained daily fitness and good boots.",
    highlights: [
      "Circling the entire Mont Blanc massif on foot through three countries",
      "Crossing the Grand Col Ferret between Italy and Switzerland",
      "Refuge dinners and mountain hospitality every night",
      "Views of the Grandes Jorasses and Aiguille Verte from Val Ferret",
      "The balcony trail from La Flégère back into Chamonix",
    ],
    itinerary: [
      {
        day: 1,
        title: "Les Houches to Les Contamines-Montjoie",
        description:
          "The trek begins with a climb out of the Chamonix valley over the Col de Voza before dropping into the pretty village of Les Contamines.",
        elevationM: 1170,
        distanceKm: 15,
      },
      {
        day: 2,
        title: "Les Contamines to Les Chapieux",
        description:
          "Climb through pasture to the Col du Bonhomme, a long, exposed but spectacular ridge walk, before descending to Les Chapieux.",
        elevationM: 1554,
        distanceKm: 18,
      },
      {
        day: 3,
        title: "Les Chapieux to Val Veny, Italy",
        description:
          "Cross into Italy via the Col des Fours, the tour's high point, with Mont Blanc's Italian face dominating the descent into Val Veny.",
        elevationM: 2665,
        distanceKm: 16,
      },
      {
        day: 4,
        title: "Val Veny to Courmayeur",
        description:
          "A gentler day down through Italian alpine meadows into Courmayeur, a good excuse for real espresso and a rest afternoon.",
        elevationM: 1224,
        distanceKm: 12,
      },
      {
        day: 5,
        title: "Courmayeur to Rifugio Bonatti",
        description:
          "Climb into the wild Val Ferret with the Grandes Jorasses filling the skyline, staying at the famous Rifugio Bonatti.",
        elevationM: 2025,
        distanceKm: 14,
      },
      {
        day: 6,
        title: "Rifugio Bonatti to La Fouly, Switzerland",
        description:
          "Cross the Grand Col Ferret into Switzerland, leaving Italy's dramatic granite faces for the softer green valleys of the Swiss Val Ferret.",
        elevationM: 1596,
        distanceKm: 15,
      },
      {
        day: 7,
        title: "La Fouly to Champex-Lac",
        description:
          "A quieter forested day down the valley to the lakeside village of Champex, a popular overnight stop on the tour.",
        elevationM: 1466,
        distanceKm: 15,
      },
      {
        day: 8,
        title: "Champex-Lac to Trient",
        description:
          "Choose the high Fenêtre d'Arpette pass or the gentler Bovine balcony route, both converging on the small village of Trient.",
        elevationM: 1300,
        distanceKm: 14,
      },
      {
        day: 9,
        title: "Trient to Tré-le-Champ via Col de Balme",
        description:
          "Climb back into France over the Col de Balme, with Mont Blanc reappearing dramatically ahead as you re-enter the Chamonix valley.",
        elevationM: 2191,
        distanceKm: 13,
      },
      {
        day: 10,
        title: "Tré-le-Champ to Chamonix via La Flégère",
        description:
          "The final day's balcony trail along the Aiguilles Rouges gives the best panoramic views of the entire Mont Blanc range before descending to Chamonix.",
        elevationM: 1877,
        distanceKm: 12,
      },
      {
        day: 11,
        title: "Chamonix — rest day and departure",
        description:
          "A free day in Chamonix to explore the town, take the Aiguille du Midi cable car, or simply rest before departure.",
      },
    ],
    inclusions: [
      "Refuge accommodation (half-board) for the duration of the trek",
      "Luggage transfer between overnight stops",
      "Detailed route notes and maps",
      "Local trekking guide (on guided departures)",
      "Airport/train station transfers in Chamonix",
    ],
    exclusions: [
      "International flights to Geneva",
      "Travel and evacuation insurance",
      "Lunches and drinks along the trail",
      "Aiguille du Midi cable car ticket",
      "Tips for guides",
    ],
    images: [
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Hikers on the balcony trail near La Flégère with Mont Blanc's glaciated summit across the valley",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "The Grandes Jorasses' granite spires above the Val Ferret trail in Italy",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "A stone mountain refuge lit at dusk with alpine meadow in the foreground",
      },
    ],
  },
  {
    slug: "inca-trail-machu-picchu",
    name: "Inca Trail to Machu Picchu",
    region: "Cusco, Peru",
    country: "Peru",
    difficulty: "moderate",
    durationDays: 4,
    maxAltitudeM: 4215,
    pricePerPersonUSD: 950,
    groupSize: { min: 2, max: 16 },
    bestSeasons: ["Apr-Oct"],
    summary:
      "The original approach to Machu Picchu: four days of Inca stonework, cloud forest and high passes, arriving on foot through the Sun Gate at dawn.",
    description:
      "Permits for the Inca Trail are capped and must be booked months ahead, but the reward is unique: you reach Machu Picchu on foot, through the Sun Gate, rather than by bus and turnstile. Along the way the trail threads through three other Inca sites, crosses the notoriously steep Dead Woman's Pass, and drops through cloud forest thick with orchids before the final approach on the morning of day four.",
    highlights: [
      "Arriving at Machu Picchu on foot through Inti Punku, the Sun Gate",
      "Crossing Dead Woman's Pass (Warmiwañusca) at 4,215m",
      "Inca ruins at Runkurakay, Sayacmarca and Phuyupatamarca en route",
      "Cloud forest thick with orchids and hummingbirds on day three",
      "A guided tour of Machu Picchu itself included at the end",
    ],
    itinerary: [
      {
        day: 1,
        title: "Cusco to Km 82, trek to Wayllabamba",
        description:
          "Drive from Cusco to the trailhead at Piscacucho (Km 82), then follow the Urubamba River before turning up the Kusichaca valley to Wayllabamba.",
        elevationM: 3000,
        distanceKm: 12,
      },
      {
        day: 2,
        title: "Wayllabamba to Pacaymayo over Dead Woman's Pass",
        description:
          "The trail's hardest day: a relentless climb to Dead Woman's Pass at 4,215m, followed by a steep descent to camp at Pacaymayo.",
        elevationM: 3600,
        distanceKm: 11,
      },
      {
        day: 3,
        title: "Pacaymayo to Wiñay Wayna via two passes",
        description:
          "Cross two more passes and visit the ruins of Runkurakay, Sayacmarca and Phuyupatamarca, descending through cloud forest to Wiñay Wayna.",
        elevationM: 2680,
        distanceKm: 16,
      },
      {
        day: 4,
        title: "Wiñay Wayna to Machu Picchu via the Sun Gate",
        description:
          "A pre-dawn walk to Inti Punku, the Sun Gate, for the classic first view of Machu Picchu, followed by a guided tour and train back to Cusco.",
        elevationM: 2430,
        distanceKm: 6,
      },
    ],
    inclusions: [
      "Inca Trail permit (booked in advance, subject to availability)",
      "Camping equipment and three meals a day on the trek",
      "Licensed guide, porters and cook",
      "Entrance ticket and guided tour of Machu Picchu",
      "Train ticket from Aguas Calientes and bus transfer back to Cusco",
    ],
    exclusions: [
      "International and domestic flights to Cusco",
      "Travel and evacuation insurance",
      "Sleeping bag rental",
      "Extra night in Aguas Calientes if desired",
      "Tips for guides, cooks and porters",
    ],
    images: [
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "First view of Machu Picchu's terraces through the stone Sun Gate at dawn",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Trekkers ascending the stone steps of Dead Woman's Pass in the Peruvian Andes",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Inca terraces and stonework at the cloud forest ruins of Phuyupatamarca",
      },
    ],
  },
  {
    slug: "milford-track",
    name: "Milford Track",
    region: "Fiordland, New Zealand",
    country: "New Zealand",
    difficulty: "easy",
    durationDays: 4,
    maxAltitudeM: 1073,
    pricePerPersonUSD: 850,
    groupSize: { min: 1, max: 12 },
    bestSeasons: ["Nov-Apr"],
    summary:
      "Often called 'the finest walk in the world' — a well-graded four-day traverse through Fiordland's glacier-carved valleys to Milford Sound.",
    description:
      "The Milford Track runs 53km through Fiordland National Park, one of the wettest and most dramatic landscapes in New Zealand, past rainforest, waterfalls and the U-shaped Clinton Canyon before crossing Mackinnon Pass and descending to Milford Sound. Huts along the Great Walk mean no camping gear is needed, and the well-formed track makes it accessible to any reasonably fit walker, though Fiordland's weather can deliver serious rain at any time of year.",
    highlights: [
      "Crossing Mackinnon Pass with views down both connecting valleys",
      "Sutherland Falls, one of the tallest waterfalls in New Zealand",
      "Glacier-carved Clinton Canyon rainforest",
      "Arriving on foot at Milford Sound",
      "Great Walk huts with no camping gear required",
    ],
    itinerary: [
      {
        day: 1,
        title: "Te Anau Downs to Glade Wharf, trek to Clinton Hut",
        description:
          "A short boat ride across Lake Te Anau to Glade Wharf, followed by an easy afternoon walk up the Clinton Valley to the first hut.",
        elevationM: 210,
        distanceKm: 5,
      },
      {
        day: 2,
        title: "Clinton Hut to Mintaro Hut",
        description:
          "A full day through beech forest and open river flats up the Clinton Canyon, with the valley walls closing in dramatically before Mintaro Hut.",
        elevationM: 610,
        distanceKm: 16,
      },
      {
        day: 3,
        title: "Mintaro Hut to Dumpling Hut over Mackinnon Pass",
        description:
          "The trek's high point: a climb to Mackinnon Pass with views down both valleys, plus an optional side trip to Sutherland Falls before Dumpling Hut.",
        elevationM: 1073,
        distanceKm: 14,
      },
      {
        day: 4,
        title: "Dumpling Hut to Sandfly Point, boat to Milford Sound",
        description:
          "A gentler final day alongside the Arthur River to Sandfly Point, finishing with a boat crossing into Milford Sound itself.",
        elevationM: 5,
        distanceKm: 18,
      },
    ],
    inclusions: [
      "Great Walk hut passes for all nights on the track",
      "Boat transfers at both ends of the track",
      "Trekking guide (on guided departures)",
      "Fiordland National Park fees",
    ],
    exclusions: [
      "Domestic flights or coach transfers to Te Anau",
      "Travel insurance",
      "Meals (self-catered on independent departures)",
      "Sleeping bag and hut cooking equipment",
      "Milford Sound cruise (optional add-on)",
    ],
    images: [
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Boardwalk through Fiordland rainforest in the Clinton Canyon on the Milford Track",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Hikers crossing the open tussock of Mackinnon Pass with valleys falling away on both sides",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Sutherland Falls dropping through native forest in Fiordland National Park",
      },
    ],
  },
  {
    slug: "manaslu-circuit",
    name: "Manaslu Circuit Trek",
    region: "Manaslu, Nepal",
    country: "Nepal",
    difficulty: "strenuous",
    durationDays: 18,
    maxAltitudeM: 5106,
    pricePerPersonUSD: 2850,
    groupSize: { min: 2, max: 10 },
    bestSeasons: ["Mar-May", "Sep-Nov"],
    summary:
      "A remote, restricted-area circuit around the world's eighth-highest mountain, crossing the Larkya La at 5,106m through valleys with a fraction of Annapurna's foot traffic.",
    description:
      "The Manaslu Circuit follows the Budhi Gandaki gorge from the lowlands into a restricted border region near Tibet, requiring a special permit and a minimum of two trekkers with a licensed guide. The trail climbs gradually through Gurung and Tibetan-influenced villages to Samagaon, beneath Manaslu's south face, before crossing the remote and glaciated Larkya La and descending into the Marsyangdi valley near the Annapurna Circuit's endpoint. Infrastructure is simpler than Annapurna or Everest, and the crowds are a fraction of the size.",
    highlights: [
      "Crossing the remote, glaciated Larkya La at 5,106m",
      "Manaslu's south face towering over Samagaon village",
      "Restricted-area trekking with a fraction of the Annapurna crowds",
      "Tibetan-influenced villages and monasteries near Samdo",
      "The Budhi Gandaki gorge's suspension bridges and waterfalls",
    ],
    itinerary: [
      {
        day: 1,
        title: "Kathmandu to Soti Khola",
        description:
          "A long drive west and north from Kathmandu, following increasingly rough roads to the trailhead village of Soti Khola.",
        elevationM: 710,
      },
      {
        day: 2,
        title: "Soti Khola to Machha Khola",
        description:
          "The Budhi Gandaki gorge narrows quickly, with the trail crossing several landslide sections and suspension bridges to Machha Khola.",
        elevationM: 930,
        distanceKm: 14,
      },
      {
        day: 3,
        title: "Machha Khola to Jagat",
        description:
          "More gorge walking and river crossings lead to Jagat, a stone-paved village marking the entry checkpoint for the restricted area.",
        elevationM: 1340,
        distanceKm: 22,
      },
      {
        day: 4,
        title: "Jagat to Deng",
        description:
          "Permits are checked and the trail turns noticeably wilder, climbing through forest and past waterfalls into the restricted Manaslu region.",
        elevationM: 1860,
        distanceKm: 20,
      },
      {
        day: 5,
        title: "Deng to Namrung",
        description:
          "The valley opens up and the culture shifts visibly toward Tibetan-Buddhist as the trail climbs to Namrung, with the first mani walls and chortens.",
        elevationM: 2630,
        distanceKm: 19,
      },
      {
        day: 6,
        title: "Namrung to Lho",
        description:
          "A shorter day through fir forest to Lho, with the first real view of Manaslu's summit appearing above the village's monastery.",
        elevationM: 3180,
        distanceKm: 10,
      },
      {
        day: 7,
        title: "Lho to Samagaon",
        description:
          "A relatively easy day climbing to Samagaon, a large Tibetan-influenced village directly beneath Manaslu's south face.",
        elevationM: 3530,
        distanceKm: 8,
      },
      {
        day: 8,
        title: "Acclimatization day in Samagaon",
        description:
          "A rest day with an optional side hike toward Manaslu Base Camp or up to Pungyen Gompa for closer views of the mountain.",
        elevationM: 4000,
      },
      {
        day: 9,
        title: "Samagaon to Samdo",
        description:
          "A short climb to Samdo, the last village before the Tibet border, used by traders crossing the Larkya La in earlier centuries.",
        elevationM: 3860,
        distanceKm: 8,
      },
      {
        day: 10,
        title: "Acclimatization day in Samdo",
        description:
          "A second rest day, with an optional hike toward the Tibet border ridge above the village to aid acclimatization for the pass.",
        elevationM: 4200,
      },
      {
        day: 11,
        title: "Samdo to Dharamsala (Larkya Phedi)",
        description:
          "A short, high, cold day across moraine and yak pasture to Dharamsala, the last camp before the pass crossing.",
        elevationM: 4460,
        distanceKm: 8,
      },
      {
        day: 12,
        title: "Cross Larkya La to Bimthang",
        description:
          "The trek's biggest day: an early start over the glaciated, 5,106m Larkya La, with a long descent to the high pastures of Bimthang.",
        elevationM: 5106,
        distanceKm: 24,
      },
      {
        day: 13,
        title: "Bimthang to Tilije",
        description:
          "A scenic descent through rhododendron forest with views back at Manaslu, dropping into the greener country near Tilije.",
        elevationM: 2300,
        distanceKm: 15,
      },
      {
        day: 14,
        title: "Tilije to Dharapani",
        description:
          "A short final trekking day to Dharapani, where the Manaslu trail joins the Annapurna Circuit route.",
        elevationM: 1960,
        distanceKm: 10,
      },
      {
        day: 15,
        title: "Drive Dharapani to Kathmandu",
        description:
          "A long jeep and bus journey back down the Marsyangdi valley and along the highway to Kathmandu.",
      },
      {
        day: 16,
        title: "Contingency day in Kathmandu",
        description:
          "A buffer day to absorb any delays from landslides or road closures on the drive out of the mountains.",
      },
      {
        day: 17,
        title: "Kathmandu sightseeing",
        description:
          "A free day to visit Swayambhunath, Boudhanath and Kathmandu Durbar Square, or simply rest before departure.",
      },
      {
        day: 18,
        title: "Departure day",
        description:
          "Final transfer to the airport for your onward international flight.",
      },
    ],
    inclusions: [
      "Ground transport from Kathmandu to the trailhead and back",
      "All teahouse or camping accommodation on the trek",
      "Three meals a day while trekking",
      "Manaslu restricted area permit, conservation area permit and TIMS card",
      "Licensed English-speaking trekking guide and porters",
      "Two nights hotel in Kathmandu",
    ],
    exclusions: [
      "International flights to/from Nepal",
      "Nepal entry visa fee",
      "Travel and evacuation insurance",
      "Hot showers and device charging on the trail",
      "Personal trekking gear",
      "Tips for guides and porters",
    ],
    images: [
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Manaslu's south face rising directly above the Tibetan-influenced village of Samagaon",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Trekkers crossing the glaciated, snow-covered Larkya La pass at dawn",
      },
      {
        src: "/images/hero-mountain-2.jpg",
        alt: "Mani walls and prayer wheels lining the trail near Samdo close to the Tibet border",
      },
    ],
  },
];

/** Look up a single trek by its URL slug. Returns undefined if not found. */
export function getTrekBySlug(slug: string): Trek | undefined {
  return treks.find((trek) => trek.slug === slug);
}
