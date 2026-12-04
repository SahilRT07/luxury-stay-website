// Brand and business details. All values below are fictional demo content.
// Replace them to re-skin this demo for a real client.

export const siteConfig = {
  name: 'Luxury Stay',
  tagline: 'Where every stay becomes a story',
  description:
    'A premium hotel, lodge and resort experience: elegant rooms and suites, fine dining and refined hospitality.',

  contact: {
    phone: '+1 (555) 010-0123',
    email: 'reservations@luxurystay.example',
    address: {
      line1: '1 Heritage Lane',
      line2: 'Lakeside Hills',
      line3: 'Valley Road',
    },
    receptionHours: 'Open 24 hours',
    checkInTime: '2:00 PM',
    checkOutTime: '11:00 AM',
  },

  // WhatsApp inquiry (demo option). The number comes from VITE_WHATSAPP_NUMBER.
  whatsapp: {
    enabled: true,
    number: import.meta.env.VITE_WHATSAPP_NUMBER ?? '',
    greeting: 'Hello Luxury Stay, I would like to enquire about a stay.',
  },

  // Social links point to the platform home pages in this demo.
  social: [
    { label: 'Instagram', url: 'https://www.instagram.com/' },
    { label: 'Facebook', url: 'https://www.facebook.com/' },
    { label: 'YouTube', url: 'https://www.youtube.com/' },
  ],

  // Shown near the booking form so visitors are never misled.
  demoNotice:
    'This is a demonstration website. Inquiries are not processed and no reservations are made.',
};

export const footerContent = {
  ctaTitle: 'Your quiet corner of the hills is waiting',
};