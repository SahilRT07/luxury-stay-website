import { useState } from 'react';
import { imageSrcSet, imageUrl } from '../../data/images';
import { cx } from '../../utils/cx';
import './SmartImage.css';

/**
 * Responsive image with fade-in and a graceful fallback.
 * Pass `id` (Unsplash photo id) or `src` (any URL / imported local file).
 * It fills its parent: give the parent a height or aspect-ratio.
 */
export default function SmartImage({
  id,
  src,
  alt,
  sizes = '100vw',
  widths,
  priority = false,
  className,
  imgClassName,
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  const resolvedSrc = src ?? imageUrl(id, 1200);
  const srcSet = src ? undefined : imageSrcSet(id, widths);

  return (
    <div className={cx('smart-image', className)}>
      {failed ? (
        <div className="smart-image__fallback" role="img" aria-label={alt}>
          <span aria-hidden="true">LS</span>
        </div>
      ) : (
        <img
          className={cx('smart-image__img', loaded && 'is-loaded', imgClassName)}
          src={resolvedSrc}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : undefined}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}