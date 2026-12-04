import { images } from './images';

export const bookingLimits = {
  maxAdults: 8,
  maxChildren: 6,
  maxNights: 30,
  maxMessageLength: 500,
};

export const contactMethods = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone call' },
  { value: 'whatsapp', label: 'WhatsApp' },
];

export const bookingPage = {
  header: {
    eyebrow: 'Reservations',
    title: 'Booking Inquiry',
    subtitle:
      'Share your dates and preferences, then send your inquiry by email or WhatsApp.',
    image: images.gallery.resort,
  },
  ready: {
    title: 'Your inquiry is ready',
    text: 'This is a demonstration website, so nothing has been sent or saved. Choose how you would like to send it.',
  },
  stepsHeading: {
    eyebrow: 'How it works',
    title: 'Three simple steps',
    subtitle: 'No payment is taken and nothing is reserved until the property confirms with you.',
  },
  steps: [
    { id: 'share', title: 'Share your stay', text: 'Choose your dates, guests and any room or offer you like.' },
    { id: 'review', title: 'Review your inquiry', text: 'Check the details and add any special requests.' },
    { id: 'send', title: 'Send it your way', text: 'Email it, send it on WhatsApp, or copy it to share anywhere.' },
  ],
};