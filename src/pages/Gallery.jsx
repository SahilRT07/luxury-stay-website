import { useCallback, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import PageHeader from '../components/ui/PageHeader';
import CtaBand from '../components/ui/CtaBand';
import CategoryTabs from '../components/ui/CategoryTabs';
import SmartImage from '../components/ui/SmartImage';
import Lightbox from '../components/gallery/Lightbox';
import { galleryCategories, galleryPage, galleryPhotos } from '../data/gallery';
import { ROUTES } from '../data/navigation';
import './Gallery.css';

export default function Gallery() {
  const [category, setCategory] = useState('all');
  const [openIndex, setOpenIndex] = useState(null);
  const openerRef = useRef(null);

  const photos = useMemo(
    () =>
      category === 'all'
        ? galleryPhotos
        : galleryPhotos.filter((photo) => photo.category === category),
    [category]
  );

  const openLightbox = (index, event) => {
    openerRef.current = event.currentTarget;
    setOpenIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setOpenIndex(null);
    openerRef.current?.focus();
  }, []);

  const { header, heading, cta } = galleryPage;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        subtitle={header.subtitle}
        image={header.image}
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: header.title }]}
      />

      <Section tone="ivory">
        <Reveal>
          <SectionHeading eyebrow={heading.eyebrow} title={heading.title} subtitle={heading.subtitle} />
        </Reveal>

        <CategoryTabs
          options={galleryCategories}
          value={category}
          onChange={setCategory}
          label="Filter photos by category"
        />
        <p className="gallery-count" aria-live="polite">
          {photos.length} {photos.length === 1 ? 'photo' : 'photos'}
        </p>

        <ul key={category} className="gallery-masonry list-reset">
          {photos.map((photo, index) => (
            <Reveal as="li" key={photo.id} delay={(index % 6) * 0.05} className="masonry-item">
              <button
                type="button"
                className="masonry-tile media-frame zoom-on-hover"
                style={{ aspectRatio: photo.ratio }}
                onClick={(event) => openLightbox(index, event)}
                aria-label={`View larger: ${photo.label}`}
              >
                <SmartImage
                  id={photo.image.id}
                  alt={photo.image.alt}
                  widths={[480, 768, 1200]}
                  sizes="(min-width: 1000px) 33vw, (min-width: 600px) 50vw, 100vw"
                />
                <span className="masonry-tile__caption">{photo.label}</span>
              </button>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand
        eyebrow={cta.eyebrow}
        title={cta.title}
        text={cta.text}
        primary={{ label: 'Send a Booking Inquiry', to: ROUTES.booking }}
        secondary={{ label: 'View Rooms & Suites', to: ROUTES.rooms }}
      />

      <AnimatePresence>
        {openIndex !== null && (
          <Lightbox
            photos={photos}
            index={openIndex}
            onIndexChange={setOpenIndex}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </>
  );
}