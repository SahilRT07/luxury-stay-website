import { Bus, Car, Plane } from 'lucide-react';
import { images } from './images';
import { ROUTES } from './navigation';
import { siteConfig } from './siteConfig';

export const contactLimits = { maxMessageLength: 1000 };

export const contactTopics = [
  { value: 'general', label: 'General question' },
  { value: 'rooms', label: 'Room inquiry' },
  { value: 'dining', label: 'Dining reservation' },
  { value: 'events', label: 'Events and celebrations' },
  { value: 'feedback', label: 'Feedback' },
];

export const gettingHere = [
  { id: 'air', icon: Plane, title: 'By air', text: 'The nearest airport is about an hour away. Private transfers can be arranged in advance.' },
  { id: 'road', icon: Car, title: 'By road', text: 'Free parking is available on site, and valet service is offered to in-house guests.' },
  { id: 'transit', icon: Bus, title: 'By public transport', text: 'Taxis and local buses serve the nearest town. The concierge can arrange a pickup.' },
];

export const faqs = [
  {
    id: 'times',
    question: 'What time are check-in and check-out?',
    answer: `Check-in is from ${siteConfig.contact.checkInTime} and check-out is by ${siteConfig.contact.checkOutTime}. Early arrival and late check-out can be requested and are subject to availability.`,
  },
  {
    id: 'booking',
    question: 'How do I make a booking?',
    answer:
      'Send a booking inquiry through this website. In this demonstration no reservation is made; a live property would confirm availability and rates directly with you.',
  },
  {
    id: 'children',
    question: 'Are children welcome?',
    answer: 'Very much. Family suites, a children’s club and a shallow area in the pool are available.',
  },
  {
    id: 'parking',
    question: 'Is parking available?',
    answer: 'Yes. Parking is free on site, valet service is available, and there are EV charging points.',
  },
  {
    id: 'transfers',
    question: 'Can you arrange airport transfers?',
    answer: 'Yes. Private transfers can be arranged in advance through the concierge.',
  },
  {
    id: 'dietary',
    question: 'Can you cater to dietary requirements?',
    answer: 'Yes. Please mention any dietary needs or allergies when you get in touch so the kitchen can prepare properly.',
  },
];

export const contactPage = {
  header: {
    eyebrow: 'Get in Touch',
    title: 'Contact',
    subtitle: 'Reach the reception team, find directions, or send us a message.',
    image: images.welcome.detail,
  },
  details: {
    eyebrow: 'Reception',
    title: 'We would love to hear from you',
    subtitle: 'Reception is open around the clock. Call, write, or send a message using the form.',
  },
  form: {
    title: 'Send a message',
    ready: {
      title: 'Your message is ready',
      text: 'This is a demonstration website, so nothing has been sent or saved. Choose how you would like to send it.',
    },
  },
  location: {
    eyebrow: 'Find Us',
    title: 'Getting here',
    subtitle: 'The property sits among the lakeside hills, easy to reach and easy to leave behind.',
    mapLabel: 'Map placeholder',
    mapNote: 'An interactive map for the real property address is added during client setup.',
  },
  faqHeading: {
    eyebrow: 'Good to Know',
    title: 'Frequently asked questions',
    subtitle: 'Quick answers to the questions guests ask most.',
  },
  cta: {
    eyebrow: 'Plan your stay',
    title: 'Ready to visit?',
    text: 'Send a booking inquiry with your dates and the team can help you plan your stay.',
    primary: { label: 'Send a Booking Inquiry', to: ROUTES.booking },
    secondary: { label: 'View Rooms & Suites', to: ROUTES.rooms },
  },
};