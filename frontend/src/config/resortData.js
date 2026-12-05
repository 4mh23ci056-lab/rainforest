import { RESORT_ASSETS } from './assets';

export const HERO_SLIDES = [
  {
    id: 'home-only',
    image: '/images/custom-home.jpg',
    alt: 'Rainforest Resort Sakleshpur surrounded by misty Western Ghats greenery',
    eyebrow: 'Best Nature Stay, Adventure & Weekend Getaway',
    title: 'Rainforest Resort',
    location: 'Sakleshpur, Karnataka',
    description:
      'Escape into nature and experience a refreshing holiday at Sakleshpur Rainforest Resort, surrounded by the beautiful greenery, misty hills and scenic landscapes of the Western Ghats in Karnataka.',
  },
];

export const RESORT_HIGHLIGHTS = [
  { id: 'stays', title: 'Comfortable Stays', icon: 'BedDouble' },
  { id: 'dining', title: 'Buffet Meals Included', icon: 'UtensilsCrossed' },
  { id: 'pool', title: 'Swimming Pool & Rain Dance', icon: 'Sparkles' },
  { id: 'adventure', title: 'Kayaking & Rope Adventures', icon: 'Compass' },
  { id: 'nature', title: 'Western Ghats Nature Retreat', icon: 'Trees' },
];

const OVERNIGHT_PACKAGE_INCLUSIONS = [
  'Welcome Drink',
  'Buffet Lunch',
  'Evening Hi-Tea with Snacks',
  'Buffet Dinner',
  'Buffet Breakfast',
  '5 Rope Activities',
  'Kayaking',
  'Pedal Boating',
  'Mud Volleyball',
  'Rain Dance with Music',
  'Swimming Pool',
  'Indoor Games (Carrom, Chess, Foosball, Table Tennis & Ludo)',
  'Outdoor Games (Cricket & Badminton)',
  'Nature Walk',
  'Bonfire with Music',
];

