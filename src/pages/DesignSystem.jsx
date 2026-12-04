import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, MessageCircle, Phone } from 'lucide-react';

import Section from '../components/ui/Section.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';

import { ROUTES, getRoomPath } from '../data/navigation.js';
import { siteConfig } from '../data/siteConfig.js';

import './DesignSystem.css';
const colorTokens = [
  { name: 'Warm Ivory', token: '--color-ivory' },
  { name: 'Soft Beige', token: '--color-beige' },
  { name: 'Champagne Gold', token: '--color-gold' },
  { name: 'Deep Gold (text)', token: '--color-gold-deep' },
  { name: 'Charcoal Black', token: '--color-charcoal' },
  { name: 'White', token: '--color-white' },
];

const routeIndex = [
  { label: 'Home', to: ROUTES.home, phase: 'Phase 2' },
  { label: 'Rooms & Suites', to: ROUTES.rooms, phase: 'Phase 3' },
  { label: 'Room Details (sample)', to: getRoomPath('sample-suite'), phase: 'Phase 3' },
  { label: 'Booking Inquiry', to: ROUTES.booking, phase: 'Phase 4' },
  { label: 'Dining', to: ROUTES.dining, phase: 'Phase 5' },
  { label: 'Amenities', to: ROUTES.amenities, phase: 'Phase 5' },
  { label: 'Gallery', to: ROUTES.gallery, phase: 'Phase 6' },
  { label: 'About Us', to: ROUTES.about, phase: 'Phase 6' },
  { label: 'Contact', to: ROUTES.contact, phase: 'Phase 6' },
  { label: '404 page (unknown route)', to: '/this-page-does-not-exist', phase: 'Phase 1' },
];

export default function DesignSystem() {
  return (
    <>
      <Section tone="ivory">
        <SectionHeading
          as="h1"
          eyebrow="Phase 1"
          title="Design System"
          subtitle={`${siteConfig.name} foundations: colour, typography, buttons and motion. This is a development reference page and can be removed before the demo is shared.`}
        />

        <div className="ds-block">
          <h2 className="ds-title">Colour</h2>
          <div className="swatch-grid">
            {colorTokens.map(({ name, token }) => (
              <div className="swatch" key={token}>
                <span className="swatch__color" style={{ backgroundColor: `var(${token})` }} />
                <span className="swatch__name">{name}</span>
                <code className="swatch__token">{token}</code>
              </div>
            ))}
          </div>
        </div>

        <div className="ds-block">
          <h2 className="ds-title">Typography</h2>
          <p className="display">Quiet luxury, beautifully kept</p>
          <h1>Heading one: Rooms &amp; Suites</h1>
          <h2>Heading two: A table by the lake</h2>
          <h3>Heading three: The spa at dusk</h3>
          <p className="ds-body">
            Body text is set in Jost at a comfortable reading size and line height. It stays
            calm and legible so the photography and headings can carry the atmosphere.
          </p>
          <span className="eyebrow">Eyebrow label</span>
        </div>

        <div className="ds-block">
          <h2 className="ds-title">Buttons</h2>
          <div className="ds-row">
            <Button icon={ArrowRight}>Primary</Button>
            <Button variant="dark" icon={CalendarDays} iconPosition="start">Dark</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="link" icon={ArrowRight}>Link style</Button>
          </div>
          <div className="ds-row">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="ds-row">
            <Button href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, '')}`} variant="outline" icon={Phone} iconPosition="start">
              Call reception
            </Button>
            <Button variant="outline" icon={MessageCircle} iconPosition="start" disabled={!siteConfig.whatsapp.number}>
              {siteConfig.whatsapp.number ? 'WhatsApp inquiry' : 'WhatsApp not configured'}
            </Button>
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <SectionHeading
          eyebrow="Dark section"
          title="On charcoal backgrounds"
          subtitle="Eyebrows, subtitles and focus rings adapt automatically inside a dark section."
        />
        <div className="ds-row ds-row--center">
          <Button size="lg">Primary</Button>
          <Button variant="outline-light" size="lg">Outline light</Button>
          <Button variant="link" icon={ArrowRight}>Link style</Button>
        </div>
      </Section>

      <Section tone="beige">
        <SectionHeading
          eyebrow="Motion"
          title="Reveal on scroll"
          subtitle="Scroll-triggered fade and lift, played once, with a consistent easing curve."
        />
        <div className="reveal-grid">
          {[0, 0.12, 0.24].map((delay) => (
            <Reveal key={delay} delay={delay} className="reveal-card">
              <h3>Staggered card</h3>
              <p>Delay: {delay}s</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="ivory">
        <SectionHeading
          eyebrow="Routing"
          title="Route map"
          subtitle="Every page below should open and fade in smoothly."
        />
        <ul className="route-list list-reset">
          {routeIndex.map(({ label, to, phase }) => (
            <li key={to}>
              <Link to={to}>
                <span>{label}</span>
                <span className="route-list__phase">{phase}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="ds-row ds-row--center">
          <Button to={ROUTES.home} variant="dark">Back to Home</Button>
        </div>
      </Section>
    </>
  );
}