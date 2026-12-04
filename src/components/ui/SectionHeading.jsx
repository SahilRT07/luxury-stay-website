import { cx } from '../../utils/cx';

/**
 * Eyebrow label + title + optional subtitle.
 * Inside a dark Section the colours adapt automatically;
 * use `light` for dark photo backgrounds outside a Section.
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  light = false,
  as: Heading = 'h2',
  className,
}) {
  return (
    <div
      className={cx(
        'section-heading',
        `section-heading--${align}`,
        light && 'section-heading--light',
        className
      )}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading className="section-heading__title">{title}</Heading>
      {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
    </div>
  );
}