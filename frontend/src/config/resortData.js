import { RESORT_ASSETS } from './assets';

export const HERO_SLIDES = [
  {
    id: 'home-only',
    image: '/images/custom-home.jpg',
    alt: 'Custom home page image',
    eyebrow: 'Welcome to',
    title: 'Rainforest Resort',
    location: 'Sakleshpur',
    description: 'Escape the ordinary and immerse yourself in the beauty of nature amidst misty Western Ghats hills, lush rainforest canopies, and timeless luxury.',
  },
];

export const RESORT_HIGHLIGHTS = [
  { id: 'surroundings', title: 'Lush Green Surroundings', icon: 'Trees' },
  { id: 'rooms', title: 'Luxurious Rooms', icon: 'BedDouble' },
  { id: 'activities', title: 'Adventure Activities', icon: 'Compass' },
  { id: 'cuisine', title: 'Delicious Cuisine', icon: 'UtensilsCrossed' },
  { id: 'retreat', title: 'Peaceful Retreat', icon: 'Sparkles' },
];

export const ROOMS_DATA = [
  {
    id: 'deluxe-rooms',
    name: 'Deluxe Rooms',
    subtitle: 'Cozy & Elegant',
    image: RESORT_ASSETS.rooms.deluxe,
    gallery: [RESORT_ASSETS.rooms.deluxe, RESORT_ASSETS.about.mountains],
    occupancy: '2 Adults (Sample Occupancy)',
    priceLabel: '₹X,XXX / Night (Editable Sample Rate)',
    shortDescription:
      'Thoughtfully crafted rooms with warm timber accents, plush bedding, and private balconies opening onto the rainforest.',
    description:
      'Sample Description (Editable): Designed for couples and solo travellers seeking serene comfort, our Deluxe Rooms blend warm wooden interiors with panoramic views of the Sakleshpur canopy.',
    amenities: [
      'King-size bed (Sample)',
      'Private rainforest balcony (Sample)',
      'Warm ambient lighting (Sample)',
      'Complimentary breakfast (Editable)',
      'Tea & coffee maker (Sample)',
      'Hot & cold rain shower (Sample)',
    ],
  },
  {
    id: 'premium-cottages',
    name: 'Premium Cottages',
    subtitle: "Nature's Charm",
    image: RESORT_ASSETS.rooms.cottage,
    gallery: [RESORT_ASSETS.rooms.cottage, RESORT_ASSETS.about.flowers],
    occupancy: '2–3 Guests (Sample Occupancy)',
    priceLabel: '₹XX,XXX / Night (Editable Sample Rate)',
    shortDescription:
      'Independent timber-and-stone cottages nestled among tropical foliage with private sit-out verandas.',
    description:
      'Sample Description (Editable): Surrounded by lush ferns and birdsong, our Premium Cottages offer an intimate retreat with spacious sit-out decks and refined natural finishes.',
    amenities: [
      'Private veranda deck (Sample)',
      'Plush lounge seating (Sample)',
      'Floor-to-ceiling forest views (Sample)',
      'Complimentary breakfast (Editable)',
      'Evening turn-down service (Sample)',
      'Organic bath amenities (Sample)',
    ],
  },
  {
    id: 'family-villas',
    name: 'Family Villas',
    subtitle: 'Together in Comfort',
    image: RESORT_ASSETS.rooms.villa,
    gallery: [RESORT_ASSETS.rooms.villa, RESORT_ASSETS.gallery.dining],
    occupancy: '4–6 Guests (Sample Occupancy)',
    priceLabel: '₹XX,XXX / Night (Editable Sample Rate)',
    shortDescription:
      'Expansive multi-room luxury villas with vaulted timber ceilings and shared living spaces for memorable family stays.',
    description:
      'Sample Description (Editable): Crafted for families and close-knit groups, our Family Villas combine generous living areas, dual bedrooms, and tranquil garden terraces.',
    amenities: [
      'Two spacious bedrooms (Sample)',
      'Private living lounge (Sample)',
      'Garden dining terrace (Sample)',
      'Complimentary breakfast (Editable)',
      'Dedicated host assistance (Sample)',
      'Extra bedding on request (Sample)',
    ],
  },
];

