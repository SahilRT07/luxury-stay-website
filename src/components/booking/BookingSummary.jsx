import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import { ROUTES, getRoomPath } from '../../data/navigation';
import { currency } from '../../data/rooms';
import { siteConfig } from '../../data/siteConfig';
import { formatDisplayDate } from '../../utils/dates';
import { formatPrice } from '../../utils/format';
import './BookingSummary.css';

function Row({ label, value }) {
  return (
    <div className="booking-summary__row">
      <dt>{label}</dt>
      <dd className={value ? undefined : 'is-empty'}>{value || 'Not selected'}</dd>
    </div>
  );
}

/** Live summary that updates as the form is filled in. */
export default function BookingSummary({ values, room, offer, nights }) {
  const { contact, demoNotice } = siteConfig;
  const telHref = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;
  const total = room && nights > 0 ? room.priceFrom * nights : 0;

  const guestText = `${values.adults} ${values.adults === 1 ? 'adult' : 'adults'}${
    values.children ? `, ${values.children} ${values.children === 1 ? 'child' : 'children'}` : ''
  }`;

  return (
    <div className="booking-summary">
      <h2 className="booking-summary__title">Your inquiry</h2>

      {room ? (
        <div className="booking-summary__room">
          <div className="booking-summary__photo media-frame">
            <SmartImage id={room.image.id} alt={room.image.alt} widths={[480, 768]} sizes="8rem" />
          </div>
          <div>
            <p className="booking-summary__room-name">{room.name}</p>
            <Link to={getRoomPath(room.slug)} className="booking-summary__link">
              View room details
            </Link>
          </div>
        </div>
      ) : (
        <p className="booking-summary__empty">
          No room chosen yet. <Link to={ROUTES.rooms}>Browse rooms & suites</Link>
        </p>
      )}

      <dl className="booking-summary__list">
        <Row label="Check-in" value={formatDisplayDate(values.checkIn)} />
        <Row label="Check-out" value={formatDisplayDate(values.checkOut)} />
        <Row label="Nights" value={nights > 0 ? String(nights) : ''} />
        <Row label="Guests" value={guestText} />
        {offer && <Row label="Offer" value={offer.title} />}
      </dl>

      {total > 0 && (
        <div className="booking-summary__estimate">
          <p className="booking-summary__estimate-label">Indicative from</p>
          <p className="booking-summary__estimate-price">{formatPrice(total, currency)}</p>
          <p className="booking-summary__estimate-note">
            {nights} {nights === 1 ? 'night' : 'nights'} at the starting rate. This is not a quote;
            final pricing is confirmed by the team.
          </p>
        </div>
      )}

      <ul className="booking-summary__contact list-reset">
        <li>
          <a href={telHref}>
            <Phone size={16} aria-hidden="true" />
            {contact.phone}
          </a>
        </li>
        <li>
          <a href={`mailto:${contact.email}`}>
            <Mail size={16} aria-hidden="true" />
            {contact.email}
          </a>
        </li>
      </ul>

      <p className="booking-summary__note">{demoNotice}</p>
    </div>
  );
}