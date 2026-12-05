import { Compass, Heart, Leaf, Sparkles } from 'lucide-react';
import { images } from './images';
import { ROUTES } from './navigation';

// All names, dates and figures below are fictional demo content.
export const aboutPage = {
  header: {
    eyebrow: 'Our Story',
    title: 'About Us',
    subtitle: 'The story, values and people behind Luxury Stay.',
    image: images.welcome.main,
  },

  story: {
    eyebrow: 'Where it began',
    title: 'A small place with a big welcome',
    paragraphs: [
      'Luxury Stay began in 2009 as a family-run guest house on the edge of the lake, with eight rooms and a kitchen garden. Guests came for the view and stayed for the welcome.',
      'Over the years we added rooms, a spa and a handful of villas, but the idea never changed: a calm place, run with warmth, where nothing is rushed.',
      'Today our team still greets guests by name, still cooks with what grows nearby, and still believes the best luxury is feeling quietly looked after.',
    ],
    images: { main: images.gallery.resort, detail: images.welcome.detail },
  },

  stats: [
    { value: '2009', label: 'Welcoming guests since' },
    { value: '42', label: 'Rooms & suites' },
    { value: '3', label: 'Dining venues' },
    { value: '24h', label: 'Concierge' },
  ],

  valuesHeading: {
    eyebrow: 'What We Believe',
    title: 'The values we work by',
    subtitle: 'Four simple ideas that shape every stay.',
  },
  values: [
    {
      id: 'warmth',
      icon: Heart,
      title: 'Warmth first',
      text: 'Real hospitality is remembering the small things: how you take your tea, which side of the bed you sleep on.',
    },
    {
      id: 'place',
      icon: Leaf,
      title: 'Rooted in place',
      text: 'We cook with nearby growers and makers, and we hire and train from the local community.',
    },
    {
      id: 'detail',
      icon: Sparkles,
      title: 'Quiet detail',
      text: 'Nothing is flashy and everything is considered, from the linen to the light at dusk.',
    },
    {
      id: 'curious',
      icon: Compass,
      title: 'Always curious',
      text: 'We keep learning from our guests and from each other, and we keep getting a little better.',
    },
  ],

  journeyHeading: {
    eyebrow: 'Our Journey',
    title: 'Fifteen years, one idea',
    subtitle: 'A few moments that shaped the property.',
  },
  milestones: [
    { year: '2009', title: 'The first guest house', text: 'Eight rooms, a kitchen garden and our first guests by the lake.' },
    { year: '2013', title: 'The lakeside wing', text: 'New rooms and suites with wide windows facing the water.' },
    { year: '2017', title: 'Spa and wellness', text: 'Treatment rooms, a steam suite and the infinity pool opened.' },
    { year: '2021', title: 'The villas', text: 'Private villas with their own pools and courtyards.' },
    { year: '2024', title: 'Greener operations', text: 'Solar heating, refill stations and a larger kitchen garden.' },
  ],

  teamHeading: {
    eyebrow: 'The People',
    title: 'Meet the team',
    subtitle: 'The people who make each stay feel personal.',
  },
  team: [
    { id: 'gm', name: 'Arjun Mehra', role: 'General Manager', bio: 'Leads the property with a quiet eye for detail and a talent for hospitality.' },
    { id: 'chef', name: 'Sofia Laurent', role: 'Executive Chef', bio: 'Builds each seasonal menu around what the kitchen garden and nearby farms offer.' },
    { id: 'guest', name: 'Meera Nair', role: 'Head of Guest Experience', bio: 'Makes sure every arrival feels unhurried and every request is remembered.' },
    { id: 'spa', name: 'Daniel Okoye', role: 'Spa Director', bio: 'Designs restorative treatments and rituals that send guests home lighter.' },
  ],
  teamNote:
    'The team, dates and figures on this page are fictional demo content. Real portraits and stories are added during client setup.',

  cta: {
    eyebrow: 'Stay with us',
    title: 'Be part of the story',
    text: 'Send a booking inquiry and the team can help you plan your stay.',
    primary: { label: 'Send a Booking Inquiry', to: ROUTES.booking },
    secondary: { label: 'Contact Us', to: ROUTES.contact },
  },
};