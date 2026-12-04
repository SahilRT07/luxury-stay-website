const pad = (value) => String(value).padStart(2, '0');

// Local-time YYYY-MM-DD (avoids the off-by-one-day bug of toISOString()).
export function toISODate(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function parseISODate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return { year, month, day };
}

export function addDays(iso, days) {
  const { year, month, day } = parseISODate(iso);
  return toISODate(new Date(year, month - 1, day + days));
}

export function getNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  const start = parseISODate(checkIn);
  const end = parseISODate(checkOut);
  const diff = Math.round(
    (Date.UTC(end.year, end.month - 1, end.day) -
      Date.UTC(start.year, start.month - 1, start.day)) /
      86400000
  );
  return Math.max(diff, 0);
}

// Friendly date for display, e.g. "Fri, 12 Dec 2026".
export function formatDisplayDate(iso, locale = 'en-GB') {
  if (!iso) return '';
  const { year, month, day } = parseISODate(iso);
  return new Date(year, month - 1, day).toLocaleDateString(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}