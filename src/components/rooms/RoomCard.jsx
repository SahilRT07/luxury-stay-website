import { ArrowRight, Maximize2, Users } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import Button from '../ui/Button';
import { currency } from '../../data/rooms';
import { getRoomPath } from '../../data/navigation';
import { formatPrice } from '../../utils/format';
import './RoomCard.css';

/** Reused on the homepage now and on the Rooms page in Phase 3. */
export default function RoomCard({ room }) {
  const { slug, name, description, guests, size, priceFrom, image } = room;

  return (
    <article className="room-card zoom-on-hover">
      <div className="room-card__media media-frame">
        <SmartImage
          id={image.id}
          alt={image.alt}
          widths={[480, 768, 1200]}
          sizes="(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>

      <div className="room-card__body">
        <h3 className="room-card__title">{name}</h3>
        <p className="room-card__description">{description}</p>

        <ul className="room-card__meta list-reset">
          <li>
            <Users size={16} aria-hidden="true" />
            Up to {guests} guests
          </li>
          <li>
            <Maximize2 size={16} aria-hidden="true" />
            {size} m²
          </li>
        </ul>

        <div className="room-card__footer">
          <p className="room-card__price">
            <span className="room-card__from">From</span> {formatPrice(priceFrom, currency)}{' '}
            <small>/ night</small>
          </p>
          <Button to={getRoomPath(slug)} variant="link" icon={ArrowRight} className="room-card__link">
            View Details
            <span className="visually-hidden"> of {name}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}    