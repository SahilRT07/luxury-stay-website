import { ArrowRight } from 'lucide-react';
import Button from './Button';
import SmartImage from './SmartImage';
import './ImageCard.css';

/** Photo card with title, text and an optional link. Works on light or dark sections. */
export default function ImageCard({ image, title, text, cta, ratio = '4 / 5' }) {
  return (
    <article className="image-card zoom-on-hover" style={{ '--card-ratio': ratio }}>
      <div className="image-card__media media-frame">
        <SmartImage
          id={image.id}
          alt={image.alt}
          widths={[480, 768, 1200]}
          sizes="(min-width: 900px) 33vw, 100vw"
        />
      </div>
      <div className="image-card__body">
        <h3 className="image-card__title">{title}</h3>
        <p className="image-card__text">{text}</p>
        {cta && (
          <Button to={cta.to} variant="link" icon={ArrowRight} className="image-card__link">
            {cta.label}
            <span className="visually-hidden">: {title}</span>
          </Button>
        )}
      </div>
    </article>
  );
}