// Single source of truth for route paths and navigation links.

export const ROUTES = {
  home: '/',
  rooms: '/rooms',
  roomDetails: '/rooms/:slug',
  dining: '/dining',
  amenities: '/amenities',
  gallery: '/gallery',
  about: '/about',
  contact: '/contact',
  booking: '/booking',
  designSystem: '/design-system',
};

export const getRoomPath = (slug) => `/rooms/${slug}`;

// Links shown in the navbar (Phase 2) and footer.
export const mainNav = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Rooms & Suites', to: ROUTES.rooms },
  { label: 'Dining', to: ROUTES.dining },
  { label: 'Amenities', to: ROUTES.amenities },
  { label: 'Gallery', to: ROUTES.gallery },
  { label: 'About', to: ROUTES.about },
  { label: 'Contact', to: ROUTES.contact },
];

export const primaryCta = { label: 'Book Your Stay', to: ROUTES.booking };

// Routes where the navbar sits transparently over a full-bleed hero image.
export const transparentNavRoutes = [
  ROUTES.home,
  ROUTES.rooms,
  ROUTES.booking,
  ROUTES.dining,
  ROUTES.amenities,
  ROUTES.gallery,
  ROUTES.about,
  ROUTES.contact,
];