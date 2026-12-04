import { ConciergeBell, Dumbbell, Sparkles, UtensilsCrossed, Waves, Wifi } from 'lucide-react';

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