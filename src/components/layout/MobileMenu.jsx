import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, X } from 'lucide-react';
import Logo from './Logo';
import Button from '../ui/Button';
import { ROUTES, mainNav, primaryCta } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import { cx } from '../../utils/cx';
import './MobileMenu.css';

const ease = [0.22, 1, 0.36, 1];

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

export default function MobileMenu({ id, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const { contact } = siteConfig;
  const telHref = `tel:${contact.phone.replace(/[^+\d]/g, '')}`;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panelRef.current) return;

      // Keep keyboard focus inside the open menu.
      const focusable = panelRef.current.querySelectorAll('a[href], button:not([disabled])');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      id={id}
      ref={panelRef}
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Main menu"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.7, ease }}
    >
      <div className="container mobile-menu__top">
        <Logo onClick={onClose} />
        <button ref={closeRef} type="button" className="mobile-menu__close" onClick={onClose}>
          <span>Close</span>
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="container mobile-menu__body">
        <nav aria-label="Mobile navigation">
          <motion.ul
            className="mobile-menu__links list-reset"
            variants={listVariants}
            initial="hidden"
            animate="visible"
          >
            {mainNav.map(({ label, to }, index) => (
              <motion.li key={to} variants={itemVariants}>
                <NavLink
                  to={to}
                  end={to === ROUTES.home}
                  className={({ isActive }) => cx('mobile-menu__link', isActive && 'is-active')}
                  onClick={onClose}
                >
                  <span className="mobile-menu__index" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{label}</span>
                </NavLink>
              </motion.li>
            ))}
          </motion.ul>
        </nav>

        <div className="mobile-menu__footer">
          <Button to={primaryCta.to} fullWidth onClick={onClose}>
            {primaryCta.label}
          </Button>
          <ul className="mobile-menu__contact list-reset">
            <li>
              <a href={telHref}>
                <Phone size={16} aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>
                <Mail size={16} aria-hidden="true" />
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}