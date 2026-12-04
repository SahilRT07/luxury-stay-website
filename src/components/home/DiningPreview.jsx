import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';
import { diningSection } from '../../data/home';
import './DiningPreview.css';

export default function DiningPreview() {
  const { eyebrow, title, subtitle, highlights, cta, images } = diningSection;

  return (
    <Section tone="dark" id="dining-preview">
      <div className="dining">
        <div className="dining__media">
          <Reveal className="dining__image media-frame">
            <SmartImage
              id={images.dish.id}
              alt={images.dish.alt}
              widths={[480, 768, 1200]}
              sizes="(min-width: 960px) 22vw, 45vw"
            />
          </Reveal>
          <Reveal className="dining__image dining__image--offset media-frame" delay={0.15}>
            <SmartImage
              id={images.interior.id}
              alt={images.interior.alt}
              widths={[480, 768, 1200]}
              sizes="(min-width: 960px) 22vw, 45vw"
            />
          </Reveal>
        </div>

        <Reveal className="dining__text">
          <SectionHeading align="left" eyebrow={eyebrow} title={title} subtitle={subtitle} />

          <ul className="dining__list list-reset">
            {highlights.map(({ name, detail }) => (
              <li className="dining__item" key={name}>
                <h3 className="dining__item-name">{name}</h3>
                <p className="dining__item-detail">{detail}</p>
              </li>
            ))}
          </ul>

          <Button to={cta.to} icon={ArrowRight}>
            {cta.label}
          </Button>
        </Reveal>
      </div>
    </Section>
  );
}