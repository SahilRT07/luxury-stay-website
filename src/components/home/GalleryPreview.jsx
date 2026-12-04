import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';
import { galleryItems } from '../../data/gallery';
import { gallerySection } from '../../data/home';
import { cx } from '../../utils/cx';
import './GalleryPreview.css';

const sizesByShape = {
  wide: '(min-width: 768px) 50vw, 100vw',
  tall: '(min-width: 768px) 25vw, 50vw',
  standard: '(min-width: 768px) 25vw, 50vw',
};

export default function GalleryPreview() {
  const { eyebrow, title, subtitle, cta } = gallerySection;

  return (
    <Section tone="ivory" id="gallery-preview">
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
      </Reveal>

      <ul className="gallery-preview__grid list-reset">
        {galleryItems.map(({ id, label, shape, image }, index) => (
          <Reveal
            as="li"
            key={id}
            delay={(index % 3) * 0.08}
            className={cx('gallery-tile', 'media-frame', 'zoom-on-hover', `gallery-tile--${shape}`)}
          >
            <SmartImage
              id={image.id}
              alt={image.alt}
              widths={[480, 768, 1200]}
              sizes={sizesByShape[shape]}
            />
            <span className="gallery-tile__caption">{label}</span>
          </Reveal>
        ))}
      </ul>

      <div className="gallery-preview__cta">
        <Button to={cta.to} variant="dark" size="lg" icon={ArrowRight}>
          {cta.label}
        </Button>
      </div>
    </Section>
  );
}