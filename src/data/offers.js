import { images } from './images';

// Fictional demo offers. Each links to /booking?offer=<slug>.
export const offers = [
  {
    slug: 'honeymoon-retreat',
    tag: 'Romance',
    title: 'Honeymoon Retreat',
    description: 'Three nights in a lake view suite, made for two.',
    perks: ['Private candlelit dinner', 'Couples spa treatment', 'Late checkout'],
    image: images.offers.honeymoon,
  },
  {
    slug: 'weekend-spa-escape',
    tag: 'Wellness',
    title: 'Weekend Spa Escape',
    description: 'Two slow nights with time set aside for yourself.',
    perks: ['Daily breakfast', 'A 60-minute treatment per guest', 'Full spa access'],
    image: images.offers.spa,
  },
  {
    slug: 'stay-longer',
    tag: 'Long Stay',
    title: 'Stay Longer, Save More',
    description: 'Book five nights or more and enjoy a little extra.',
    perks: ['Complimentary room upgrade', 'Breakfast every morning', 'Airport transfer'],
    image: images.offers.longStay,
  },
];

export const getOfferBySlug = (slug) => offers.find((offer) => offer.slug === slug);