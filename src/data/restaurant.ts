/**
 * Centralized editable configuration for Tulja Classic (Goa).
 * Update the placeholder fields below with your exact business details,
 * phone number, WhatsApp number, opening hours, Google rating, menu prices,
 * and owner details.
 */

export type PageRoute = 'home' | 'menu' | 'gallery' | 'about' | 'contact';

export type MenuCategory =
  | 'Starters'
  | 'Goan & Indian Mains'
  | 'Tandoor & Breads'
  | 'Rice & Biryanis'
  | 'Seafood'
  | 'Snacks'
  | 'Beverages';

export type GalleryCategory = 'Dining' | 'Dishes' | 'Exterior' | 'Events';

export const RESTAURANT_IMAGES = {
  heroDining: '/src/assets/images/hero_tulja_dining_1798644627518.jpg',
  goanSeafood: '/src/assets/images/dish_goan_seafood_1798644628645.jpg',
  tandoorBiryani: '/src/assets/images/dish_tandoor_biryani_1798644627959.jpg',
  startersFeast: '/src/assets/images/dish_starters_feast_1798644628101.jpg',
  exteriorDusk: '/src/assets/images/venue_exterior_dusk_1798644630320.jpg',
  familyBanquet: '/src/assets/images/event_family_banquet_1798644630379.jpg',
} as const;

export const RESTAURANT = {
  name: 'Tulja Classic',
  tagline: 'Warm Goan hospitality, coastal flavours, and unhurried family dining.',
  subTagline: 'Classic family kitchen in the heart of Goa',

  // Exact GPS coordinates
  coordinates: {
    lat: 15.3772543,
    lng: 73.9071234,
    label: '15.3772543, 73.9071234',
  },

  // Exact Satellite View Google Map iframe URL (zoom level 20)
  mapEmbedUrl:
    'https://maps.google.com/maps?q=15.3772543,73.9071234&t=k&z=20&ie=UTF8&iwloc=&output=embed',

  // Google Maps links
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=15.3772543,73.9071234',
  openMapUrl: 'https://www.google.com/maps?q=15.3772543,73.9071234',
  writeReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=15.3772543,73.9071234',

  // EDITABLE CONTACT PLACEHOLDERS
  address: {
    line1: '[House No. / Building Name, Street Road]',
    line2: '[Landmark / Area, South Goa]',
    cityStatePin: 'Goa – [403XXX], India',
    fullFormatted:
      '[House No. / Building Name, Street Road], [Landmark / Area], Goa – [403XXX]',
  },

  phone: {
    display: '+91 [XXXXX XXXXX]',
    telHref: 'tel:+910000000000', // Replace with real digits, e.g. tel:+919822123456
    whatsappNumber: '910000000000', // Country code + number, no '+' or spaces
    whatsappMessage:
      'Hello Tulja Classic, I would like to inquire about a table reservation.',
  },

  email: '[hello@tuljaclassic.in]',

  // EDITABLE OPENING HOURS PLACEHOLDERS
  hours: [
    {days: 'Monday – Thursday', time: '[11:30 AM – 11:00 PM]'},
    {days: 'Friday – Sunday', time: '[11:30 AM – 11:30 PM]'},
    {days: 'Lunch Service', time: '[12:00 PM – 3:30 PM]'},
    {days: 'Dinner Service', time: '[6:30 PM – 11:00 PM]'},
  ],
  hoursSummary: 'Open Daily · [11:30 AM – 11:00 PM]',

  // EDITABLE GOOGLE RATING PLACEHOLDER
  rating: {
    score: '[4.X]',
    reviewCount: '[XXX+]',
    sourceLabel: 'Google Reviews (editable placeholder)',
  },

  // EDITABLE OWNER DETAILS PLACEHOLDERS
  owner: {
    name: '[Owner Full Name]',
    role: 'Founder & Host, Tulja Classic',
    since: '[Est. Year]',
    shortQuote:
      'Every table at Tulja Classic is prepared the way we welcome guests home — with fresh coastal produce, honest spices, and unhurried warmth.',
    fullStory: [
      '[Replace this paragraph with the founder’s personal story — how Tulja Classic began, the family traditions behind the kitchen, and the connection to Goa’s dining community.]',
      'Over the years, our promise has remained unchanged: serve comforting Goan seafood, classic Indian curries, and charcoal-kissed tandoor favourites at honest prices in a space where grandparents, parents, and children all feel at ease.',
    ],
    photoNote: 'Owner portrait placeholder — replace with a photo in src/assets/images/',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? RESTAURANT.phone.whatsappMessage,
  );
  return `https://wa.me/${RESTAURANT.phone.whatsappNumber}?text=${message}`;
}

