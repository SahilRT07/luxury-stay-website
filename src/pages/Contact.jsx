import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Section from '../components/ui/Section';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import PageHeader from '../components/ui/PageHeader';
import CtaBand from '../components/ui/CtaBand';
import Accordion from '../components/ui/Accordion';
import MapPlaceholder from '../components/ui/MapPlaceholder';
import WhatsAppButton from '../components/ui/WhatsAppButton';
import ContactForm from '../components/contact/ContactForm';
import { contactPage, faqs, gettingHere } from '../data/contact';
import { ROUTES } from '../data/navigation';
import { siteConfig } from '../data/siteConfig';
import './Contact.css';

export default function Contact() {
  const { header, details, location, faqHeading, cta } = contactPage;
  const { contact, whatsapp } = siteConfig;
  const telHref = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        subtitle={header.subtitle}
        image={header.image}
        breadcrumbs={[{ label: 'Home', to: ROUTES.home }, { label: header.title }]}
      />

      <Section tone="ivory" id="get-in-touch">
        <div className="contact-layout">
          <Reveal>
            <SectionHeading
              align="left"
              eyebrow={details.eyebrow}
              title={details.title}
              subtitle={details.subtitle}
            />

            <ul className="contact-info list-reset">
              <li className="contact-info__item">
                <MapPin size={22} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="contact-info__label">Address</p>
                  <p>
                    {contact.address.line1}
                    <br />
                    {contact.address.line2}, {contact.address.line3}
                  </p>
                </div>
              </li>
              <li className="contact-info__item">
                <Phone size={22} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="contact-info__label">Phone</p>
                  <p>
                    <a href={telHref}>{contact.phone}</a>
                  </p>
                </div>
              </li>
              <li className="contact-info__item">
                <Mail size={22} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="contact-info__label">Email</p>
                  <p>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </p>
                </div>
              </li>
              <li className="contact-info__item">
                <Clock size={22} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <p className="contact-info__label">Reception</p>
                  <p>
                    {contact.receptionHours}
                    <br />
                    Check-in from {contact.checkInTime} · Check-out by {contact.checkOutTime}
                  </p>
                </div>
              </li>
            </ul>

            <WhatsAppButton message={whatsapp.greeting}>Chat on WhatsApp</WhatsAppButton>
          </Reveal>

          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </Section>

      <Section tone="beige" id="location">
        <Reveal>
          <SectionHeading
            eyebrow={location.eyebrow}
            title={location.title}
            subtitle={location.subtitle}
          />
        </Reveal>
        <div className="contact-location-grid">
          <Reveal>
            <MapPlaceholder
              place={contact.address.line2}
              label={location.mapLabel}
              note={location.mapNote}
            />
          </Reveal>
          <ul className="travel-list list-reset">
            {gettingHere.map(({ id, icon: Icon, title, text }, index) => (
              <Reveal as="li" key={id} delay={index * 0.1} className="travel-card">
                <Icon size={26} strokeWidth={1.25} aria-hidden="true" />
                <div>
                  <h3 className="travel-card__title">{title}</h3>
                  <p className="travel-card__text">{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="ivory" narrow id="faq">
        <Reveal>
          <SectionHeading
            eyebrow={faqHeading.eyebrow}
            title={faqHeading.title}
            subtitle={faqHeading.subtitle}
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion items={faqs} />
        </Reveal>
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