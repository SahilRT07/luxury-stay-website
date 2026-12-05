import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import Button from '../ui/Button';
import { ROUTES, primaryCta } from '../../data/navigation';
import { siteConfig } from '../../data/siteConfig';
import './MobileBookBar.css';

/** Phones only: the navbar button is hidden there, so a slim bar appears after scrolling. */
export default function MobileBookBar() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 600));

  const show = scrolled && pathname !== ROUTES.booking;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="mobile-book-bar"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mobile-book-bar__name">{siteConfig.name}</p>
          <Button to={primaryCta.to} size="sm">
            {primaryCta.label}
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}