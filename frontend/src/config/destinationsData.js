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
    displayOrder: 2,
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
    displayOrder: 3,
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
    displayOrder: 4,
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
    displayOrder: 5,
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
    displayOrder: 6,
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
