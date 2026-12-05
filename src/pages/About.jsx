import AnimatedNumber from '../components/ui/AnimatedNumber';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import PageHeader from '../components/ui/PageHeader';
import CtaBand from '../components/ui/CtaBand';
import SmartImage from '../components/ui/SmartImage';
import { aboutPage } from '../data/about';
import { ROUTES } from '../data/navigation';
import './About.css';

const getInitials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

export default function About() {
  const {
    header,
    story,
    stats,
    valuesHeading,
    values,
    journeyHeading,
    milestones,
    teamHeading,
    team,
    teamNote,
    cta,
  } = aboutPage;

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
        <div className="about-story">
          <Reveal>
            <span className="eyebrow">{story.eyebrow}</span>
            <h2 className="about-story__title">{story.title}</h2>
            {story.paragraphs.map((paragraph) => (
              <p key={paragraph} className="about-story__text">
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal className="about-story__media" delay={0.15}>
            <div className="about-story__main">
              <div className="about-story__photo media-frame">
                <SmartImage
                  id={story.images.main.id}
                  alt={story.images.main.alt}
                  widths={[480, 768, 1200]}
                  sizes="(min-width: 960px) 40vw, 90vw"
                />
              </div>
            </div>
            <div className="about-story__detail media-frame">
              <SmartImage
                id={story.images.detail.id}
                alt={story.images.detail.alt}
                widths={[480, 768]}
                sizes="(min-width: 960px) 20vw, 40vw"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="dark">
        <dl className="about-stats">
          {stats.map(({ value, label }, index) => (
            <Reveal key={label} delay={index * 0.08} className="about-stat">
              <dt className="about-stat__label">{label}</dt>
            <dd className="about-stat__value">
  <AnimatedNumber value={value} />
</dd>
            </Reveal>
          ))}
        </dl>
      </Section>

      <Section tone="beige">
        <Reveal>
          <SectionHeading
            eyebrow={valuesHeading.eyebrow}
            title={valuesHeading.title}
            subtitle={valuesHeading.subtitle}
          />
        </Reveal>
        <ul className="about-values list-reset">
          {values.map(({ id, icon: Icon, title, text }, index) => (
            <Reveal as="li" key={id} delay={index * 0.08} className="about-value">
              <Icon size={30} strokeWidth={1.25} aria-hidden="true" />
              <h3 className="about-value__title">{title}</h3>
              <p className="about-value__text">{text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="ivory">
        <Reveal>
          <SectionHeading
            eyebrow={journeyHeading.eyebrow}
            title={journeyHeading.title}
            subtitle={journeyHeading.subtitle}
          />
        </Reveal>
        <ol className="timeline list-reset">
          {milestones.map(({ year, title, text }, index) => (
            <Reveal as="li" key={year} delay={index * 0.06} className="timeline__item">
              <span className="timeline__year">{year}</span>
              <div>
                <h3 className="timeline__title">{title}</h3>
                <p className="timeline__text">{text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="beige">
        <Reveal>
          <SectionHeading
            eyebrow={teamHeading.eyebrow}
            title={teamHeading.title}
            subtitle={teamHeading.subtitle}
          />
        </Reveal>
        <ul className="team list-reset">
          {team.map(({ id, name, role, bio }, index) => (
            <Reveal as="li" key={id} delay={index * 0.08} className="team-card">
              <span className="team-card__monogram" aria-hidden="true">
                {getInitials(name)}
              </span>
              <h3 className="team-card__name">{name}</h3>
              <p className="team-card__role">{role}</p>
              <p className="team-card__bio">{bio}</p>
            </Reveal>
          ))}
        </ul>
        <p className="team-note">{teamNote}</p>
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