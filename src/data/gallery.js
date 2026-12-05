import { images } from './images';

// ---------- Homepage preview (unchanged) ----------
// shape controls the tile proportions in the preview grid: standard | tall | wide
export const galleryItems = [
  { id: 'pool', label: 'The pool terrace', shape: 'tall', image: images.gallery.pool },
  { id: 'resort', label: 'Resort grounds', shape: 'wide', image: images.gallery.resort },
  { id: 'spa', label: 'Spa and wellness', shape: 'tall', image: images.gallery.spa },
  { id: 'restaurant', label: 'The dining room', shape: 'standard', image: images.gallery.restaurant },
  { id: 'bedroom', label: 'Suite interiors', shape: 'standard', image: images.gallery.bedroom },
  { id: 'fitness', label: 'Fitness centre', shape: 'wide', image: images.gallery.fitness },
  { id: 'lounge', label: 'Lounge and bar', shape: 'wide', image: images.gallery.lounge },
];

// ---------- Gallery page ----------
export const galleryCategories = [
  { value: 'all', label: 'All' },
  { value: 'rooms', label: 'Rooms' },
  { value: 'dining', label: 'Dining' },
  { value: 'wellness', label: 'Wellness' },
  { value: 'grounds', label: 'Grounds' },
];

// ratio gives the masonry grid its varied rhythm (width / height).
export const galleryPhotos = [
  { id: 'deluxe-garden', label: 'Deluxe Garden Room', category: 'rooms', ratio: '4 / 5', image: images.rooms.deluxeGarden },
  { id: 'dish', label: 'A plated dish', category: 'dining', ratio: '1 / 1', image: images.dining.dish },
  { id: 'spa-stones', label: 'The spa', category: 'wellness', ratio: '4 / 5', image: images.gallery.spa },
  { id: 'hero', label: 'Resort and pool', category: 'grounds', ratio: '3 / 2', image: images.hero },
  { id: 'premier-lake', label: 'Premier Lake View Room', category: 'rooms', ratio: '3 / 2', image: images.rooms.premierLake },
  { id: 'lakeview-room', label: 'The Lakeview Room', category: 'dining', ratio: '4 / 5', image: images.dining.interior },
  { id: 'pool', label: 'The infinity pool', category: 'wellness', ratio: '3 / 2', image: images.amenities.feature },
  { id: 'resort', label: 'The grounds', category: 'grounds', ratio: '4 / 5', image: images.gallery.resort },
  { id: 'executive', label: 'Executive Suite', category: 'rooms', ratio: '1 / 1', image: images.rooms.executiveSuite },
  { id: 'terrace-bar', label: 'Terrace Bar', category: 'dining', ratio: '3 / 2', image: images.diningPage.terraceBar },
  { id: 'massage', label: 'Signature treatment', category: 'wellness', ratio: '3 / 2', image: images.amenitiesPage.spa },
  { id: 'exterior', label: 'Hotel exterior', category: 'grounds', ratio: '1 / 1', image: images.welcome.main },
  { id: 'royal-villa', label: 'Royal Villa Suite', category: 'rooms', ratio: '4 / 5', image: images.rooms.royalVilla },
  { id: 'breakfast', label: 'Garden breakfast', category: 'dining', ratio: '1 / 1', image: images.diningPage.breakfast },
  { id: 'fitness', label: 'Fitness centre', category: 'wellness', ratio: '1 / 1', image: images.gallery.fitness },
  { id: 'lobby', label: 'Entrance and lobby', category: 'grounds', ratio: '3 / 2', image: images.welcome.detail },
  { id: 'bathroom', label: 'Suite bathroom', category: 'rooms', ratio: '3 / 2', image: images.roomExtras.bathroom },
  { id: 'private-dining', label: 'Private dining', category: 'dining', ratio: '4 / 5', image: images.diningPage.privateDining },
  { id: 'pool-terrace', label: 'Pool terrace', category: 'wellness', ratio: '4 / 5', image: images.gallery.pool },
  { id: 'terrace-view', label: 'Terrace view', category: 'grounds', ratio: '4 / 5', image: images.roomExtras.balcony },
  { id: 'lounge', label: 'Suite living area', category: 'rooms', ratio: '4 / 5', image: images.roomExtras.lounge },
  { id: 'chefs-table', label: 'Chef’s Table', category: 'dining', ratio: '3 / 2', image: images.diningPage.chefsTable },
  { id: 'celebrations', label: 'Celebrations', category: 'dining', ratio: '1 / 1', image: images.diningPage.celebrations },
];

export const galleryPage = {
  header: {
    eyebrow: 'Visual Journey',
    title: 'Gallery',
    subtitle: 'A look at the rooms, the dining, the wellness spaces and the grounds.',
    image: images.hero,
  },
  heading: {
    eyebrow: 'Browse',
    title: 'Moments from the retreat',
    subtitle: 'Select any photo to view it larger.',
  },
  cta: {
    eyebrow: 'See it in person',
    title: 'Come and stay with us',
    text: 'Send a booking inquiry with your dates and the team can help you plan your stay.',
  },
};