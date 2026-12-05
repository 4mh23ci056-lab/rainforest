import { RESORT_ASSETS } from './assets';

export const DESTINATION_FILTER_CATEGORIES = [
  'All Places',
  'Waterfalls',
  'Viewpoints',
  'Historical Places',
  'Temples',
  'Nature & Adventure',
];

export const DESTINATION_SORT_OPTIONS = [
  { id: 'nearest', label: 'Nearest First' },
  { id: 'farthest', label: 'Farthest First' },
  { id: 'az', label: 'A–Z' },
];

const envLat = Number.parseFloat(import.meta.env.VITE_RESORT_LAT);
const envLng = Number.parseFloat(import.meta.env.VITE_RESORT_LNG);
const hasEnvCoords = Number.isFinite(envLat) && Number.isFinite(envLng);

export const DEFAULT_RESORT_ORIGIN = {
  hasExactResortCoordinates: hasEnvCoords,
  usesLiveRoutesApi: false,
  latitude: hasEnvCoords ? envLat : 12.9412,
  longitude: hasEnvCoords ? envLng : 75.7847,
  label: hasEnvCoords
    ? 'Rainforest Resort, Sakleshpur'
    : 'Sakleshpur Town (Approx. Reference)',
  mapsOriginQuery: hasEnvCoords
    ? `${envLat},${envLng}`
    : import.meta.env.VITE_RESORT_ORIGIN_QUERY ||
      'Rainforest Resort, Sakleshpur, Karnataka, India',
};

