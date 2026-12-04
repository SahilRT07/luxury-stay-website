// Formats a price using the currency settings in data/rooms.js.
export function formatPrice(amount, { code, locale }) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: code,
    maximumFractionDigits: 0,
  }).format(amount);
}