export const ROOMS_DATA = [
  {
    id: 'executive-room',
    name: 'Executive Room',
    subtitle: 'Overnight Stay Package',
    image: RESORT_ASSETS.rooms.executive,
    gallery: [RESORT_ASSETS.rooms.executive, RESORT_ASSETS.about.mountains],
    occupancy: 'Couples & Families',
    price: '₹3,500 per person',
    taxNote: 'Inclusive of all taxes',
    priceLabel: '₹3,500 per person (Inclusive of all taxes)',
    timings: '1:00 PM to 11:00 AM',
    shortDescription:
      'Comfortable overnight Executive Room stay inclusive of all taxes, 5 buffet/snack sessions, and full adventure, water & bonfire activities.',
    description:
      'Enjoy a relaxing overnight stay in our Executive Room from 1:00 PM to 11:00 AM, complete with Welcome Drink, Buffet Lunch, Evening Hi-Tea with Snacks, Buffet Dinner, Buffet Breakfast, water and rope adventure activities, indoor & outdoor games, Nature Walk, and Bonfire with Music.',
    amenities: OVERNIGHT_PACKAGE_INCLUSIONS,
  },
  {
    id: 'duplex-room',
    name: 'Duplex Room',
    subtitle: 'Multi-Level Overnight Stay Package',
    image: RESORT_ASSETS.rooms.duplex,
    gallery: [RESORT_ASSETS.rooms.duplex, RESORT_ASSETS.about.flowers],
    occupancy: 'Families & Groups',
    price: '₹3,500 per person',
    taxNote: 'Inclusive of all taxes',
    priceLabel: '₹3,500 per person (Inclusive of all taxes)',
    timings: '1:00 PM to 11:00 AM',
    shortDescription:
      'Spacious multi-level Duplex Room stay inclusive of all taxes, all buffet meals, adventure activities, games, Nature Walk & Bonfire.',
    description:
      'Designed for families and small groups seeking extra space, our Duplex Room overnight package (1:00 PM to 11:00 AM) includes all freshly prepared buffet meals, 5 Rope Activities, Kayaking, Pedal Boating, Mud Volleyball, Swimming Pool, Rain Dance, games, Nature Walk, and Bonfire with Music.',
    amenities: OVERNIGHT_PACKAGE_INCLUSIONS,
  },
  {
    id: 'dormitory',
    name: 'Dormitory',
    subtitle: 'Group Overnight Stay Package',
    image: RESORT_ASSETS.rooms.dormitory,
    gallery: [RESORT_ASSETS.rooms.dormitory, RESORT_ASSETS.gallery.dining],
    occupancy: 'Friends & Group Travellers',
    price: '₹3,000 per person',
    taxNote: 'Inclusive of all taxes',
    priceLabel: '₹3,000 per person (Inclusive of all taxes)',
    timings: '1:00 PM to 11:00 AM',
    shortDescription:
      'Spacious shared Dormitory stay tailored for friends’ trips and group outings with all meals and adventure activities included.',
    description:
      'Ideal for friends’ weekend trips and corporate or college group outings, the Dormitory overnight stay (1:00 PM to 11:00 AM) includes Welcome Drink, Buffet Lunch, Evening Hi-Tea with Snacks, Buffet Dinner, Buffet Breakfast, adventure activities, indoor & outdoor games, Nature Walk, and Bonfire with Music.',
    amenities: OVERNIGHT_PACKAGE_INCLUSIONS,
  },
  {
    id: 'nature-camping',
    name: 'Nature Camping',
    subtitle: 'Outdoor Tented Stay Package',
    image: RESORT_ASSETS.rooms.camping,
    gallery: [RESORT_ASSETS.rooms.camping, RESORT_ASSETS.activities.bonfire],
    occupancy: 'Nature & Adventure Lovers',
    price: '₹2,200 per person',
    taxNote: 'Inclusive of all taxes',
    priceLabel: '₹2,200 per person (Inclusive of all taxes)',
    timings: '1:00 PM to 11:00 AM',
    shortDescription:
      'Open-air Nature Camping under Sakleshpur’s misty canopy with all buffet meals, water & rope activities, Nature Walk & Bonfire.',
    description:
      'Sleep closer to the Western Ghats rainforest with our Nature Camping package (1:00 PM to 11:00 AM)—inclusive of all taxes, 5 meal & refreshment sessions, 5 Rope Activities, Kayaking, Pedal Boating, Mud Volleyball, Swimming Pool, Rain Dance, indoor/outdoor games, Nature Walk, and Bonfire with Music.',
    amenities: OVERNIGHT_PACKAGE_INCLUSIONS,
  },
  {
    id: 'mini-day-out',
    name: 'Mini Day Out',
    subtitle: 'Day Adventure & Dining Package',
    image: RESORT_ASSETS.rooms.miniDayOut,
    gallery: [RESORT_ASSETS.rooms.miniDayOut, RESORT_ASSETS.activities.kayaking],
    occupancy: 'Day Visitors & Groups',
    price: '₹1,000 per person',
    taxNote: 'Inclusive of all taxes',
    priceLabel: '₹1,000 per person (Inclusive of all taxes)',
    timings: '10:00 AM to 06:00 AM',
    shortDescription:
      'Fun-filled Mini Day Out package with Welcome Drink, Buffet Lunch, Evening Hi-Tea with Snacks, pool, water & adventure activities.',
    description:
      'Perfect for a day trip in Sakleshpur, the Mini Day Out package (10:00 AM to 06:00 AM) includes Welcome Drink, Buffet Lunch, Evening Hi-Tea with Snacks, 5 Rope Activities, Kayaking, Pedal Boating, Mud Volleyball, Rain Dance with Music, Swimming Pool, and Indoor & Outdoor Games.',
    amenities: [
      'Welcome Drink',
      'Buffet Lunch',
      'Evening Hi-Tea with Snacks',
      '5 Rope Activities',
      'Kayaking',
      'Pedal Boating',
      'Mud Volleyball',
      'Rain Dance with Music',
      'Swimming Pool',
      'Indoor Games (Carrom, Chess, Foosball, Table Tennis & Ludo)',
      'Outdoor Games (Cricket & Badminton)',
    ],
  },
  {
    id: 'max-day-out',
    name: 'Max Day Out',
    subtitle: 'Full-Day Adventure & Dining Package',
    image: RESORT_ASSETS.rooms.maxDayOut,
    gallery: [RESORT_ASSETS.rooms.maxDayOut, RESORT_ASSETS.activities.swimmingPool],
    occupancy: 'Day Visitors & Groups',
    price: '₹1,200 per person',
    taxNote: 'Inclusive of all taxes',
    priceLabel: '₹1,200 per person (Inclusive of all taxes)',
    timings: '09:00 AM to 06:00 AM',
    shortDescription:
      'Extended Max Day Out package featuring Buffet Breakfast, Welcome Drink, Buffet Lunch, Evening Hi-Tea with Snacks & full activities.',
    description:
      'Make the most of a full day at Sakleshpur Rainforest Resort with our Max Day Out package (09:00 AM to 06:00 AM), featuring Welcome Drink, Buffet Breakfast, Buffet Lunch, Evening Hi-Tea with Snacks, 5 Rope Activities, Kayaking, Pedal Boating, Mud Volleyball, Rain Dance with Music, Swimming Pool, and Indoor & Outdoor Games.',
    amenities: [
      'Welcome Drink',
      'Buffet Breakfast',
      'Buffet Lunch',
      'Evening Hi-Tea with Snacks',
      '5 Rope Activities',
      'Kayaking',
      'Pedal Boating',
      'Mud Volleyball',
      'Rain Dance with Music',
      'Swimming Pool',
      'Indoor Games (Carrom, Chess, Foosball, Table Tennis & Ludo)',
      'Outdoor Games (Cricket & Badminton)',
    ],
  },
];