export const HIGHLIGHTS = [
  {
    title: 'Fresh Coastal Catch',
    detail: 'Daily Goan fish curry, rava-fried kingfish, and masala prawns prepared to order.',
  },
  {
    title: 'Family Dining Hall',
    detail: 'Spacious seating designed for relaxed lunches, birthdays, and weekend gatherings.',
  },
  {
    title: 'Live Clay Tandoor',
    detail: 'Smoky tikkas, kebabs, and blistered butter garlic naan served straight from the oven.',
  },
  {
    title: 'Easy Access & Parking',
    detail: 'Located at 15.3772543, 73.9071234 with satellite pin navigation for hassle-free arrival.',
  },
] as const;

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string; // Editable ₹ price placeholder or starter figure
  dietary: 'Veg' | 'Non-Veg' | 'Seafood';
  description: string;
  featured?: boolean;
  chefPick?: boolean;
  image?: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Goan & Indian Mains',
  'Tandoor & Breads',
  'Rice & Biryanis',
  'Seafood',
  'Snacks',
  'Beverages',
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-1',
    name: 'Butter Garlic Prawns',
    category: 'Starters',
    price: '₹[420]',
    dietary: 'Seafood',
    description: 'Succulent coastal prawns tossed in roasted garlic butter, cracked pepper, and fresh coriander.',
    featured: true,
    chefPick: true,
    image: RESTAURANT_IMAGES.startersFeast,
  },
  {
    id: 'st-2',
    name: 'Paneer Tikka Classic',
    category: 'Starters',
    price: '₹[290]',
    dietary: 'Veg',
    description: 'Cottage cheese cubes marinated in hung curd, saffron, and carom seeds, charred over live coals.',
    chefPick: true,
  },
  {
    id: 'st-3',
    name: 'Crispy Masala Calamari',
    category: 'Starters',
    price: '₹[360]',
    dietary: 'Seafood',
    description: 'Tender squid rings flash-fried with curry leaves, dry red chillies, and coastal masala dust.',
  },
  {
    id: 'st-4',
    name: 'Chicken Cafreal Dry',
    category: 'Starters',
    price: '₹[340]',
    dietary: 'Non-Veg',
    description: 'Goan coriander-mint marinated chicken bites slow-roasted with warm cinnamon and clove.',
  },
  {
    id: 'st-5',
    name: 'Hara Bhara Kebab',
    category: 'Starters',
    price: '₹[240]',
    dietary: 'Veg',
    description: 'Spinach, green pea, and roasted chana patties served crisp with mint-coriander chutney.',
  },

  // Goan & Indian Mains
  {
    id: 'mn-1',
    name: 'Goan Fish Curry',
    category: 'Goan & Indian Mains',
    price: '₹[390]',
    dietary: 'Seafood',
    description: 'Traditional coconut and Kashmiri red chilli gravy simmered with sour kokum and fresh catch.',
    featured: true,
    chefPick: true,
    image: RESTAURANT_IMAGES.goanSeafood,
  },
  {
    id: 'mn-2',
    name: 'Chicken Xacuti',
    category: 'Goan & Indian Mains',
    price: '₹[360]',
    dietary: 'Non-Veg',
    description: 'Slow-roasted grated coconut, poppy seed, and star anise gravy in classic Goan style.',
    chefPick: true,
  },
  {
    id: 'mn-3',
    name: 'Murgh Makhani (Butter Chicken)',
    category: 'Goan & Indian Mains',
    price: '₹[380]',
    dietary: 'Non-Veg',
    description: 'Char-grilled chicken simmered in velvety tomato-cashew gravy finished with kasuri methi.',
  },
  {
    id: 'mn-4',
    name: 'Paneer Kolhapuri',
    category: 'Goan & Indian Mains',
    price: '₹[310]',
    dietary: 'Veg',
    description: 'Rich spiced gravy with roasted dry coconut, sesame, and fresh paneer cubes.',
  },
  {
    id: 'mn-5',
    name: 'Dal Tadka & Dal Makhani',
    category: 'Goan & Indian Mains',
    price: '₹[230]',
    dietary: 'Veg',
    description: 'Slow-simmered lentils tempered in clarified ghee, cumin, garlic, and toasted red chillies.',
  },

  // Tandoor & Breads
  {
    id: 'tb-1',
    name: 'Tandoori Chicken (Half / Full)',
    category: 'Tandoor & Breads',
    price: '₹[320 / 590]',
    dietary: 'Non-Veg',
    description: 'Overnight-marinated bone-in chicken roasted crisp in our clay tandoor with pickled onions.',
    featured: true,
    chefPick: true,
    image: RESTAURANT_IMAGES.tandoorBiryani,
  },
  {
    id: 'tb-2',
    name: 'Butter Garlic Naan',
    category: 'Tandoor & Breads',
    price: '₹[85]',
    dietary: 'Veg',
    description: 'Hand-stretched refined flour flatbread brushed with minced garlic, coriander, and butter.',
  },
  {
    id: 'tb-3',
    name: 'Lachha Paratha',
    category: 'Tandoor & Breads',
    price: '₹[75]',
    dietary: 'Veg',
    description: 'Flaky multi-layered whole wheat bread baked golden against the tandoor wall.',
  },
  {
    id: 'tb-4',
    name: 'Tandoori Roti (Plain / Butter)',
    category: 'Tandoor & Breads',
    price: '₹[40 / 55]',
    dietary: 'Veg',
    description: 'Whole wheat flatbread cooked crisp and served warm straight to the table.',
  },
  {
    id: 'tb-5',
    name: 'Cheese Chilli Kulcha',
    category: 'Tandoor & Breads',
    price: '₹[110]',
    dietary: 'Veg',
    description: 'Soft leavened bread stuffed with mild melted cheese, green chillies, and fresh herbs.',
  },

  // Rice & Biryanis
  {
    id: 'rb-1',
    name: 'Tulja Dum Chicken Biryani',
    category: 'Rice & Biryanis',
    price: '₹[370]',
    dietary: 'Non-Veg',
    description: 'Long-grain saffron basmati layered with spiced chicken, caramelized onions, and mint in a handi.',
    featured: true,
    chefPick: true,
    image: RESTAURANT_IMAGES.tandoorBiryani,
  },
  {
    id: 'rb-2',
    name: 'Goan Prawn Biryani',
    category: 'Rice & Biryanis',
    price: '₹[440]',
    dietary: 'Seafood',
    description: 'Fragrant basmati slow-cooked with marinated coastal prawns, whole spices, and raita.',
  },
  {
    id: 'rb-3',
    name: 'Subz Handi Biryani',
    category: 'Rice & Biryanis',
    price: '₹[290]',
    dietary: 'Veg',
    description: 'Seasonal vegetables and paneer cubes sealed with aromatic saffron rice and fried shallots.',
  },
  {
    id: 'rb-4',
    name: 'Jeera Rice / Steamed Rice',
    category: 'Rice & Biryanis',
    price: '₹[170 / 130]',
    dietary: 'Veg',
    description: 'Fluffy steamed or cumin-tempered rice, ideal alongside Goan fish curry or dal.',
  },

  // Seafood
  {
    id: 'sf-1',
    name: 'Rava-Fried Kingfish (Surmai)',
    category: 'Seafood',
    price: '₹[480]',
    dietary: 'Seafood',
    description: 'Fresh kingfish steak coated in tangy red masala and fine semolina, pan-fried crisp.',
    featured: true,
    chefPick: true,
    image: RESTAURANT_IMAGES.goanSeafood,
  },
  {
    id: 'sf-2',
    name: 'Goan Fish Thali',
    category: 'Seafood',
    price: '₹[350]',
    dietary: 'Seafood',
    description: 'Complete coastal meal with fish curry, fried catch, rice, dry bhaji, kismur, and sol kadhi.',
    chefPick: true,
  },
  {
    id: 'sf-3',
    name: 'Prawn Balchão',
    category: 'Seafood',
    price: '₹[430]',
    dietary: 'Seafood',
    description: 'Fiery, tangy pickled prawn preparation cooked with palm vinegar and whole Goan spices.',
  },
  {
    id: 'sf-4',
    name: 'Pomfret Recheado',
    category: 'Seafood',
    price: '₹[560]',
    dietary: 'Seafood',
    description: 'Whole silver pomfret stuffed with house-ground Goan recheado masala and charred to perfection.',
  },
  {
    id: 'sf-5',
    name: 'Crab Xec Xec',
    category: 'Seafood',
    price: '₹[520]',
    dietary: 'Seafood',
    description: 'Sweet coastal crab simmered in deeply roasted coconut, tamarind, and aromatic masala.',
  },

  // Snacks
  {
    id: 'sn-1',
    name: 'Masala Fry Papad / Roasted Papad',
    category: 'Snacks',
    price: '₹[90 / 50]',
    dietary: 'Veg',
    description: 'Crisp lentil wafers topped with finely diced onion, tomato, coriander, and chaat masala.',
  },
  {
    id: 'sn-2',
    name: 'Chicken Lollipop',
    category: 'Snacks',
    price: '₹[290]',
    dietary: 'Non-Veg',
    description: 'Crispy drumettes tossed with mild garlic-ginger glaze, ideal for sharing at the table.',
  },
  {
    id: 'sn-3',
    name: 'Goan Poi & Butter Garlic Mushrooms',
    category: 'Snacks',
    price: '₹[240]',
    dietary: 'Veg',
    description: 'Warm local Goan poi bread served alongside herbed garlic-butter sautéed mushrooms.',
  },
  {
    id: 'sn-4',
    name: 'Paneer Crispy / Chilli',
    category: 'Snacks',
    price: '₹[260]',
    dietary: 'Veg',
    description: 'Wok-tossed cottage cheese fingers with bell peppers, spring onion, and tangy house sauce.',
  },
  {
    id: 'sn-5',
    name: 'Classic French Fries',
    category: 'Snacks',
    price: '₹[160]',
    dietary: 'Veg',
    description: 'Golden salted potato fries served warm for younger diners and casual snacking.',
  },

  // Beverages
  {
    id: 'bv-1',
    name: 'Chilled Sol Kadhi',
    category: 'Beverages',
    price: '₹[110]',
    dietary: 'Veg',
    description: 'Cooling coastal digestif crafted from kokum extract, fresh coconut milk, garlic, and coriander.',
    featured: true,
    chefPick: true,
    image: RESTAURANT_IMAGES.goanSeafood,
  },
  {
    id: 'bv-2',
    name: 'Kokum Sharbat',
    category: 'Beverages',
    price: '₹[90]',
    dietary: 'Veg',
    description: 'Refreshing sweet-and-tangy Goan kokum cooler served over ice with roasted cumin.',
  },
  {
    id: 'bv-3',
    name: 'Fresh Lime Soda (Sweet / Salt)',
    category: 'Beverages',
    price: '₹[85]',
    dietary: 'Veg',
    description: 'Freshly squeezed coastal lime topped with sparkling soda.',
  },
  {
    id: 'bv-4',
    name: 'Mango Lassi (Seasonal)',
    category: 'Beverages',
    price: '₹[140]',
    dietary: 'Veg',
    description: 'Thick chilled yogurt blended with ripe Goan Alphonso mango and a pinch of cardamom.',
  },
  {
    id: 'bv-5',
    name: 'Masala Chai / Filter Coffee',
    category: 'Beverages',
    price: '₹[60 / 80]',
    dietary: 'Veg',
    description: 'Spiced milk tea or aromatic South Indian style hot coffee brewed fresh.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  src: string;
  aspect: 'wide' | 'standard';
}

