import { ROUTES } from './navigation';
import { images } from './images';

// ---------- Part A (unchanged) ----------
export const hero = {
  eyebrow: 'A Luxury Retreat in Lakeside Hills',
  title: 'Where every stay becomes a',
  titleAccent: 'story',
  description:
    'Elegant rooms, unhurried dining and attentive service, set in a quiet corner of the hills.',
  primaryCta: { label: 'Book Your Stay', to: ROUTES.booking },
  secondaryCta: { label: 'Explore Rooms', to: ROUTES.rooms },
  image: images.hero,
};

export const bookingBar = {
  defaultAdults: 2,
  defaultChildren: 0,
  maxAdults: 8,
  maxChildren: 6,
  submitLabel: 'Search Availability',
  note: 'Your dates carry over to the booking inquiry. This demo does not check live availability.',
};

// ---------- Part B ----------
export const welcome = {
  eyebrow: 'Welcome to Luxury Stay',
  title: 'A quiet retreat, thoughtfully kept',
  paragraphs: [
    'Set among the lakeside hills, Luxury Stay is a small collection of rooms, suites and villas shaped around light, space and stillness.',
    'Every detail, from the linen to the evening menu, is chosen to let you slow down. Our team remembers the little things so you do not have to.',
  ],
  stats: [
    { value: '42', label: 'Rooms & suites' },
    { value: '3', label: 'Dining venues' },
    { value: '24h', label: 'Concierge' },
  ],
  cta: { label: 'Discover Our Story', to: ROUTES.about },
  images: { main: images.welcome.main, detail: images.welcome.detail },
};

export const roomsSection = {
  eyebrow: 'Accommodation',
  title: 'Rooms & Suites',
  subtitle: 'Four ways to stay, each with its own view and its own pace.',
  cta: { label: 'View All Rooms & Suites', to: ROUTES.rooms },
};

export const amenitiesSection = {
  eyebrow: 'Facilities',
  title: 'Everything, considered',
  subtitle:
    'From the first coffee to the last drink of the evening, every facility is designed to feel effortless.',
  cta: { label: 'Explore Amenities', to: ROUTES.amenities },
  image: images.amenities.feature,
};

export const diningSection = {
  eyebrow: 'Dining',
  title: 'Evenings that linger',
  subtitle:
    'From a slow breakfast on the terrace to a candlelit tasting menu, every table is set with seasonal ingredients and quiet attention.',
  highlights: [
    { name: 'The Lakeview Room', detail: 'Seasonal tasting menus, dinner nightly' },
    { name: 'Terrace Bar', detail: 'Signature cocktails as the light fades' },
    { name: 'Garden Breakfast', detail: 'Served daily from 7:00 to 10:30 AM' },
  ],
  cta: { label: 'Explore Dining', to: ROUTES.dining },
  images: { dish: images.dining.dish, interior: images.dining.interior },
};

export const gallerySection = {
  eyebrow: 'Gallery',
  title: 'Moments from the retreat',
  subtitle: 'A glimpse of the rooms, the dining, the grounds and the moments in between.',
  cta: { label: 'View Full Gallery', to: ROUTES.gallery },
};

export const testimonialsSection = {
  eyebrow: 'Demo Testimonials',
  title: 'Sample guest stories',
  subtitle:
    'Illustrative stories written for this demonstration, showing how guest feedback appears on the site.',
  note: 'These testimonials are fictional and are not real guest reviews.',
};

export const offersSection = {
  eyebrow: 'Special Offers',
  title: 'Reasons to stay a little longer',
  subtitle: 'Curated packages that pair a beautiful room with something worth coming for.',
  note: 'Demo offers for illustration. Terms and pricing are set per property.',
};

export const contactSection = {
  eyebrow: 'Find Us',
  title: 'Visit Luxury Stay',
  subtitle:
    'Reception is open around the clock. Call, write, or send a booking inquiry.',
  mapLabel: 'Map placeholder',
  mapNote: 'An interactive map for the real property address is added during client setup.',
};