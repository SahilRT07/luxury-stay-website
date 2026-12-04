import {
  BedDouble,
  Baby,
  BookOpen,
  Bike,
  Briefcase,
  Car,
  Clock,
  ConciergeBell,
  Dumbbell,
  Mountain,
  Plane,
  ShoppingBag,
  Shirt,
  Sparkles,
  Users,
  Utensils,
  UtensilsCrossed,
  Waves,
  Wifi,
  Zap,
} from 'lucide-react';
import { images } from './images';
import { ROUTES } from './navigation';

// ---------- Homepage preview (unchanged) ----------
export const amenities = [
  {
    id: 'pool',
    icon: Waves,
    title: 'Swimming Pool',
    description: 'A heated infinity pool and shaded terrace, open from sunrise to late evening.',
  },
  {
    id: 'dining',
    icon: UtensilsCrossed,
    title: 'Fine Dining',
    description: 'Seasonal menus built around local produce, served indoors or on the terrace.',
  },
  {
    id: 'spa',
    icon: Sparkles,
    title: 'Spa & Wellness',
    description: 'Treatment rooms, a steam suite and signature therapies for unhurried recovery.',
  },
  {
    id: 'fitness',
    icon: Dumbbell,
    title: 'Fitness Centre',
    description: 'Modern equipment and a quiet studio, available to guests around the clock.',
  },
  {
    id: 'wifi',
    icon: Wifi,
    title: 'Complimentary Wi-Fi',
    description: 'Fast, reliable wireless throughout the rooms, lounges and grounds.',
  },
  {
    id: 'concierge',
    icon: ConciergeBell,
    title: 'Concierge Service',
    description: 'Excursions, transfers and reservations arranged by a team that knows the area.',
  },
];

// ---------- Amenities page ----------
export const amenitySpotlights = [
  {
    id: 'pool',
    eyebrow: 'Swim',
    title: 'The Infinity Pool',
    text: 'A long, heated pool that seems to meet the lake, with a shaded terrace for slow afternoons and quiet early swims.',
    details: [
      { icon: Clock, label: 'Hours', value: '6:00 AM to 9:00 PM daily' },
      { icon: Waves, label: 'Water', value: 'Heated all year' },
      { icon: Users, label: 'Cabanas', value: 'Shaded cabanas on request' },
    ],
    highlights: [
      'Heated infinity edge overlooking the lake',
      'Towels and refreshments poolside',
      'Separate shallow area for children',
    ],
    image: images.amenities.feature,
  },
  {
    id: 'spa',
    eyebrow: 'Restore',
    title: 'Spa & Wellness',
    text: 'Treatment rooms scented with local botanicals, a steam suite and a calm lounge, designed so you leave lighter than you arrived.',
    details: [
      { icon: Clock, label: 'Hours', value: '9:00 AM to 8:00 PM daily' },
      { icon: Sparkles, label: 'Treatments', value: 'Booked in advance' },
      { icon: Users, label: 'Couples', value: 'Couples treatment room' },
    ],
    highlights: [
      'Signature massage and facial therapies',
      'Steam suite and relaxation lounge',
      'Herbal tea ritual after every treatment',
    ],
    image: images.amenitiesPage.spa,
  },
  {
    id: 'fitness',
    eyebrow: 'Move',
    title: 'Fitness Centre',
    text: 'Well-equipped, bright and rarely crowded, with a quiet studio for yoga and stretching at any hour.',
    details: [
      { icon: Clock, label: 'Hours', value: 'Open 24 hours for guests' },
      { icon: Dumbbell, label: 'Equipment', value: 'Cardio and strength' },
      { icon: Users, label: 'Training', value: 'Personal training on request' },
    ],
    highlights: [
      'Modern cardio and strength equipment',
      'Quiet studio for yoga and stretching',
      'Fresh towels and filtered water throughout',
    ],
    image: images.gallery.fitness,
  },
];

export const moreAmenities = [
  { id: 'transfers', icon: Plane, title: 'Airport transfers', text: 'Private pickups arranged before you arrive.' },
  { id: 'room-service', icon: Utensils, title: 'Room service', text: 'Dining in your room, any hour of the day.' },
  { id: 'laundry', icon: Shirt, title: 'Laundry and pressing', text: 'Same-day service on request.' },
  { id: 'valet', icon: Car, title: 'Valet parking', text: 'Complimentary for in-house guests.' },
  { id: 'kids', icon: Baby, title: 'Children’s club', text: 'Supervised activities for younger guests.' },
  { id: 'business', icon: Briefcase, title: 'Business centre', text: 'Printing, meeting space and a quiet desk.' },
  { id: 'library', icon: BookOpen, title: 'Library lounge', text: 'A quiet room with books, tea and soft light.' },
  { id: 'bikes', icon: Bike, title: 'Bicycle hire', text: 'Explore the lakeside trails at your own pace.' },
  { id: 'ev', icon: Zap, title: 'EV charging', text: 'Charging points in the guest car park.' },
  { id: 'boutique', icon: ShoppingBag, title: 'Boutique', text: 'Local crafts, linens and keepsakes.' },
  { id: 'excursions', icon: Mountain, title: 'Guided excursions', text: 'Hikes, boat rides and village visits.' },
  { id: 'housekeeping', icon: BedDouble, title: 'Daily housekeeping', text: 'Evening turndown included with every stay.' },
];

export const amenityHours = [
  { name: 'Infinity pool', hours: '6:00 AM to 9:00 PM' },
  { name: 'Spa & wellness', hours: '9:00 AM to 8:00 PM' },
  { name: 'Fitness centre', hours: 'Open 24 hours' },
  { name: 'Garden breakfast', hours: '7:00 AM to 10:30 AM' },
  { name: 'Terrace bar', hours: '4:00 PM to midnight' },
  { name: 'Business centre', hours: '8:00 AM to 8:00 PM' },
  { name: 'Reception and concierge', hours: 'Open 24 hours' },
];

export const amenitiesPage = {
  header: {
    eyebrow: 'Facilities',
    title: 'Amenities',
    subtitle: 'Every facility is considered, from the first swim of the morning to the last cup of tea at night.',
    image: images.pageHeaders.amenities,
  },
  spotlightsHeading: {
    eyebrow: 'Signature Facilities',
    title: 'Made for slowing down',
    subtitle: 'Three places on the property where time seems to move a little differently.',
  },
  moreHeading: {
    eyebrow: 'Also Included',
    title: 'The details that matter',
    subtitle: 'Small services and conveniences that make a stay feel effortless.',
  },
  hoursHeading: {
    eyebrow: 'At a Glance',
    title: 'Opening hours',
    text: 'Facility hours are shown for guidance in this demonstration. A real property would list its own schedule here.',
  },
  cta: {
    eyebrow: 'Stay with us',
    title: 'Come and enjoy it all',
    text: 'Send a booking inquiry with your dates and the team can help you plan your stay.',
    primary: { label: 'Send a Booking Inquiry', to: ROUTES.booking },
    secondary: { label: 'View Rooms & Suites', to: ROUTES.rooms },
  },
};