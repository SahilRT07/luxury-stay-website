import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';
import { amenities } from '../../data/amenities';
import { amenitiesSection } from '../../data/home';
import './AmenitiesPreview.css';

export default function AmenitiesPreview() {
  const { eyebrow, title, subtitle, cta, image } = amenitiesSection;

  return (
    <Section tone="ivory" id="amenities-preview">
      <div className="amenities">
        <div className="amenities__intro">
          <Reveal>
            <SectionHeading align="left" eyebrow={eyebrow} title={title} subtitle={subtitle} />
            <Button to={cta.to} variant="outline">
              {cta.label}
            </Button>
          </Reveal>

          <Reveal className="amenities__image media-frame" delay={0.15}>
            <SmartImage
              id={image.id}
              alt={image.alt}
              widths={[480, 768, 1200]}
              sizes="(min-width: 1100px) 40vw, 100vw"
            />
          </Reveal>
        </div>

        <ul className="amenities__grid list-reset">
          {amenities.map(({ id, icon: Icon, title: name, description }, index) => (
            <Reveal as="li" key={id} className="amenity" delay={(index % 2) * 0.1}>
              <Icon className="amenity__icon" size={30} strokeWidth={1.25} aria-hidden="true" />
              <div>
                <h3 className="amenity__title">{name}</h3>
                <p className="amenity__text">{description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}