import { images } from './images';

// Change code/locale to re-price the whole site (e.g. INR / en-IN).
export const currency = { code: 'USD', locale: 'en-US' };

// All values below are fictional demo content. size is in square metres.
export const rooms = [
  {
    slug: 'deluxe-garden-room',
    name: 'Deluxe Garden Room',
    description: 'A calm retreat with a private terrace that opens onto the gardens.',
    guests: 2,
    size: 38,
    priceFrom: 240,
    image: images.rooms.deluxeGarden,
    featured: true,
  },
  {
    slug: 'premier-lake-view-room',
    name: 'Premier Lake View Room',
    description: 'Floor-to-ceiling windows frame the lake from a deep, quiet bed.',
    guests: 3,
    size: 45,
    priceFrom: 320,
    image: images.rooms.premierLake,
    featured: true,
  },
  {
    slug: 'executive-suite',
    name: 'Executive Suite',
    description: 'A separate living room, a writing desk and a soaking tub for longer stays.',
    guests: 3,
    size: 68,
    priceFrom: 480,
    image: images.rooms.executiveSuite,
    featured: true,
  },
  {
    slug: 'royal-villa-suite',
    name: 'Royal Villa Suite',
    description: 'Our most private address, with its own plunge pool and garden courtyard.',
    guests: 4,
    size: 120,
    priceFrom: 850,
    image: images.rooms.royalVilla,
    featured: true,
  },
];

export const featuredRooms = rooms.filter((room) => room.featured);