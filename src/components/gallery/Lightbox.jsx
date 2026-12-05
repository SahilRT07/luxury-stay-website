import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import './Lightbox.css';

/**
 * Full-screen photo viewer. Esc closes, left/right arrows navigate,
 * swipe works on touch, Tab stays inside, page scroll is locked.
 */
export default function Lightbox({ photos, index, onIndexChange, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchStartX = useRef(null);

  const total = photos.length;
  const photo = photos[index];

  const go = useCallback(
    (next) => onIndexChange((next + total) % total),
    [onIndexChange, total]
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        go(index - 1);
      } else if (event.key === 'ArrowRight') {
        go(index + 1);
      } else if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll('button');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [go, index, onClose]);

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) go(delta < 0 ? index + 1 : index - 1);
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget || event.target.classList.contains('lightbox__stage')) {
      onClose();
    }
  };

  return createPortal(
    <motion.div
      ref={dialogRef}
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleBackdropClick}
    >
      <div className="lightbox__top">
        <p className="lightbox__counter" aria-live="polite">
          {index + 1} / {total}
        </p>
        <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose}>
          <span>Close</span>
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="lightbox__stage" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        {total > 1 && (
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={() => go(index - 1)}
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
        )}

        <figure className="lightbox__figure">
          <div className="lightbox__image">
            <SmartImage
              key={photo.id}
              id={photo.image.id}
              alt={photo.image.alt}
              widths={[768, 1200, 1800]}
              sizes="100vw"
              priority
            />
          </div>
          <figcaption className="lightbox__caption">{photo.label}</figcaption>
        </figure>

        {total > 1 && (
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={() => go(index + 1)}
            aria-label="Next photo"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        )}
      </div>
    </motion.div>,
    document.body
  );
}