export const ACTIVITIES_DATA = [
  {
    id: 'trekking',
    title: 'Mountain Trekking',
    featured: true,
    badge: 'ADVENTURE EXPERIENCE',
    image: RESORT_ASSETS.activities.trekking,
    duration: 'Guided Outdoor Trail',
    difficulty: 'All Guests',
    shortDescription:
      'Explore scenic trails surrounded by breathtaking Western Ghats rainforest landscapes and misty hills.',
    details:
      'Discover scenic mountain landscapes and lush trails around Sakleshpur Rainforest Resort, complemented by thrilling rope adventure activities, kayaking, and pedal boating.',
    highlights: [
      'Misty Western Ghats mountain trails',
      'Scenic viewpoints & lush rainforest greenery',
      'Paired with Rope Adventure, Kayaking & Pedal Boating',
    ],
  },
  {
    id: 'nature-walk',
    title: 'Nature Walk',
    image: RESORT_ASSETS.activities.natureWalk,
    duration: 'Refreshing Walk',
    difficulty: 'All Guests',
    shortDescription:
      'Explore lush green coffee plantations, dense canopies, and the peaceful beauty of the Western Ghats.',
    details:
      'Unwind on a refreshing Nature Walk surrounded by Sakleshpur’s lush greenery, misty hills, and tranquil forest pathways.',
    highlights: [
      'Scenic Western Ghats greenery',
      'Peaceful pathways & fresh mountain air',
      'Ideal for nature lovers & photography',
    ],
  },
  {
    id: 'bonfire',
    title: 'Bonfire with Music',
    image: RESORT_ASSETS.activities.bonfire,
    duration: 'Evening Session',
    difficulty: 'All Guests',
    shortDescription:
      'Enjoy magical evenings with warmth, music, relaxation, and nature under the night sky.',
    details:
      'Gather with friends and family around a warm Bonfire with Music—an unforgettable evening experience following freshly prepared Evening Hi-Tea with Snacks and leading into Buffet Dinner.',
    highlights: [
      'Warm outdoor bonfire with music',
      'Great for families, couples & friend groups',
      'Relaxing nighttime forest ambiance',
    ],
  },
  {
    id: 'bird-watching',
    title: 'Bird Watching',
    image: RESORT_ASSETS.activities.birdWatching,
    duration: 'Morning & Dusk',
    difficulty: 'Nature Lovers',
    shortDescription:
      'Discover the colourful wildlife of the Western Ghats amidst lush green coffee plantations and dense forests.',
    details:
      'Spot vibrant Western Ghats birds amidst peaceful greenery, or spend quality time with friends and family enjoying Mud Volleyball, Cricket, Badminton, Carrom, Chess, Foosball, Table Tennis, and Ludo.',
    highlights: [
      'Colourful Western Ghats wildlife & birds',
      'Dense forest canopy & serene nature surroundings',
      'Complemented by full indoor & outdoor recreational games',
    ],
  },
  {
    id: 'swimming-pool',
    title: 'Swimming Pool',
    image: RESORT_ASSETS.activities.swimmingPool,
    duration: 'Daytime & Evening',
    difficulty: 'All Guests',
    shortDescription:
      'Take a refreshing dip in the swimming pool surrounded by lush greenery and enjoy Rain Dance with Music.',
    details:
      'Relax by the resort swimming pool surrounded by the greenery of Sakleshpur, or turn up the energy with Rain Dance with Music during your getaway.',
    highlights: [
      'Swimming Pool surrounded by lush greenery',
      'Rain Dance with Music',
      'Refreshing retreat for families, couples & groups',
    ],
  },
];

