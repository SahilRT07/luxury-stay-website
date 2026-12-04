import { Clock, Shirt, UtensilsCrossed } from 'lucide-react';
import { images } from './images';
import { ROUTES } from './navigation';

export const dietaryKey = {
  V: 'Vegetarian',
  VG: 'Vegan',
  GF: 'Gluten-free',
};

export const venues = [
  {
    id: 'lakeview',
    eyebrow: 'Fine dining',
    name: 'The Lakeview Room',
    description:
      'Our signature restaurant, with floor-to-ceiling windows over the lake and a seasonal tasting menu built around nearby growers and producers.',
    details: [
      { icon: Clock, label: 'Hours', value: 'Dinner nightly, 6:30 to 10:30 PM' },
      { icon: UtensilsCrossed, label: 'Cuisine', value: 'Seasonal tasting menus' },
      { icon: Shirt, label: 'Dress', value: 'Smart casual' },
    ],
    highlights: [
      'Floor-to-ceiling views across the lake',
      'Vegetarian and vegan tasting menus on request',
      'A carefully curated wine list',
    ],
    image: images.dining.interior,
  },
  {
    id: 'terrace-bar',
    eyebrow: 'Cocktails and small plates',
    name: 'Terrace Bar',
    description:
      'An open-air bar for the hour when the light turns gold: signature cocktails, local spirits and small plates to share.',
    details: [
      { icon: Clock, label: 'Hours', value: '4:00 PM to midnight daily' },
      { icon: UtensilsCrossed, label: 'Menu', value: 'Cocktails and light plates' },
      { icon: Shirt, label: 'Dress', value: 'Relaxed' },
    ],
    highlights: [
      'Signature cocktails and alcohol-free blends',
      'Outdoor seating with lake views',
      'Live acoustic music on selected evenings',
    ],
    image: images.diningPage.terraceBar,
  },
  {
    id: 'garden-breakfast',
    eyebrow: 'Morning terrace',
    name: 'Garden Breakfast',
    description:
      'A slow start in the garden: fresh breads, seasonal fruit, eggs cooked to order and regional dishes, served at your own pace.',
    details: [
      { icon: Clock, label: 'Hours', value: 'Daily, 7:00 to 10:30 AM' },
      { icon: UtensilsCrossed, label: 'Menu', value: 'Buffet and made-to-order' },
      { icon: Shirt, label: 'Dress', value: 'Come as you are' },
    ],
    highlights: [
      'Freshly baked breads and pastries',
      'Made-to-order eggs and regional specialities',
      'Also served in your room on request',
    ],
    image: images.diningPage.breakfast,
  },
];

