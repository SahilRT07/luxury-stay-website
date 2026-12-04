import { ROUTES } from './navigation';
import { images } from './images';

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