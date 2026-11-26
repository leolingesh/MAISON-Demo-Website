export const RESTAURANT_INFO = {
  name: 'MAISON',
  tagline: 'An Extraordinary Dining Experience.',
  description: 'MAISON is a celebration of culinary artistry, where Parisian haute gastronomy converges with the heritage spice arts of Tamil Nadu and royal India in an atmosphere of quiet luxury.',
  phone: '+91 98765 43210',
  displayPhone: '+91 98765 43210',
  whatsappNumber: '919876543210',
  whatsappMessage: 'Hello MAISON, I would like to inquire about booking a table / private dining experience.',
  email: 'concierge@maison-dining.com',
  address: {
    line1: '7th Floor, The Pavilion Boulevard',
    area: 'Heritage District, Bandra West',
    city: 'Mumbai',
    pincode: '400050',
    country: 'India'
  },
  openingHours: [
    { day: 'Tuesday – Friday', lunch: '12:30 PM – 03:30 PM', dinner: '07:00 PM – 11:45 PM' },
    { day: 'Saturday – Sunday', lunch: '12:00 PM – 04:00 PM', dinner: '07:00 PM – 12:00 AM' },
    { day: 'Monday', lunch: 'Closed', dinner: 'Private Salon Events Only' }
  ],
  dressCode: 'Elegant Formal or Smart Sophisticated. Jackets recommended for gentlemen. Athletic apparel, beachwear, and flip-flops are politely declined.',
  valetParking: 'Complimentary white-glove valet parking available at the grand portico entrance.',
  corkagePolicy: 'Our sommelier accommodates two bottles of bespoke private vintage per party with a cellar service fee of ₹2,500 per bottle.'
};

export const CHEF_PROFILE = {
  name: 'Chef Laurent & Chef Vigneshwar',
  titles: 'Culinary Directors & Master Gastronomes',
  bio: 'Trained in Paris under triple-starred Michelin mentors and rooted in the ancestral spice vaults of Chettinad and Madurai, Chef Laurent and Chef Vigneshwar unite French classical discipline with the evocative, complex terroir of Tamil Nadu and imperial India. Every dish bridges the velvet finesse of French reductions with the aromatic alchemy of stone-ground Tellicherry pepper, fresh kalpasi, and cold-pressed sesame oil.',
  quote: 'When classical French reduction techniques converge with the soul-stirring depth of Tamil stone-ground spices, dining ceases to be a meal—it becomes an indelible memory.',
  experienceYears: 18,
  image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=80',
  awards: [
    'Michelin 3-Star Selected Contender',
    'Best Franco-Asian Culinary Innovation 2025',
    'Asia’s Top 50 Gastronomic Destinations 2025',
    'Tamil Nadu Gastronomic Heritage Award 2024'
  ]
};

