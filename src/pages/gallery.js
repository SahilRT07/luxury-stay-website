import { images } from './images';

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