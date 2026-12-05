import { bookingLimits, contactMethods } from '../data/booking';
import { contactTopics } from '../data/contact';
import { getOfferBySlug } from '../data/offers';
import { getRoomBySlug } from '../data/rooms';
import { siteConfig } from '../data/siteConfig';
import { formatDisplayDate, toISODate } from './dates';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const toInt = (value, fallback, min, max) => {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) return fallback;
  return Math.min(max, Math.max(min, parsed));
};

const defaultSubject = () => `Booking inquiry: ${siteConfig.name}`;

/** Builds the booking form's starting values from URL query parameters, ignoring anything invalid. */
export function getInitialValues(params) {
  const today = toISODate(new Date());
  const rawCheckIn = params.get('checkIn') ?? '';
  const rawCheckOut = params.get('checkOut') ?? '';

  const checkIn = DATE_PATTERN.test(rawCheckIn) && rawCheckIn >= today ? rawCheckIn : '';
  const checkOut = checkIn && DATE_PATTERN.test(rawCheckOut) && rawCheckOut > checkIn ? rawCheckOut : '';

  const roomSlug = params.get('room') ?? '';
  const offerSlug = params.get('offer') ?? '';

  return {
    checkIn,
    checkOut,
    adults: toInt(params.get('adults'), 2, 1, bookingLimits.maxAdults),
    children: toInt(params.get('children'), 0, 0, bookingLimits.maxChildren),
    room: getRoomBySlug(roomSlug) ? roomSlug : '',
    offer: getOfferBySlug(offerSlug) ? offerSlug : '',
    name: '',
    email: '',
    phone: '',
    contactMethod: 'email',
    message: '',
  };
}

/** Plain-text version of a booking inquiry, used for email, WhatsApp and copy. */
export function buildInquiryMessage(values, { room, offer, nights }) {
  const contactLabel =
    contactMethods.find((method) => method.value === values.contactMethod)?.label ?? 'Email';

  const lines = [
    `Booking inquiry for ${siteConfig.name}`,
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Preferred contact: ${contactLabel}`,
    '',
    `Check-in: ${formatDisplayDate(values.checkIn)}`,
    `Check-out: ${formatDisplayDate(values.checkOut)}${nights ? ` (${nights} ${nights === 1 ? 'night' : 'nights'})` : ''}`,
    `Guests: ${values.adults} ${values.adults === 1 ? 'adult' : 'adults'}${
      values.children ? `, ${values.children} ${values.children === 1 ? 'child' : 'children'}` : ''
    }`,
  ];

  if (room) lines.push(`Room: ${room.name}`);
  if (offer) lines.push(`Offer: ${offer.title}`);
  if (values.message.trim()) lines.push('', 'Special requests:', values.message.trim());

  return lines.join('\n');
}

/** Plain-text version of a contact message. */
export function buildContactMessage(values) {
  const topic = contactTopics.find((item) => item.value === values.topic)?.label ?? 'General question';
  const lines = [
    `Message for ${siteConfig.name}`,
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
  ];
  if (values.phone.trim()) lines.push(`Phone: ${values.phone.trim()}`);
  lines.push(`Topic: ${topic}`, '', values.message.trim());
  return lines.join('\n');
}

export function getContactSubject(values) {
  const topic = contactTopics.find((item) => item.value === values.topic)?.label ?? 'General question';
  return `${topic}: ${siteConfig.name}`;
}

export function buildMailtoLink(message, subject = defaultSubject()) {
  return `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

// Opens Gmail's web compose window with the message filled in. No email app needed.
export function buildGmailLink(message, subject = defaultSubject()) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: siteConfig.contact.email,
    su: subject,
    body: message,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}