export const GALLERY_CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Dining',
  'Dishes',
  'Exterior',
  'Events',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Main Family Dining Hall',
    category: 'Dining',
    caption: 'Warm brass lanterns, burgundy seating, and arched verandas set the evening mood.',
    src: RESTAURANT_IMAGES.heroDining,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Goan Kingfish Curry & Sol Kadhi',
    category: 'Dishes',
    caption: 'Traditional coconut fish curry paired with crisp rava-fried surmai and chilled sol kadhi.',
    src: RESTAURANT_IMAGES.goanSeafood,
    aspect: 'standard',
  },
  {
    id: 'gal-3',
    title: 'Saffron Handi Biryani & Tandoor',
    category: 'Dishes',
    caption: 'Steaming copper handi biryani served alongside blistered garlic naan and tikka skewers.',
    src: RESTAURANT_IMAGES.tandoorBiryani,
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Arched Exterior at Twilight',
    category: 'Exterior',
    caption: 'Portuguese-Goan arches framed by bougainvillea and warm doorway lanterns.',
    src: RESTAURANT_IMAGES.exteriorDusk,
    aspect: 'wide',
  },
  {
    id: 'gal-5',
    title: 'Coastal Starters Platter',
    category: 'Dishes',
    caption: 'Butter garlic prawns, smoky paneer tikka, and crispy masala calamari for the table.',
    src: RESTAURANT_IMAGES.startersFeast,
    aspect: 'standard',
  },
  {
    id: 'gal-6',
    title: 'Private Family Celebrations',
    category: 'Events',
    caption: 'Candlelit long-table dining prepared for birthdays, anniversaries, and reunions.',
    src: RESTAURANT_IMAGES.familyBanquet,
    aspect: 'standard',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  context: string;
  rating: number;
  dateLabel: string;
  quote: string;
}

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Sample Guest — Priya Deshmukh',
    context: 'Family dinner · Margao',
    rating: 5,
    dateLabel: 'Sample Review',
    quote:
      'We brought our parents and kids for a Sunday dinner. The Goan fish curry and butter garlic prawns were fresh and well-balanced, and the staff made everyone feel completely at home.',
  },
  {
    id: 'rev-2',
    author: 'Sample Guest — Rohan Kulkarni',
    context: 'Seafood & biryani · Panaji',
    rating: 5,
    dateLabel: 'Sample Review',
    quote:
      'The rava-fried kingfish was crisp outside and tender inside, and the sol kadhi ended the meal nicely. Warm lighting, comfortable seating, and quick service.',
  },
  {
    id: 'rev-3',
    author: 'Sample Guest — Maria Fernandes',
    context: 'Birthday gathering · South Goa',
    rating: 5,
    dateLabel: 'Sample Review',
    quote:
      'Hosted our anniversary dinner with twelve family members here. Easy to locate with the map pin, generous portions for sharing, and genuine Goan hospitality throughout.',
  },
  {
    id: 'rev-4',
    author: 'Sample Guest — Aditya Nair',
    context: 'Tandoor dinner · Visiting Goa',
    rating: 4,
    dateLabel: 'Sample Review',
    quote:
      'Lovely family-friendly spot away from the noisy beach shacks. Tandoori chicken, garlic naan, and the saffron biryani all arrived piping hot.',
  },
];
