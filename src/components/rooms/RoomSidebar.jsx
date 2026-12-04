import { BedDouble, Mail, Maximize2, Phone, Users } from 'lucide-react';
import Button from '../ui/Button';
import { currency } from '../../data/rooms';
import { ROUTES } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import { formatPrice } from '../../utils/format';
import './RoomSidebar.css';

/** Sticky booking summary. Sends the visitor to the booking inquiry, nothing is reserved. */
export default function RoomSidebar({ room }) {
  const { contact, demoNotice } = siteConfig;
  const telHref = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;

  return (
    <div className="room-sidebar">
      <p className="room-sidebar__from">From</p>
      <p className="room-sidebar__price">
        {formatPrice(room.priceFrom, currency)} <span>/ night</span>
      </p>

      <ul className="room-sidebar__facts list-reset">
        <li>
          <Users size={18} aria-hidden="true" />
          Up to {room.guests} guests
        </li>
        <li>
          <Maximize2 size={18} aria-hidden="true" />
          {room.size} m²
        </li>
        <li>
          <BedDouble size={18} aria-hidden="true" />
          {room.beds}
        </li>
      </ul>

      <Button to={`${ROUTES.booking}?room=${room.slug}`} size="lg" fullWidth>
        Request This Room
      </Button>

      <p className="room-sidebar__help">Questions about this room?</p>
      <ul className="room-sidebar__contact list-reset">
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

      <p className="room-sidebar__note">{demoNotice}</p>
    </div>
  );
}