// Sample menus. Prices are numbers in the currency set in data/rooms.js.
export const menus = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    note: 'Served daily, 7:00 to 10:30 AM',
    items: [
      { name: 'Garden Shakshuka', description: 'Slow-cooked tomatoes and peppers with baked eggs and warm flatbread.', price: 14, dietary: ['V'] },
      { name: 'Buttermilk Pancakes', description: 'Stacked with seasonal fruit, whipped butter and maple syrup.', price: 12, dietary: ['V'] },
      { name: 'Smoked Salmon Toast', description: 'Sourdough, soft herbs, lemon crème fraîche and a poached egg.', price: 16, dietary: [] },
      { name: 'Masala Omelette', description: 'Fluffy eggs with green chilli, onion and coriander, with buttered toast.', price: 11, dietary: ['V'] },
      { name: 'Seasonal Fruit Plate', description: 'Cut to order with lime, mint and coconut yoghurt.', price: 10, dietary: ['VG', 'GF'] },
      { name: 'Granola and Yoghurt', description: 'House granola, wildflower honey and fresh berries.', price: 9, dietary: ['V'] },
    ],
  },
  {
    id: 'lunch',
    label: 'Lunch',
    note: 'Served daily, 12:00 to 3:30 PM',
    items: [
      { name: 'Heirloom Tomato Salad', description: 'Heirloom tomatoes, basil, whipped feta and toasted seeds.', price: 15, dietary: ['V', 'GF'] },
      { name: 'Lakeside Club Sandwich', description: 'Roast chicken, avocado, crisp greens and tomato on toasted brioche.', price: 17, dietary: [] },
      { name: 'Wild Mushroom Risotto', description: 'Arborio rice, roasted mushrooms, parmesan and a little truffle oil.', price: 21, dietary: ['V', 'GF'] },
      { name: 'Paneer Tikka Wrap', description: 'Smoked paneer, mint chutney and pickled onions in a warm flatbread.', price: 16, dietary: ['V'] },
      { name: 'Grilled Catch of the Day', description: 'Served with charred greens, lemon and herb butter.', price: 26, dietary: ['GF'] },
      { name: 'Charred Cauliflower Steak', description: 'Tahini, pomegranate and toasted almonds.', price: 18, dietary: ['VG', 'GF'] },
    ],
  },
  {
    id: 'dinner',
    label: 'Dinner',
    note: 'Served nightly, 6:30 to 10:30 PM',
    items: [
      { name: 'Slow-Roasted Beetroot', description: 'Goat’s curd, hazelnut and a blackberry dressing.', price: 16, dietary: ['V', 'GF'] },
      { name: 'Seared Scallops', description: 'Cauliflower purée, brown butter and crisp capers.', price: 24, dietary: ['GF'] },
      { name: 'Saffron Sea Bass', description: 'Fennel, citrus and a light saffron broth.', price: 34, dietary: ['GF'] },
      { name: 'Herb-Crusted Lamb Rack', description: 'Rosemary jus, garlic potato and seasonal greens.', price: 38, dietary: [] },
      { name: 'Garden Vegetable Tasting', description: 'Seven small plates of seasonal vegetables from the kitchen garden.', price: 30, dietary: ['VG', 'GF'] },
      { name: 'Dark Chocolate Fondant', description: 'Warm centre, pistachio ice cream and sea salt.', price: 14, dietary: ['V'] },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    note: 'Served at the Terrace Bar, 4:00 PM to midnight',
    items: [
      { name: 'Lakeside Spritz', description: 'Prosecco, elderflower, cucumber and soda.', price: 13, dietary: [] },
      { name: 'Smoked Old Fashioned', description: 'Bourbon, bitters and orange, finished with applewood smoke.', price: 15, dietary: [] },
      { name: 'House Gin and Tonic', description: 'Local botanical gin with the garnish of the day.', price: 12, dietary: [] },
      { name: 'Spiced Mango Cooler', description: 'Fresh mango, lime, chilli salt and mint. Alcohol-free.', price: 9, dietary: ['VG', 'GF'] },
      { name: 'Cold-Pressed Garden Juice', description: 'Cucumber, apple, mint and lime.', price: 8, dietary: ['VG', 'GF'] },
      { name: 'Fine Tea Selection', description: 'Whole-leaf teas served by the pot.', price: 7, dietary: ['VG', 'GF'] },
    ],
  },
];

export const experiences = [
  {
    id: 'private-dining',
    title: 'Private Dining',
    text: 'An intimate table for up to twelve guests, with a menu designed around your evening.',
    image: images.diningPage.privateDining,
  },
  {
    id: 'chefs-table',
    title: 'Chef’s Table',
    text: 'Sit beside the kitchen for a multi-course tasting menu and a conversation with the chef.',
    image: images.diningPage.chefsTable,
  },
  {
    id: 'celebrations',
    title: 'Celebrations',
    text: 'Anniversaries, birthdays and small gatherings, set up the way you imagine them.',
    image: images.diningPage.celebrations,
  },
];

export const diningPage = {
  header: {
    eyebrow: 'Restaurant & Bar',
    title: 'Dining',
    subtitle: 'Seasonal menus, signature cocktails and tables made for long evenings.',
    image: images.pageHeaders.dining,
  },
  intro: {
    eyebrow: 'Our Table',
    title: 'Food that follows the seasons',
    paragraphs: [
      'Our kitchen cooks with what is growing nearby and changes its menus as the weeks change. Nothing is rushed, and nothing is complicated for its own sake.',
      'Whether it is a quiet breakfast in the garden or a long dinner by the windows, every table is set with care and served with warmth.',
    ],
    images: { dish: images.dining.dish, interior: images.dining.interior },
  },
  venuesHeading: {
    eyebrow: 'Where to Dine',
    title: 'Three places, three moods',
    subtitle: 'From a calm morning on the terrace to a candlelit dinner above the lake.',
  },
  menuHeading: {
    eyebrow: 'Sample Menus',
    title: 'A taste of what is served',
    subtitle: 'Dishes change with the seasons. Prices are shown as a guide.',
    allergyNote:
      'Dietary tags are illustrative. Please tell the team about any allergies so they can advise you properly.',
  },
  experiencesHeading: {
    eyebrow: 'Special Occasions',
    title: 'Dining, made personal',
    subtitle: 'Tables and menus arranged around the evening you have in mind.',
    ctaLabel: 'Enquire',
    ctaTo: ROUTES.contact,
  },
  cta: {
    eyebrow: 'Reserve a table',
    title: 'Join us for dinner',
    text: 'Contact the team to reserve a table or plan a special evening. This demo does not take reservations online.',
    primary: { label: 'Contact the Restaurant', to: ROUTES.contact },
    secondary: { label: 'Plan Your Stay', to: ROUTES.booking },
  },
};