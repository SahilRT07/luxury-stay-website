import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import PageHeader from '../components/ui/PageHeader';
import CtaBand from '../components/ui/CtaBand';
import FeatureRow from '../components/ui/FeatureRow';
import HoursTable from '../components/ui/HoursTable';
import { ROUTES } from '../data/navigation';
import { amenityHours, amenitiesPage, amenitySpotlights, moreAmenities } from '../data/amenities';
import './Amenities.css';

export default function Amenities() {
  const { header, spotlightsHeading, moreHeading, hoursHeading, cta } = amenitiesPage;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        subtitle={header.subtitle}
        image={header.image}
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: header.title }]}
      />

      <Section tone="ivory" id="signature">
        <Reveal>
          <SectionHeading
            eyebrow={spotlightsHeading.eyebrow}
            title={spotlightsHeading.title}
            subtitle={spotlightsHeading.subtitle}
          />
        </Reveal>
        {amenitySpotlights.map((spotlight, index) => (
          <FeatureRow
            key={spotlight.id}
            eyebrow={spotlight.eyebrow}
            title={spotlight.title}
            text={spotlight.text}
            image={spotlight.image}
            details={spotlight.details}
            highlights={spotlight.highlights}
            reverse={index % 2 === 1}
          />
        ))}
      </Section>

      <Section tone="beige" id="included">
        <Reveal>
          <SectionHeading
            eyebrow={moreHeading.eyebrow}
            title={moreHeading.title}
            subtitle={moreHeading.subtitle}
          />
        </Reveal>
        <ul className="amenity-tiles list-reset">
          {moreAmenities.map(({ id, icon: Icon, title, text }, index) => (
            <Reveal as="li" key={id} delay={(index % 4) * 0.06} className="amenity-tile">
              <Icon size={28} strokeWidth={1.25} aria-hidden="true" />
              <h3 className="amenity-tile__title">{title}</h3>
              <p className="amenity-tile__text">{text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="ivory" id="hours">
        <div className="amenity-hours">
          <Reveal>
            <span className="eyebrow">{hoursHeading.eyebrow}</span>
            <h2 className="amenity-hours__title">{hoursHeading.title}</h2>
            <p className="amenity-hours__text">{hoursHeading.text}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <HoursTable caption="Facility opening hours" rows={amenityHours} />
          </Reveal>
        </div>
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