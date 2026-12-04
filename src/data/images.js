// Central image catalogue. Photos come from Unsplash's CDN (free to use).
// To swap a photo: open it on unsplash.com, right-click the image, choose
// "Copy image address", and paste the part that looks like `photo-1234567890-abcdef`
// into the `id` below. Or point SmartImage at a local file via its `src` prop.
// For a real client, replace everything here with the client's own photography.

const UNSPLASH_BASE = 'https://images.unsplash.com';
const DEFAULT_WIDTHS = [480, 768, 1200, 1800];

export const imageUrl = (id, width = 1200, quality = 75) =>
  `${UNSPLASH_BASE}/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

export const imageSrcSet = (id, widths = DEFAULT_WIDTHS) =>
  widths.map((width) => `${imageUrl(id, width)} ${width}w`).join(', ');

export const images = {
  hero: {
    id: 'photo-1566073771259-6a8506099945',
    alt: 'Luxury resort hotel with a swimming pool and loungers',
  },

  pageHeaders: {
    rooms: { id: 'photo-1582268611958-ebfd161ef9cf', alt: 'Hotel suite bedroom with soft lighting' },
    dining: { id: 'photo-1555396273-367ea4eb4db5', alt: 'Dining room with warm lighting' },
    amenities: { id: 'photo-1520250497591-112f2f40a3f4', alt: 'Pool terrace with loungers' },
  },

  welcome: {
    main: { id: 'photo-1542314831-068cd1dbfeeb', alt: 'Hotel exterior and grounds' },
    detail: { id: 'photo-1551882547-ff40c63fe5fa', alt: 'Hotel entrance and lobby' },
  },

  rooms: {
    deluxeGarden: {
      id: 'photo-1631049307264-da0ec9d70304',
      alt: 'Deluxe Garden Room with a large bed and soft lighting',
    },
    premierLake: {
      id: 'photo-1618773928121-c32242e63f39',
      alt: 'Premier Lake View Room with a calm, neutral interior',
    },
    twinGarden: {
      id: 'photo-1595576508898-0ad5c879a061',
      alt: 'Twin Garden Room with two beds',
    },
    executiveSuite: {
      id: 'photo-1590490360182-c33d57733427',
      alt: 'Executive Suite bedroom with a window and fine linen',
    },
    familyLake: {
      id: 'photo-1611892440504-42a792e24d32',
      alt: 'Family Lake Suite bedroom',
    },
    royalVilla: {
      id: 'photo-1566665797739-1674de7a421a',
      alt: 'Royal Villa Suite with warm wood and a spacious layout',
    },
  },

  // Shared supporting photos used in room galleries
  roomExtras: {
    bathroom: { id: 'photo-1552321554-5fefe8c9ef14', alt: 'Suite bathroom with a soaking tub' },
    lounge: { id: 'photo-1502672260266-1c1ef2d93688', alt: 'Living area with a sofa and natural light' },
    balcony: { id: 'photo-1455587734955-081b22074882', alt: 'Hotel terrace with a view' },
    detail: { id: 'photo-1540518614846-7eded433c457', alt: 'Bed dressed in crisp white linen' },
  },

  amenities: {
    feature: { id: 'photo-1571896349842-33c89424de2d', alt: 'Resort swimming pool with loungers' },
  },

  amenitiesPage: {
    spa: { id: 'photo-1544161515-4ab6ce6db874', alt: 'Spa massage treatment' },
  },

  dining: {
    dish: { id: 'photo-1414235077428-338989a2e8c0', alt: 'A plated dish at the hotel restaurant' },
    interior: { id: 'photo-1517248135467-4c7edcad34c4', alt: 'Restaurant interior set for dinner' },
  },

  diningPage: {
    terraceBar: { id: 'photo-1514362545857-3bc16c4c7d1b', alt: 'Cocktails served at the bar' },
    breakfast: { id: 'photo-1504754524776-8f4f37790ca0', alt: 'Breakfast served on a table' },
    privateDining: { id: 'photo-1519225421980-715cb0215aed', alt: 'Elegantly set table for a private dinner' },
    chefsTable: { id: 'photo-1577219491135-ce391730fb2c', alt: 'Chef plating a dish in the kitchen' },
    celebrations: { id: 'photo-1464366400600-7168b8af9bc3', alt: 'Table set for a celebration' },
  },

  gallery: {
    pool: { id: 'photo-1520250497591-112f2f40a3f4', alt: 'Pool terrace with loungers' },
    resort: { id: 'photo-1445019980597-93fa8acb246c', alt: 'Resort hotel and grounds' },
    spa: { id: 'photo-1540555700478-4be289fbecef', alt: 'Spa treatment setting with stones and flowers' },
    restaurant: { id: 'photo-1555396273-367ea4eb4db5', alt: 'Dining room with warm lighting' },
    bedroom: { id: 'photo-1540518614846-7eded433c457', alt: 'Hotel bed with crisp white linen' },
    fitness: { id: 'photo-1534438327276-14e5300c3a48', alt: 'Fitness centre with weights' },
    lounge: { id: 'photo-1559339352-11d035aa65de', alt: 'Lounge and bar interior' },
  },

  offers: {
    honeymoon: { id: 'photo-1559339352-11d035aa65de', alt: 'Candlelit table for two' },
    spa: { id: 'photo-1544161515-4ab6ce6db874', alt: 'Spa massage treatment' },
    longStay: { id: 'photo-1582719508461-905c673771fd', alt: 'Suite bed with a bedside lamp' },
  },
};