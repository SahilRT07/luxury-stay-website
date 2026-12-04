import { siteConfig } from '../data/siteConfig';

const digitsOnly = (value) => String(value ?? '').replace(/\D/g, '');

// True when WhatsApp is switched on in siteConfig AND a number is set in .env.local.
export function isWhatsAppConfigured() {
  return siteConfig.whatsapp.enabled && digitsOnly(siteConfig.whatsapp.number).length >= 8;
}

export function buildWhatsAppLink(message = siteConfig.whatsapp.greeting) {
  const number = digitsOnly(siteConfig.whatsapp.number);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}