// Central image catalogue. Photos come from Unsplash's CDN (free to use).
// To swap a photo, replace its `id`, or point SmartImage at a local file via `src`.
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
};