import { ArrowRight, Check } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';
import { offers } from '../../data/offers';
import { offersSection } from '../../data/home';
import { ROUTES } from '../../data/navigation';
import './Offers.css';

function OfferCard({ offer }) {
  const { slug, tag, title, description, perks, image } = offer;

  return (
    <article className="offer zoom-on-hover">
      <div className="offer__media media-frame">
        <SmartImage
          id={image.id}
          alt={image.alt}
          widths={[480, 768, 1200]}
          sizes="(min-width: 900px) 33vw, 100vw"
        />
        <span className="offer__tag">{tag}</span>
      </div>

      <div className="offer__body">
        <h3 className="offer__title">{title}</h3>
        <p className="offer__description">{description}</p>
        <ul className="offer__perks list-reset">
          {perks.map((perk) => (
            <li key={perk}>
              <Check size={16} aria-hidden="true" />
              {perk}
            </li>
          ))}
        </ul>
        <Button
          to={`${ROUTES.booking}?offer=${slug}`}
          variant="link"
          icon={ArrowRight}
          className="offer__link"
        >
          Explore Offer
          <span className="visually-hidden">: {title}</span>
        </Button>
      </div>
    </article>
  );
}

export default function Offers() {
  const { eyebrow, title, subtitle, note } = offersSection;

  return (
    <Section tone="ivory" id="offers">
      <Reveal>
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
      </Reveal>

      <ul className="offers__grid list-reset">
        {offers.map((offer, index) => (
          <Reveal as="li" key={offer.slug} delay={index * 0.1}>
            <OfferCard offer={offer} />
          </Reveal>
        ))}
      </ul>

      <p className="offers__note">{note}</p>
    </Section>
  );
}