import {
  BedDouble,
  Bath,
  Coffee,
  ConciergeBell,
  Eye,
  ShieldCheck,
  Snowflake,
  Sofa,
  Sun,
  Trees,
  Tv,
  Waves,
  Wifi,
  Wine,
} from 'lucide-react';

// Catalogue of room features. Rooms reference these by key (see data/rooms.js).
export const featureCatalog = {
  kingBed: { icon: BedDouble, label: 'King-size bed' },
  twinBeds: { icon: BedDouble, label: 'Twin beds' },
  gardenView: { icon: Trees, label: 'Garden view' },
  lakeView: { icon: Eye, label: 'Lake view' },
  terrace: { icon: Sun, label: 'Private terrace' },
  rainShower: { icon: Bath, label: 'Rain shower' },
  bathtub: { icon: Bath, label: 'Soaking tub' },
  wifi: { icon: Wifi, label: 'Complimentary Wi-Fi' },
  coffee: { icon: Coffee, label: 'Coffee and tea station' },
  tv: { icon: Tv, label: 'Smart TV' },
  ac: { icon: Snowflake, label: 'Air conditioning' },
  safe: { icon: ShieldCheck, label: 'In-room safe' },
  livingArea: { icon: Sofa, label: 'Separate living area' },
  minibar: { icon: Wine, label: 'Curated minibar' },
  plungePool: { icon: Waves, label: 'Private plunge pool' },
  courtyard: { icon: Trees, label: 'Garden courtyard' },
};

// Shown on the Rooms page.
export const roomInclusions = [
  { id: 'breakfast', icon: Coffee, title: 'Daily breakfast', text: 'Served in the garden or in your room.' },
  { id: 'wifi', icon: Wifi, title: 'Complimentary Wi-Fi', text: 'Fast and reliable throughout the property.' },
  { id: 'turndown', icon: BedDouble, title: 'Evening turndown', text: 'Your room, prepared for a quiet night.' },
  { id: 'concierge', icon: ConciergeBell, title: 'Concierge service', text: 'Excursions and reservations arranged for you.' },
];