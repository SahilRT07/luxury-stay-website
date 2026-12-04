import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import Button from '../ui/Button';
import { mainNav, primaryCta } from '../../data/navigation';
import { footerContent, siteConfig } from '../../data/siteConfig';
import './Footer.css';

export default function Footer() {
  const { contact, social } = siteConfig;
  const telHref = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cta">
          <h2 className="footer__cta-title">{footerContent.ctaTitle}</h2>
          <Button to={primaryCta.to} size="lg">
            {primaryCta.label}
          </Button>
        </div>

        <div className="footer__grid">
          <div className="footer__brand">
            <Logo />
            <p className="footer__about">{siteConfig.description}</p>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="footer__heading">Explore</h3>
            <ul className="footer__list list-reset">
              {mainNav.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="footer__link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="footer__heading">Contact</h3>
            <address className="footer__address">
              <p className="footer__item">
                <MapPin size={18} aria-hidden="true" />
                <span>
                  {contact.address.line1}
                  <br />
                  {contact.address.line2}
                  <br />
                  {contact.address.line3}
                </span>
              </p>
              <p className="footer__item">
                <Phone size={18} aria-hidden="true" />
                <a href={telHref} className="footer__link">
                  {contact.phone}
                </a>
              </p>
              <p className="footer__item">
                <Mail size={18} aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="footer__link">
                  {contact.email}
                </a>
              </p>
            </address>
            <p className="footer__hours">Reception: {contact.receptionHours}</p>
          </div>

          <div>
            <h3 className="footer__heading">Follow</h3>
            <ul className="footer__list list-reset">
              {social.map(({ label, url }) => (
                <li key={label}>
                  <a
                    href={url}
                    className="footer__link footer__social"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.demoNotice}</p>
        </div>
      </div>
    </footer>
  );
}