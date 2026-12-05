import { contactLimits } from '../data/contact';
import { bookingLimits } from '../data/booking';
import { getNights, toISODate } from './dates';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\-\s\d]+$/;

/** Returns an object of error messages keyed by field name. Empty object = valid. */
export function validateInquiry(values, room) {
  const errors = {};
  const today = toISODate(new Date());

  if (!values.checkIn) {
    errors.checkIn = 'Please choose a check-in date.';
  } else if (values.checkIn < today) {
    errors.checkIn = 'Check-in cannot be in the past.';
  }

  if (!values.checkOut) {
    errors.checkOut = 'Please choose a check-out date.';
  } else if (values.checkIn && values.checkOut <= values.checkIn) {
    errors.checkOut = 'Check-out must be after check-in.';
  } else if (values.checkIn && getNights(values.checkIn, values.checkOut) > bookingLimits.maxNights) {
    errors.checkOut = `Stays longer than ${bookingLimits.maxNights} nights are arranged directly with the team.`;
  }

  const guests = values.adults + values.children;
  if (room && guests > room.guests) {
    errors.guests = `The ${room.name} sleeps up to ${room.guests} guests. Choose fewer guests or a larger room.`;
  }

  const name = values.name.trim();
  if (!name) errors.name = 'Please enter your full name.';
  else if (name.length < 2) errors.name = 'Your name looks too short.';

  const email = values.email.trim();
  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';

  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, '');
  if (!phone) errors.phone = 'Please enter a phone number.';
  else if (!PHONE_PATTERN.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }

  if (values.message.length > bookingLimits.maxMessageLength) {
    errors.message = `Please keep your message under ${bookingLimits.maxMessageLength} characters.`;
  }

  return errors;
}

/** Contact form validation. Phone is optional but must be valid if given. */
export function validateContact(values) {
  const errors = {};

  const name = values.name.trim();
  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Your name looks too short.';

  const email = values.email.trim();
  if (!email) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.';

  const phone = values.phone.trim();
  const phoneDigits = phone.replace(/\D/g, '');
  if (phone && (!PHONE_PATTERN.test(phone) || phoneDigits.length < 7 || phoneDigits.length > 15)) {
    errors.phone = 'Please enter a valid phone number (7 to 15 digits), or leave it blank.';
  }

  const message = values.message.trim();
  if (!message) errors.message = 'Please write a short message.';
  else if (message.length < 10) errors.message = 'Please add a little more detail (at least 10 characters).';
  else if (message.length > contactLimits.maxMessageLength) {
    errors.message = `Please keep your message under ${contactLimits.maxMessageLength} characters.`;
  }

  return errors;
}