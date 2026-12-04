import { useCallback, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu } from 'lucide-react';
import Logo from './Logo';
import MobileMenu from './MobileMenu';
import Button from '../ui/Button';
import { ROUTES, mainNav, primaryCta, transparentNavRoutes } from '../../data/navigation';
import { cx } from '../../utils/cx';
import './Navbar.css';

// The logo already links home, so Home is left out of the desktop bar.
const desktopLinks = mainNav.filter((link) => link.to !== ROUTES.home);

export default function Navbar() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    // Hide when scrolling down past the first screen, reveal on any upward scroll.
    setHidden(latest > 480 && latest > previous);
  });

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  const overHero = transparentNavRoutes.includes(pathname) && !scrolled;

  return (
    <>
      <motion.header
        className={cx('navbar', overHero ? 'navbar--transparent' : 'navbar--solid')}
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onFocusCapture={() => setHidden(false)}
      >
        <div className="container navbar__inner">
          <Logo />

          <nav className="navbar__nav" aria-label="Main navigation">
            <ul className="navbar__links list-reset">
              {desktopLinks.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={({ isActive }) => cx('navbar__link', isActive && 'is-active')}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__actions">
            <Button to={primaryCta.to} size="sm" className="navbar__cta">
              {primaryCta.label}
            </Button>
            <button
              ref={toggleRef}
              type="button"
              className="navbar__toggle"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={26} aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Rendered outside the header: a transformed parent would break position: fixed. */}
      <AnimatePresence>
        {menuOpen && <MobileMenu id="mobile-menu" onClose={closeMenu} />}
      </AnimatePresence>
    </>
  );
}