export const ALL_RESORT_ACTIVITIES = [
  {
    id: 'rope-adventure',
    title: 'Rope Adventure Activities',
    image: RESORT_ASSETS.activities.ropeAdventure,
  },
  { id: 'kayaking', title: 'Kayaking', image: RESORT_ASSETS.activities.kayaking },
  {
    id: 'pedal-boating',
    title: 'Pedal Boating',
    image: RESORT_ASSETS.activities.pedalBoating,
  },
  {
    id: 'mud-volleyball',
    title: 'Mud Volleyball',
    image: RESORT_ASSETS.activities.mudVolleyball,
  },
  {
    id: 'rain-dance',
    title: 'Rain Dance with Music',
    image: RESORT_ASSETS.activities.rainDance,
  },
  {
    id: 'swimming-pool',
    title: 'Swimming Pool',
    image: RESORT_ASSETS.activities.swimmingPool,
  },
  {
    id: 'nature-walk',
    title: 'Nature Walk',
    image: RESORT_ASSETS.activities.natureWalk,
  },
  {
    id: 'bonfire',
    title: 'Bonfire with Music',
    image: RESORT_ASSETS.activities.bonfire,
  },
  { id: 'cricket', title: 'Cricket', image: RESORT_ASSETS.activities.cricket },
  { id: 'badminton', title: 'Badminton', image: RESORT_ASSETS.activities.badminton },
  { id: 'carrom', title: 'Carrom', image: RESORT_ASSETS.activities.carrom },
  { id: 'chess', title: 'Chess', image: RESORT_ASSETS.activities.chess },
  { id: 'foosball', title: 'Foosball', image: RESORT_ASSETS.activities.foosball },
  {
    id: 'table-tennis',
    title: 'Table Tennis',
    image: RESORT_ASSETS.activities.tableTennis,
  },
  { id: 'ludo', title: 'Ludo', image: RESORT_ASSETS.activities.ludo },
];

export const DINING_INCLUSIONS = [
  'Welcome Drink',
  'Buffet Lunch',
  'Evening Hi-Tea with Snacks',
  'Buffet Dinner',
  'Buffet Breakfast',
];

export const GETAWAY_AUDIENCE = [
  'Family Holidays',
  'Couples Getaways',
  "Friends' Weekend Trips",
  'Group Stays',
  'Nature Lovers',
  'Adventure Enthusiasts',
  'Relaxing Hill Station Holidays',
];

export const WHY_CHOOSE_POINTS = [
  'Comfortable accommodation options for different group sizes',
  'Premium and budget-friendly stay choices',
  'Delicious buffet meals',
  'Swimming pool and rain dance with music',
  'Kayaking and pedal boating',
  'Rope adventure activities',
  'Indoor and outdoor recreational games',
  'Nature walks and bonfire experiences',
  'Access to popular sightseeing attractions around Sakleshpur',
  'Ideal for families, couples, friends and group travellers',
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
    title: 'Buffet Meals & Dining',
    category: 'Dining',
    image: RESORT_ASSETS.gallery.dining,
    alt: 'Outdoor dining experience at Rainforest Resort Sakleshpur',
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
    title: 'Comfortable Resort Cottages',
    category: 'Rooms',
    image: RESORT_ASSETS.gallery.cottage,
    alt: 'Comfortable cottages nestled in the rainforest',
  },
  {
    id: 'gal-8',
    title: 'Bonfire with Music',
    category: 'Activities',
    image: RESORT_ASSETS.gallery.bonfire,
    alt: 'Warm glowing bonfire at dusk in the forest',
  },
  {
    id: 'gal-9',
    title: 'Serene Nature Walk Trails',
    category: 'Activities',
    image: RESORT_ASSETS.gallery.nature,
    alt: 'Lush green rainforest walking path',
  },
  {
    id: 'gal-10',
    title: 'Resort Swimming Pool',
    category: 'Activities',
    image: RESORT_ASSETS.gallery.swimmingPool,
    alt: 'Outdoor swimming pool surrounded by tall rainforest trees at night',
  },
];

export const TESTIMONIALS_DATA = [
  {
    id: 'rev-1',
    name: 'Ananya Sharma',
    location: 'Mysore',
    avatar: RESORT_ASSETS.testimonials.guest1,
    rating: 5,
    quote:
      'A wonderful nature stay in Sakleshpur! We loved the comfortable rooms, freshly prepared buffet meals, swimming pool, and evening bonfire with music.',
  },
  {
    id: 'rev-2',
    name: 'Rohan Deshmukh',
    location: 'Bangalore',
    avatar: RESORT_ASSETS.testimonials.guest2,
    rating: 5,
    quote:
      'The best weekend getaway from Bangalore! Kayaking, pedal boating, rope adventure activities, and mud volleyball kept our whole group entertained all weekend.',
  },
  {
    id: 'rev-3',
    name: 'Meera & Karthik Nair',
    location: 'Hassan',
    avatar: RESORT_ASSETS.testimonials.guest3,
    rating: 5,
    quote:
      'We booked the Family Villa for a family holiday and loved everything—great buffet food from welcome drink to breakfast, rain dance with music, and misty Western Ghats views.',
  },
];
