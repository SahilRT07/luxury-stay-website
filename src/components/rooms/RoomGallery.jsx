import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import { cx } from '../../utils/cx';
import './RoomGallery.css';

/** Large photo with thumbnails, arrow buttons and left/right arrow-key support. */
export default function RoomGallery({ images, roomName }) {
  const [index, setIndex] = useState(0);
  const total = images.length;
  const current = images[index];

  const go = (next) => setIndex((next + total) % total);

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(index - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(index + 1);
    }
  };

  return (
    <section
      className="room-gallery"
      aria-label={`${roomName} photo gallery`}
      onKeyDown={handleKeyDown}
    >
      <div className="room-gallery__stage media-frame">
        <SmartImage
          key={current.id}
          id={current.id}
          alt={current.alt}
          priority={index === 0}
          widths={[768, 1200, 1800]}
          sizes="(min-width: 1100px) 1200px, 100vw"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              className="room-gallery__nav room-gallery__nav--prev"
              onClick={() => go(index - 1)}
              aria-label="Previous photo"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="room-gallery__nav room-gallery__nav--next"
              onClick={() => go(index + 1)}
              aria-label="Next photo"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}

        <p className="room-gallery__counter" aria-live="polite">
          {index + 1} / {total}
        </p>
      </div>

      {total > 1 && (
        <ul className="room-gallery__thumbs list-reset">
          {images.map((image, i) => (
            <li key={image.id}>
              <button
                type="button"
                className={cx('room-gallery__thumb', 'media-frame', i === index && 'is-active')}
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1} of ${total}`}
                aria-current={i === index ? 'true' : undefined}
              >
                <SmartImage id={image.id} alt="" widths={[480]} sizes="20vw" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}