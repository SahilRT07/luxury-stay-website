import { Check } from 'lucide-react';
import Button from './Button';
import Reveal from './Reveal';
import SmartImage from './SmartImage';
import { cx } from '../../utils/cx';
import './FeatureRow.css';

/**
 * Photo beside text, with optional detail rows and highlights.
 * Set `reverse` to put the photo on the right on wide screens.
 */
export default function FeatureRow({
  eyebrow,
  title,
  text,
  image,
  details = [],
  highlights = [],
  reverse = false,
  cta,
}) {
  return (
    <article className={cx('feature-row', reverse && 'feature-row--reverse')}>
      <Reveal variant="mask" className="feature-row__media media-frame">
        <SmartImage
          id={image.id}
          alt={image.alt}
          widths={[480, 768, 1200]}
          sizes="(min-width: 900px) 50vw, 100vw"
        />
      </Reveal>

      <Reveal className="feature-row__text" delay={0.1}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h3 className="feature-row__title">{title}</h3>
        <p className="feature-row__lead">{text}</p>

        {details.length > 0 && (
          <dl className="feature-row__details">
            {details.map(({ icon: Icon, label, value }) => (
              <div className="feature-row__detail" key={label}>
                <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {highlights.length > 0 && (
          <ul className="feature-row__highlights list-reset">
            {highlights.map((highlight) => (
              <li key={highlight}>
                <Check size={16} aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
        )}

        {cta && (
          <Button to={cta.to} variant="outline">
            {cta.label}
          </Button>
        )}
      </Reveal>
    </article>
  );
}