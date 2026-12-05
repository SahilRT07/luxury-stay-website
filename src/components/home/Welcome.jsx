import AnimatedNumber from '../ui/AnimatedNumber';
import { ArrowRight } from 'lucide-react';
import Section from '../ui/Section';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import SmartImage from '../ui/SmartImage';
import { welcome } from '../../data/home';
import './Welcome.css';

export default function Welcome() {
  const { eyebrow, title, paragraphs, stats, cta, images } = welcome;

  return (
    <Section tone="ivory" id="welcome">
      <div className="welcome">
        <Reveal className="welcome__text">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="welcome__title">{title}</h2>
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          <dl className="welcome__stats">
            {stats.map(({ value, label }) => (
              <div className="welcome__stat" key={label}>
                <dt className="welcome__stat-label">{label}</dt>
               <dd className="welcome__stat-value">
  <AnimatedNumber value={value} />
</dd>
              </div>
            ))}
          </dl>

          <Button to={cta.to} variant="dark" icon={ArrowRight}>
            {cta.label}
          </Button>
        </Reveal>

        <Reveal className="welcome__media" delay={0.15}>
          <div className="welcome__main">
            <div className="welcome__photo media-frame">
              <SmartImage
                id={images.main.id}
                alt={images.main.alt}
                widths={[480, 768, 1200]}
                sizes="(min-width: 960px) 40vw, 90vw"
              />
            </div>
          </div>
          <div className="welcome__detail media-frame">
            <SmartImage
              id={images.detail.id}
              alt={images.detail.alt}
              widths={[480, 768]}
              sizes="(min-width: 960px) 20vw, 40vw"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}