export const ACTIVITIES_DATA = [
  {
    id: 'trekking',
    title: 'Mountain Trekking',
    featured: true,
    badge: 'SIGNATURE EXPERIENCE',
    image: RESORT_ASSETS.activities.trekking,
    duration: 'Guided Trail',
    difficulty: 'Scenic Ridge',
    shortDescription:
      'Explore scenic trails surrounded by breathtaking rainforest landscapes.',
    details:
      'Venture along mist-draped Western Ghats ridges and lush hillside trails around Sakleshpur. Sweeping valley panoramas, cool mountain air, and untouched rainforest slopes create an unforgettable outdoor adventure.',
    highlights: [
      'Panoramic Western Ghats ridge views',
      'Misty emerald mountain landscapes',
      'Lush rainforest hillside trails',
    ],
  },
  {
    id: 'nature-walk',
    title: 'Nature Walks',
    image: RESORT_ASSETS.activities.natureWalk,
    duration: 'Guided Walk',
    difficulty: 'Relaxed Pace',
    shortDescription:
      'Experience the peaceful beauty of the rainforest.',
    details:
      'Stroll at an unhurried pace beneath towering rainforest canopies as golden sunlight filters through dense foliage. Breathe in crisp forest air and immerse yourself in the serene rhythm of Sakleshpur’s natural surroundings.',
    highlights: [
      'Sunlit woodland pathways',
      'Dense tropical canopy & lush flora',
      'Peaceful forest atmosphere',
    ],
  },
  {
    id: 'bonfire',
    title: 'Bonfire Nights',
    image: RESORT_ASSETS.activities.bonfire,
    duration: 'Evening Ambience',
    difficulty: 'All Guests',
    shortDescription:
      'Enjoy magical evenings with warmth, relaxation and nature.',
    details:
      'Unwind beneath a starlit Sakleshpur sky beside a warm, glowing outdoor bonfire surrounded by the tranquil night forest. Share quiet conversations, soothing warmth, and peaceful forest evenings.',
    highlights: [
      'Warm outdoor fireside atmosphere',
      'Tranquil nighttime forest setting',
      'Starlit Sakleshpur twilight skies',
    ],
  },
  {
    id: 'bird-watching',
    title: 'Bird Watching',
    image: RESORT_ASSETS.activities.birdWatching,
    duration: 'Dawn & Dusk',
    difficulty: 'Calm Observation',
    shortDescription:
      'Discover the colourful wildlife of the Western Ghats.',
    details:
      'Observe vibrant, colourful avian species perched amidst the lush branches of the Western Ghats rainforest. Quiet forest clearings and dense treetops offer rewarding moments for nature lovers and wildlife photographers.',
    highlights: [
      'Colourful Western Ghats birdlife',
      'Natural rainforest canopy habitats',
      'Calm, scenic observation points',
    ],
  },
  {
    id: 'swimming-pool',
    title: 'Swimming Pool',
    image: RESORT_ASSETS.activities.swimmingPool,
    duration: 'Daytime & Dusk',
    difficulty: 'All Guests',
    shortDescription:
      'Unwind with a refreshing dip surrounded by lush greenery.',
    details:
      'Take a refreshing swim in crystal-clear waters framed by tropical trees and tranquil forest air. Whether for an energizing morning plunge or a relaxed afternoon lounge by the water, the poolside offers peaceful serenity.',
    highlights: [
      'Crystal-clear outdoor pool surrounded by lush greenery',
      'Relaxing poolside ambiance amidst nature',
      'Refreshing retreat after forest trails',
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Resort Exterior at Sunset',
    category: 'Resort',
    image: RESORT_ASSETS.gallery.exterior,
    alt: 'Rainforest Resort exterior illuminated at purple sunset in Sakleshpur',
  },
  {
    id: 'gal-2',
    title: 'Cascading Rainforest Waterfall',
    category: 'Nature',
    image: RESORT_ASSETS.gallery.waterfall,
    alt: 'Emerald moss waterfall inside lush rainforest',
  },
  {
    id: 'gal-3',
    title: 'Misty Sakleshpur Mountains',
    category: 'Landscapes',
    image: RESORT_ASSETS.gallery.mountains,
    alt: 'Misty green hills of Sakleshpur at twilight',
  },
  {
    id: 'gal-4',
    title: 'Candlelit Outdoor Dining',
    category: 'Dining',
    image: RESORT_ASSETS.gallery.dining,
    alt: 'Romantic candlelit outdoor dining amidst tropical garden',
  },
  {
    id: 'gal-5',
    title: 'Tropical Blooms & Flora',
    category: 'Nature',
    image: RESORT_ASSETS.gallery.flowers,
    alt: 'Vibrant tropical rainforest flowers with morning dewdrops',
  },
  {
    id: 'gal-6',
    title: 'Luxury Timber Cottages',
    category: 'Rooms',
    image: RESORT_ASSETS.gallery.cottage,
    alt: 'Luxury wooden cottage glowing in the rainforest',
  },
  {
    id: 'gal-8',
    title: 'Twilight Bonfire Evenings',
    category: 'Activities',
    image: RESORT_ASSETS.gallery.bonfire,
    alt: 'Warm glowing bonfire at dusk in the forest',
  },
  {
    id: 'gal-9',
    title: 'Serene Forest Trails',
    category: 'Activities',
    image: RESORT_ASSETS.gallery.nature,
    alt: 'Lush green rainforest walking path',
  },
  {
    id: 'gal-10',
    title: 'Resort Swimming Pool',
    category: 'Activities',
    image: RESORT_ASSETS.gallery.swimmingPool,
    alt: 'Outdoor swimming pool surrounded by tropical greenery at the resort',
  },
];

export const TESTIMONIALS_DATA = [
  {
    id: 'rev-1',
    name: 'Ananya Sharma',
    location: 'Bengaluru (Sample Review)',
    avatar: RESORT_ASSETS.testimonials.guest1,
    rating: 5,
    quote:
      'Waking up to misty Sakleshpur hills from our cottage balcony felt like stepping into another world. Warm hospitality, serene trails, and unforgettable twilight evenings.',
  },
  {
    id: 'rev-2',
    name: 'Rohan Deshmukh',
    location: 'Mumbai (Sample Review)',
    avatar: RESORT_ASSETS.testimonials.guest2,
    rating: 5,
    quote:
      'Our Premium Cottage stay and guided bird-watching walk were extraordinary. Every detail—from the glowing garden pathways to the bonfire—exudes quiet luxury.',
  },
  {
    id: 'rev-3',
    name: 'Meera & Karthik Nair',
    location: 'Kochi (Sample Review)',
    avatar: RESORT_ASSETS.testimonials.guest3,
    rating: 5,
    quote:
      'We booked the Family Villa for a weekend escape and didn’t want to leave. Peaceful, spotless, and deeply connected to the Western Ghats rainforest.',
  },
];