export const RESTAURANT_STATS = [
  { value: 3, suffix: ' Stars', label: 'Michelin Excellence Standard', description: 'Curated by global master chefs' },
  { value: 18, suffix: '+ Years', label: 'Culinary Mastery', description: 'Centuries of combined heritage' },
  { value: 45, suffix: '+ Labels', label: 'Cellar Pairings', description: 'Rare Grand Cru & Biodynamic vintages' },
  { value: 99, suffix: '%', label: 'Patron Delight', description: 'Acclaimed by discerning gourmands' }
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'The Grand Salon Noir',
    category: 'Restaurant Interiors',
    description: 'Bespoke hand-blown amber chandeliers suspended above brushed bronze and obsidian stone tables.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 2,
    title: 'Boeuf Bourguignon Grand Cru',
    category: 'Signature Dishes',
    description: 'Slow-braised beef shank in Premier Cru Pinot Noir paired with Robuchon pomme purée.',
    image: 'https://images.unsplash.com/photo-1534939561126-855b8675edd7?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 3,
    title: 'The Sommelier’s Vault',
    category: 'Dining Experiences',
    description: 'Over 1,200 temperature-controlled Grand Cru bottles selected from prestigious worldwide terroirs.',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 4,
    title: 'Chettinad Kozhi & Spice Roasting',
    category: 'Chef Preparation',
    description: 'Live stone-grinding of kalpasi, star anise, and whole Tellicherry pepper over Binchotan coals.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 5,
    title: 'Madurai Kari Dosa Presentation',
    category: 'Signature Dishes',
    description: 'Silken three-layered crispy dosa loaded with tender country egg and spiced minced lamb.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 6,
    title: 'The Private Atrium Terrace',
    category: 'Restaurant Interiors',
    description: 'Candlelit al fresco sanctuary overlooking serene reflective lotus pools and city skylines.',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 7,
    title: 'French Valrhona Soufflé Finishing',
    category: 'Chef Preparation',
    description: 'Artisanal tableside flambé of Grand Marnier poured over warm molten dark chocolate.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 8,
    title: 'Evening Atmosphere & Live Jazz',
    category: 'Dining Experiences',
    description: 'Intimate acoustic double-bass and vintage saxophone accompanying dinner services.',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote: 'The confluence of French Boeuf Bourguignon and Chettinad Kozhi Varuval on the same menu is a triumph. MAISON sets a new world standard for haute fusion dining.',
    author: 'Eleanor Vance',
    title: 'Senior Gastronomy Critic, Michelin Journal',
    rating: 5,
    verifiedLabel: 'Verified Tasting Menu Review'
  },
  {
    id: 2,
    quote: 'From the Madurai Kari Dosa to the Grand Cru Chocolate Soufflé, the precision in texture, spice restraint, and presentation was astonishing.',
    author: 'Vikramaditya Singhania',
    title: 'Private Collector & Connoisseur',
    rating: 5,
    verifiedLabel: 'Private Salon Patron'
  },
  {
    id: 3,
    quote: 'The wine curation is breathtaking. Pairing a Madurai Mutton Chukka with an Australian Shiraz and finishing with Elaneer Payasam was pure perfection.',
    author: 'Camille de Montparnasse',
    title: 'International Sommelier Guild',
    rating: 5,
    verifiedLabel: 'Chef’s Table Patron'
  }
];

export const FAQS = [
  {
    question: 'How far in advance can reservations be made?',
    answer: 'Reservations open 30 days in advance at 10:00 AM IST daily. For the exclusive Chef’s Table and Private Salon (accommodating up to 14 guests), advance booking of 4 to 6 weeks is recommended.'
  },
  {
    question: 'What is the restaurant dress code?',
    answer: 'MAISON maintains an elegant formal or smart sophisticated dress code. We kindly request gentlemen to wear collared shirts and trousers with closed footwear. Athletic apparel, beachwear, shorts, and flip-flops are politely declined.'
  },
  {
    question: 'Do you accommodate dietary restrictions and allergies?',
    answer: 'Yes, with absolute precision. When completing your reservation, please specify all allergies or dietary philosophies (vegetarian, vegan, Jain-friendly, gluten-free, shellfish, nut allergies). Our culinary team designs dedicated bespoke tasting menus.'
  },
  {
    question: 'Are children permitted in the main dining salon?',
    answer: 'To preserve our tranquil, contemplative dining ambiance, guests aged 10 and above are warmly welcomed in the main salon. Families with younger children are invited to reserve our private dining salons.'
  },
  {
    question: 'Is valet parking and private chauffeur service available?',
    answer: 'Yes, MAISON provides complimentary white-glove valet parking and private vehicle staging under covered portico canopies.'
  },
  {
    question: 'What is your cancellation and modification policy?',
    answer: 'Reservations can be modified or cancelled without penalty up to 24 hours prior to your seating. For the Chef’s Table and groups exceeding 6 guests, a 48-hour notice is appreciated.'
  }
];