// Editable fallback destinations matching the backend Destination schema.
// Approximate distances & drive times are clearly labeled as estimates from
// Sakleshpur town unless live Google Maps Routes API data is returned by /api/destinations.
export const DESTINATIONS_DATA = [
  {
    slug: 'manjarabad-fort',
    name: 'Manjarabad Fort',
    category: 'Historical Landmark',
    filterGroups: ['Historical Places', 'Viewpoints'],
    travelLabel: 'Heritage Experience',
    description:
      "Discover the iconic star-shaped fort built by Tipu Sultan in 1792, offering a fascinating glimpse into Karnataka's history.",
    fullDescription:
      'Perched atop a misty Western Ghats hill near Sakleshpur, Manjarabad Fort is an octagonal star-shaped fortress commissioned by Tipu Sultan in 1792. Built with granite blocks and lime mortar, its mossy ramparts, arched stone gateways, and sweeping valley vistas make it one of the region’s most storied landmarks.',
    highlights: [
      'Unique 8-pointed star-shaped military architecture',
      '1792 granite ramparts, underground chambers & arched gateway',
      'Sweeping panoramic views over Western Ghats slopes',
    ],
    bestTimeToVisit: 'October to March (cool weather & clear valley views)',
    image: RESORT_ASSETS.destinations.manjarabad,
    latitude: 12.91,
    longitude: 75.755,
    distanceKm: 6,
    approximateDistanceKm: 6,
    durationText: '~15–20 mins',
    approximateDurationText: '~15–20 mins',
    isEstimate: true,
    featured: true,
    published: true,
    displayOrder: 1,
  },
  {
    slug: 'donigal-green-route',
    name: 'Donigal Green Route',
    category: 'Scenic Railway & Forest',
    filterGroups: ['Viewpoints', 'Nature & Adventure'],
    travelLabel: 'Scenic Photography',
    description:
      'Experience lush Western Ghats forest bridges, misty valleys, and dramatic railway viaduct views near Donigal.',
    fullDescription:
      'Stretching through the emerald Western Ghats corridor near Sakleshpur, the Donigal Green Route is celebrated for its lush hillside canopies, valley bridges, and seasonal waterfalls.',
    highlights: [
      'Lush Western Ghats bridges & hillside canopies',
      'Misty seasonal streams & mountain vistas',
      'Note: Check local forest & railway access rules before trekking',
    ],
    bestTimeToVisit: 'October to March (clear trails & vibrant greenery)',
    image: RESORT_ASSETS.destinations.donigalGreenRoute,
    latitude: 12.9666,
    longitude: 75.7833,
    distanceKm: 8,
    approximateDistanceKm: 8,
    durationText: '~20–25 mins',
    approximateDurationText: '~20–25 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 2,
  },
  {
    slug: 'magajahalli-waterfalls',
    name: 'Magajahalli Waterfalls',
    category: 'Waterfall',
    filterGroups: ['Waterfalls', 'Nature & Adventure'],
    travelLabel: 'Waterfall Escape',
    description:
      'Experience the beauty of cascading water surrounded by lush greenery and the natural landscapes of Sakleshpur.',
    fullDescription:
      'Also known locally as Hanbal or Abbi Falls, Magajahalli Waterfalls tumbles gracefully over stepped dark granite rock faces framed by verdant coffee estates and rainforest foliage. It is an invigorating scenic getaway to enjoy cool mist and cascading mountain streams.',
    highlights: [
      'Stepped natural cascade nestled amid Sakleshpur coffee estates',
      'Lush emerald rainforest foliage & granite boulders',
      'Refreshing misty spray during post-monsoon months',
    ],
    bestTimeToVisit: 'July to October (peak monsoon & post-monsoon flow)',
    image: RESORT_ASSETS.destinations.magajahalli,
    latitude: 12.98,
    longitude: 75.72,
    distanceKm: 21,
    approximateDistanceKm: 21,
    durationText: '~40–50 mins',
    approximateDurationText: '~40–50 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 3,
  },
  {
    slug: 'agni-gudda-hill',
    name: 'Agni Gudda Hill',
    category: 'Hilltop & Trekking',
    filterGroups: ['Viewpoints', 'Nature & Adventure'],
    travelLabel: 'Perfect for Nature Lovers',
    description:
      'Trek up the scenic volcanic-rock hill near Hanbal for sweeping views of terrace fields and Western Ghats valleys.',
    fullDescription:
      'Located near Agani and Hanbal village in Sakleshpur, Agni Gudda Hill offers a rewarding moderate hillside climb opening onto panoramic vistas of misty valleys and green terrace paddies.',
    highlights: [
      'Scenic hillside trail near Hanbal village',
      '360-degree views of misty valleys & terrace fields',
      'Popular sunrise & sunset photography spot',
    ],
    bestTimeToVisit: 'October to March (clear skies & pleasant trekking weather)',
    image: RESORT_ASSETS.destinations.agniGudda,
    latitude: 12.93,
    longitude: 75.68,
    distanceKm: 25,
    approximateDistanceKm: 25,
    durationText: '~45–55 mins',
    approximateDurationText: '~45–55 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 4,
  },
  {
    slug: 'ettina-bhuja-peak',
    name: 'Ettina Bhuja Peak',
    category: 'Mountain Trek',
    filterGroups: ['Viewpoints', 'Nature & Adventure'],
    travelLabel: 'Adventure & Views',
    description:
      'Hike the distinctive ox-shoulder peak through forest trails and sweeping windswept grasslands.',
    fullDescription:
      'Named for its striking silhouette resembling an ox’s shoulder, Ettina Bhuja stands along the Western Ghats ridge near the Sakleshpur–Mudigere border, offering memorable views across rolling shola grasslands.',
    highlights: [
      'Distinctive ox-shoulder mountain ridge silhouette',
      'Shola forest canopy & open windswept grasslands',
      'Scenic Western Ghats ridge panoramas',
    ],
    bestTimeToVisit: 'October to March (cool, dry trekking conditions)',
    image: RESORT_ASSETS.destinations.ettinaBhuja,
    latitude: 12.9803,
    longitude: 75.5656,
    distanceKm: 25,
    approximateDistanceKm: 25,
    durationText: '~50 mins – 1 hr',
    approximateDurationText: '~50 mins – 1 hr',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 5,
  },
  {
    slug: 'bettada-byraveshwara-temple',
    name: 'Bettada Byraveshwara Temple',
    category: 'Hilltop Temple',
    filterGroups: ['Temples', 'Viewpoints', 'Historical Places'],
    travelLabel: 'Heritage Experience',
    description:
      'Visit an ancient hilltop stone temple nestled amidst quiet Western Ghats valleys near Hanbal.',
    fullDescription:
      'Surrounded by misty ridges near Mekanagadde in the Sakleshpur region, the centuries-old Bettada Byraveshwara Temple offers tranquil hilltop serenity and scenic views across green mountain slopes.',
    highlights: [
      'Historic stone hilltop Shiva temple amidst Western Ghats',
      'Peaceful mountain backdrop & misty valley air',
      'Gateway to surrounding Sakleshpur ridge trails',
    ],
    bestTimeToVisit: 'October to March (pleasant climate & clear hill views)',
    image: RESORT_ASSETS.destinations.bettadaByraveshwara,
    latitude: 12.95,
    longitude: 75.63,
    distanceKm: 35,
    approximateDistanceKm: 35,
    durationText: '~1 hr – 1 hr 15 mins',
    approximateDurationText: '~1 hr – 1 hr 15 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 6,
  },
  {
    slug: 'belur-chennakeshava-temple',
    name: 'Belur Chennakeshava Temple',
    category: 'Heritage & Architecture',
    filterGroups: ['Temples', 'Historical Places'],
    travelLabel: 'Heritage Experience',
    description:
      'Admire the remarkable Hoysala architecture and intricate stone carvings of this historic temple.',
    fullDescription:
      'Constructed in the 12th century on the banks of the Yagachi River, the Chennakeshava Temple at Belur is a celebrated masterpiece of Hoysala craftsmanship. Every pillar, bracket figure, and soapstone frieze showcases breathtaking precision and timeless artistry.',
    highlights: [
      '12th-century Hoysala temple architecture & UNESCO heritage landmark',
      'Exquisite soapstone Madanika bracket sculptures & lathe-turned pillars',
      'Intricately carved friezes depicting classical epics',
    ],
    bestTimeToVisit: 'October to March (pleasant weather for courtyard exploration)',
    image: RESORT_ASSETS.destinations.belur,
    latitude: 13.1629,
    longitude: 75.8571,
    distanceKm: 37,
    approximateDistanceKm: 37,
    durationText: '~55 mins – 1 hr 10 mins',
    approximateDurationText: '~55 mins – 1 hr 10 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 7,
  },
  {
    slug: 'jenukal-gudda-peak',
    name: 'Jenukal Gudda Peak',
    category: 'Mountain Peak',
    filterGroups: ['Viewpoints', 'Nature & Adventure'],
    travelLabel: 'Perfect for Nature Lovers',
    description:
      'Discover Karnataka’s second-highest peak with coffee-estate trails and misty Western Ghats horizons.',
    fullDescription:
      'Rising above lush coffee estates and shola forests in the Sakleshpur region, Jenukal Gudda (Honey Stone Hill) rewards trekkers with expansive views over the Western Ghats and, on clear days, distant coastal plains.',
    highlights: [
      'One of Karnataka’s highest scenic mountain peaks',
      'Trails winding through coffee estates & shola forests',
      'Panoramic sunset & ridge vistas',
    ],
    bestTimeToVisit: 'October to March (clear visibility & pleasant trails)',
    image: RESORT_ASSETS.destinations.jenukalGudda,
    latitude: 12.9553,
    longitude: 75.6169,
    distanceKm: 40,
    approximateDistanceKm: 40,
    durationText: '~1 hr 10 mins – 1 hr 25 mins',
    approximateDurationText: '~1 hr 10 mins – 1 hr 25 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 8,
  },
  {
    slug: 'bisle-ghat-viewpoint',
    name: 'Bisle Ghat Viewpoint',
    category: 'Scenic Viewpoint',
    filterGroups: ['Viewpoints', 'Nature & Adventure'],
    travelLabel: 'Perfect for Nature Lovers',
    description:
      'Enjoy spectacular panoramic views of the Western Ghats, mist-covered mountains and endless green valleys.',
    fullDescription:
      'Located inside the Bisle Reserve Forest corridor, Bisle Ghat Viewpoint commands an extraordinary panorama across three iconic Western Ghats ranges—Kumara Parvatha, Pushpagiri, and Dodda Betta. Rolling mist and dense shola canopies create a dramatic landscape for nature enthusiasts.',
    highlights: [
      'Panoramic vista of Kumara Parvatha, Pushpagiri & Dodda Betta ranges',
      'Lush Western Ghats reserve forest biodiversity',
      'Dramatic morning mist & valley cloudscapes',
    ],
    bestTimeToVisit: 'September to February (early mornings for clearest vistas)',
    image: RESORT_ASSETS.destinations.bisleGhat,
    latitude: 12.7109,
    longitude: 75.6943,
    distanceKm: 45,
    approximateDistanceKm: 45,
    durationText: '~1 hr 15 mins – 1 hr 30 mins',
    approximateDurationText: '~1 hr 15 mins – 1 hr 30 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 9,
  },
  {
    slug: 'shettihalli-rosary-church',
    name: 'Shettihalli Rosary Church',
    category: 'Heritage & Photography',
    filterGroups: ['Historical Places', 'Nature & Adventure'],
    travelLabel: 'Scenic Photography',
    description:
      'Explore the atmospheric ruins of a historic church beside the Hemavathi reservoir.',
    fullDescription:
      'Built in the 1860s by French missionaries in Gothic architectural style, Shettihalli Rosary Church stands on the banks of the Hemavathi reservoir. Famous as the Floating or Submerged Church, its weathered stone arches partially submerge during monsoon waters and emerge in the dry season—making it a hauntingly poetic photography destination.',
    highlights: [
      '1860s French Gothic stone arches & atmospheric ruins',
      'Dramatic seasonal transformation beside Hemavathi backwaters',
      'Renowned golden-hour & twilight photography spot',
    ],
    bestTimeToVisit:
      'July to October (floating church) or December to May (walkable ruins)',
    image: RESORT_ASSETS.destinations.shettihalli,
    latitude: 12.8697,
    longitude: 76.0182,
    distanceKm: 45,
    approximateDistanceKm: 45,
    durationText: '~1 hr 10 mins – 1 hr 25 mins',
    approximateDurationText: '~1 hr 10 mins – 1 hr 25 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 10,
  },
  {
    slug: 'halebidu-hoysaleswara-temple',
    name: 'Halebidu Hoysaleswara Temple',
    category: 'Historical Architecture',
    filterGroups: ['Temples', 'Historical Places'],
    travelLabel: 'Heritage Experience',
    description:
      'Discover magnificent stone sculptures and extraordinary craftsmanship from the Hoysala period.',
    fullDescription:
      'Once the regal capital of the Hoysala Empire, Halebidu houses the monumental 12th-century Hoysaleswara Temple. Its star-shaped twin shrines feature continuous horizontal bands of intricate soapstone carvings portraying mythology, guardians, and royal processions.',
    highlights: [
      'Monumental 12th-century twin-shrine Hoysala stone architecture',
      'Detailed continuous sculptural friezes across outer temple walls',
      'Serene landscaped temple grounds & adjacent archaeological museum',
    ],
    bestTimeToVisit: 'October to March (comfortable winter climate)',
    image: RESORT_ASSETS.destinations.halebidu,
    latitude: 13.2157,
    longitude: 75.9914,
    distanceKm: 50,
    approximateDistanceKm: 50,
    durationText: '~1 hr 15 mins – 1 hr 30 mins',
    approximateDurationText: '~1 hr 15 mins – 1 hr 30 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 11,
  },
  {
    slug: 'mallalli-waterfalls',
    name: 'Mallalli Waterfalls',
    category: 'Waterfall',
    filterGroups: ['Waterfalls', 'Nature & Adventure'],
    travelLabel: 'Waterfall Escape',
    description:
      'Marvel at the dramatic Kumaradhara River cascade plunging down misty Pushpagiri valley cliffs.',
    fullDescription:
      'Set at the foothills of the Pushpagiri range near the Sakleshpur–Somwarpet corridor, Mallalli Waterfalls plunges over dramatic rocky cliffs surrounded by dense rainforest mist and emerald greenery.',
    highlights: [
      'Two-tiered cascade along the Kumaradhara River',
      'Misty Pushpagiri foothills & lush greenery',
      'Scenic viewpoint steps overlooking the gorge',
    ],
    bestTimeToVisit: 'October to February (ideal weather & strong flow); peak flow July to September',
    image: RESORT_ASSETS.destinations.mallalli,
    latitude: 12.6812,
    longitude: 75.7237,
    distanceKm: 54,
    approximateDistanceKm: 54,
    durationText: '~1 hr 30 mins – 1 hr 50 mins',
    approximateDurationText: '~1 hr 30 mins – 1 hr 50 mins',
    isEstimate: true,
    featured: false,
    published: true,
    displayOrder: 12,
  },
];

export function formatDistanceBadge(distanceKm, isEstimate = true) {
  const num = Number(distanceKm);
  if (!Number.isFinite(num)) return 'NEARBY';
  const padded = num < 10 && Number.isInteger(num) ? `0${num}` : `${num}`;
  return isEstimate ? `~${padded} KM AWAY` : `${padded} KM AWAY`;
}

export function buildGoogleMapsDirectionsUrl(destination, origin = DEFAULT_RESORT_ORIGIN) {
  const originParam = origin?.hasExactResortCoordinates
    ? `${origin.latitude},${origin.longitude}`
    : DEFAULT_RESORT_ORIGIN.mapsOriginQuery;
  const destParam = `${destination.latitude},${destination.longitude}`;
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    originParam
  )}&destination=${encodeURIComponent(destParam)}&travelmode=driving`;
}
