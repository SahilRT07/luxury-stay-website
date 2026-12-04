import { images } from './images';

// Change code/locale to re-price the whole site (e.g. INR / en-IN).
export const currency = { code: 'INR', locale: 'en-IN' };

export const roomCategories = ['Rooms', 'Suites', 'Villas'];

export const sortOptions = [
  { value: 'recommended', label: 'Recommended', compare: () => 0 },
  { value: 'price-asc', label: 'Price: low to high', compare: (a, b) => a.priceFrom - b.priceFrom },
  { value: 'price-desc', label: 'Price: high to low', compare: (a, b) => b.priceFrom - a.priceFrom },
  { value: 'size-desc', label: 'Largest first', compare: (a, b) => b.size - a.size },
  { value: 'guests-desc', label: 'Most guests', compare: (a, b) => b.guests - a.guests },
];

// All values are fictional demo content. size is in square metres.
// `features` are keys into the catalogue in data/roomFeatures.js.
export const rooms = [
  {
    slug: 'deluxe-garden-room',
    name: 'Deluxe Garden Room',
    category: 'Rooms',
    tagline: 'A private terrace and the quietest corner of the property.',
    description: 'A calm retreat with a private terrace that opens onto the gardens.',
    longDescription: [
      'Soft light, natural textures and a terrace of your own make this the most peaceful room on the property. Mornings begin with birdsong and the scent of the gardens.',
      'A deep king bed dressed in fine linen, a marble bathroom with a rain shower, and a terrace where breakfast can be served whenever you like.',
    ],
    guests: 2,
    size: 38,
    beds: '1 king bed',
    view: 'Garden view',
    priceFrom: 4800,
    features: ['kingBed', 'gardenView', 'terrace', 'rainShower', 'wifi', 'coffee', 'ac', 'safe'],
    image: images.rooms.deluxeGarden,
    gallery: [
      images.rooms.deluxeGarden,
      images.roomExtras.bathroom,
      images.roomExtras.balcony,
      images.roomExtras.detail,
    ],
    featured: true,
  },
  {
    slug: 'premier-lake-view-room',
    name: 'Premier Lake View Room',
    category: 'Rooms',
    tagline: 'Floor-to-ceiling windows and the lake at your bedside.',
    description: 'Floor-to-ceiling windows frame the lake from a deep, quiet bed.',
    longDescription: [
      'Wake to a wide view of the lake through floor-to-ceiling windows. The room is designed around that view, with low furniture, warm wood and a daybed for long afternoons.',
      'The bathroom has a freestanding soaking tub positioned to catch the evening light.',
    ],
    guests: 3,
    size: 45,
    beds: '1 king bed and a daybed',
    view: 'Lake view',
    priceFrom: 3200,
    features: ['kingBed', 'lakeView', 'bathtub', 'wifi', 'coffee', 'tv', 'ac', 'safe'],
    image: images.rooms.premierLake,
    gallery: [
      images.rooms.premierLake,
      images.roomExtras.balcony,
      images.roomExtras.bathroom,
      images.roomExtras.detail,
    ],
    featured: true,
  },
  {
    slug: 'twin-garden-room',
    name: 'Twin Garden Room',
    category: 'Rooms',
    tagline: 'Two beds, one calm room, ideal for friends or colleagues.',
    description: 'Two generous single beds and a quiet outlook over the gardens.',
    longDescription: [
      'Two generous single beds, a writing desk and a garden outlook make this a comfortable choice for friends, colleagues or family travelling together.',
      'The layout keeps each guest’s space separate without losing the warmth of the room.',
    ],
    guests: 2,
    size: 36,
    beds: '2 single beds',
    view: 'Garden view',
    priceFrom: 4400,
    features: ['twinBeds', 'gardenView', 'rainShower', 'wifi', 'coffee', 'tv', 'ac'],
    image: images.rooms.twinGarden,
    gallery: [images.rooms.twinGarden, images.roomExtras.bathroom, images.roomExtras.detail],
    featured: false,
  },
  {
    slug: 'executive-suite',
    name: 'Executive Suite',
    category: 'Suites',
    tagline: 'A living room, a writing desk and room to spread out.',
    description: 'A separate living room, a writing desk and a soaking tub for longer stays.',
    longDescription: [
      'A separate living room keeps work and rest apart, which makes this suite ideal for longer stays. A writing desk faces the window, and the sofa converts to an extra place to sit with a drink at dusk.',
      'The bathroom is generous, with a soaking tub and a walk-in shower.',
    ],
    guests: 3,
    size: 68,
    beds: '1 king bed',
    view: 'Lake view',
    priceFrom: 9600,
    features: ['kingBed', 'lakeView', 'livingArea', 'bathtub', 'minibar', 'wifi', 'coffee', 'tv', 'ac', 'safe'],
    image: images.rooms.executiveSuite,
    gallery: [
      images.rooms.executiveSuite,
      images.roomExtras.lounge,
      images.roomExtras.bathroom,
      images.roomExtras.balcony,
    ],
    featured: true,
  },
  {
    slug: 'family-lake-suite',
    name: 'Family Lake Suite',
    category: 'Suites',
    tagline: 'Space for the whole family, with the lake in view.',
    description: 'Two sleeping areas, a living room and room for the whole family.',
    longDescription: [
      'Designed for families, the suite has a main bedroom with a king bed, a second sleeping area with two single beds, and a living room that opens toward the lake.',
      'Everything is within easy reach, from the pool terrace to the dining room, so the days feel unhurried for everyone.',
    ],
    guests: 5,
    size: 82,
    beds: '1 king bed and 2 single beds',
    view: 'Lake view',
    priceFrom: 10000,
    features: ['kingBed', 'twinBeds', 'lakeView', 'livingArea', 'rainShower', 'wifi', 'tv', 'ac'],
    image: images.rooms.familyLake,
    gallery: [images.rooms.familyLake, images.roomExtras.lounge, images.roomExtras.bathroom],
    featured: false,
  },
  {
    slug: 'royal-villa-suite',
    name: 'Royal Villa Suite',
    category: 'Villas',
    tagline: 'Our most private address, with a plunge pool of its own.',
    description: 'Our most private address, with its own plunge pool and garden courtyard.',
    longDescription: [
      'Set apart from the main building, the villa has its own plunge pool, a walled garden courtyard and a dedicated host who knows your preferences before you ask.',
      'Inside, a spacious living room, a king bedroom and a bathroom with a freestanding tub create a home-like calm.',
    ],
    guests: 4,
    size: 120,
    beds: '1 king bed and a sleeper sofa',
    view: 'Private pool and courtyard',
    priceFrom: 12000,
    features: ['kingBed', 'plungePool', 'courtyard', 'livingArea', 'bathtub', 'minibar', 'wifi', 'coffee', 'tv', 'ac', 'safe'],
    image: images.rooms.royalVilla,
    gallery: [
      images.rooms.royalVilla,
      images.roomExtras.lounge,
      images.roomExtras.balcony,
      images.roomExtras.bathroom,
    ],
    featured: true,
  },
];

export const featuredRooms = rooms.filter((room) => room.featured);

export const getRoomBySlug = (slug) => rooms.find((room) => room.slug === slug);

// Other rooms, with rooms of the same category listed first.
export const getRelatedRooms = (slug, count = 3) => {
  const current = getRoomBySlug(slug);
  return rooms
    .filter((room) => room.slug !== slug)
    .sort(
      (a, b) =>
        Number(b.category === current?.category) - Number(a.category === current?.category)
    )
    .slice(0, count);
};

export const roomsPage = {
  header: {
    eyebrow: 'Accommodation',
    title: 'Rooms & Suites',
    subtitle: 'Six ways to stay, from quiet garden rooms to a private villa with its own pool.',
    image: images.pageHeaders.rooms,
  },
  inclusionsHeading: {
    eyebrow: 'Every Stay',
    title: 'Included with every room',
    subtitle: 'The small things that make arriving, and staying, effortless.',
  },
  cta: {
    eyebrow: 'Need a hand?',
    title: 'Not sure which room suits you?',
    text: 'Send a booking inquiry with your dates and group size and the team can recommend the right fit.',
    primaryLabel: 'Send a Booking Inquiry',
    secondaryLabel: 'Contact Us',
  },
};