import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import PageHeader from '../components/ui/PageHeader';
import CtaBand from '../components/ui/CtaBand';
import FeatureRow from '../components/ui/FeatureRow';
import ImageCard from '../components/ui/ImageCard';
import SmartImage from '../components/ui/SmartImage';
import MenuTabs from '../components/dining/MenuTabs';
import { ROUTES } from '../data/navigation';
import { dietaryKey, diningPage, experiences, menus, venues } from '../data/dining';
import './Dining.css';

export default function Dining() {
  const { header, intro, venuesHeading, menuHeading, experiencesHeading, cta } = diningPage;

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
        <div className="dining-intro">
          <Reveal>
            <span className="eyebrow">{intro.eyebrow}</span>
            <h2 className="dining-intro__title">{intro.title}</h2>
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="dining-intro__text">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <div className="dining-intro__media">
            <Reveal className="dining-intro__image media-frame">
              <SmartImage
                id={intro.images.dish.id}
                alt={intro.images.dish.alt}
                widths={[480, 768, 1200]}
                sizes="(min-width: 900px) 22vw, 45vw"
              />
            </Reveal>
            <Reveal className="dining-intro__image dining-intro__image--offset media-frame" delay={0.15}>
              <SmartImage
                id={intro.images.interior.id}
                alt={intro.images.interior.alt}
                widths={[480, 768, 1200]}
                sizes="(min-width: 900px) 22vw, 45vw"
              />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="beige" id="venues">
        <Reveal>
          <SectionHeading
            eyebrow={venuesHeading.eyebrow}
            title={venuesHeading.title}
            subtitle={venuesHeading.subtitle}
          />
        </Reveal>
        {venues.map((venue, index) => (
          <FeatureRow
            key={venue.id}
            eyebrow={venue.eyebrow}
            title={venue.name}
            text={venue.description}
            image={venue.image}
            details={venue.details}
            highlights={venue.highlights}
            reverse={index % 2 === 1}
          />
        ))}
      </Section>

      <Section tone="ivory" id="menus">
        <Reveal>
          <SectionHeading
            eyebrow={menuHeading.eyebrow}
            title={menuHeading.title}
            subtitle={menuHeading.subtitle}
          />
        </Reveal>
        <MenuTabs menus={menus} dietaryKey={dietaryKey} />
        <p className="dining-note">{menuHeading.allergyNote}</p>
      </Section>

      <Section tone="dark" id="occasions">
        <Reveal>
          <SectionHeading
            eyebrow={experiencesHeading.eyebrow}
            title={experiencesHeading.title}
            subtitle={experiencesHeading.subtitle}
          />
        </Reveal>
        <ul className="experiences list-reset">
          {experiences.map((experience, index) => (
            <Reveal as="li" key={experience.id} delay={index * 0.1}>
              <ImageCard
                image={experience.image}
                title={experience.title}
                text={experience.text}
                cta={{ label: experiencesHeading.ctaLabel, to: experiencesHeading.ctaTo }}
              />
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBand
        eyebrow={cta.eyebrow}
        title={cta.title}
        text={cta.text}
        primary={cta.primary}
        secondary={cta.secondary}
      />
    </>
  );
}