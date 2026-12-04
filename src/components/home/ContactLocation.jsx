import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';
import { ROUTES } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import { contactSection } from '../../data/home';
import './ContactLocation.css';

export default function ContactLocation() {
  const { eyebrow, title, subtitle, mapLabel, mapNote } = contactSection;
  const { contact } = siteConfig;
  const telHref = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;

  return (
    <Section tone="beige" id="contact-location">
      <div className="contact-location">
        <Reveal>
          <SectionHeading align="left" eyebrow={eyebrow} title={title} subtitle={subtitle} />

          <ul className="contact-list list-reset">
            <li className="contact-item">
              <MapPin className="contact-item__icon" size={22} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="contact-item__label">Address</p>
                <p className="contact-item__value">
                  {contact.address.line1}
                  <br />
                  {contact.address.line2}, {contact.address.line3}
                </p>
              </div>
            </li>
            <li className="contact-item">
              <Phone className="contact-item__icon" size={22} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="contact-item__label">Phone</p>
                <p className="contact-item__value">
                  <a href={telHref}>{contact.phone}</a>
                </p>
              </div>
            </li>
            <li className="contact-item">
              <Mail className="contact-item__icon" size={22} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="contact-item__label">Email</p>
                <p className="contact-item__value">
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </p>
              </div>
            </li>
            <li className="contact-item">
              <Clock className="contact-item__icon" size={22} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <p className="contact-item__label">Reception</p>
                <p className="contact-item__value">
                  {contact.receptionHours}
                  <br />
                  Check-in from {contact.checkInTime} · Check-out by {contact.checkOutTime}
                </p>
              </div>
            </li>
          </ul>

          <div className="contact-location__actions">
            <Button to={ROUTES.contact} variant="dark">
              Contact Us
            </Button>
            <Button to={ROUTES.booking} variant="outline">
              Book Your Stay
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="map-placeholder" role="img" aria-label={`${mapLabel} for the hotel location`}>
            <div className="map-placeholder__card">
              <MapPin className="map-placeholder__pin" size={32} strokeWidth={1.25} aria-hidden="true" />
              <p className="map-placeholder__title">{contact.address.line2}</p>
              <p className="map-placeholder__label">{mapLabel}</p>
              <p className="map-placeholder__note">{mapNote}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}