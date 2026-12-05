import { useLocation, useOutlet } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import PageTransition from './PageTransition';
import ScrollProgress from './ScrollProgress';
import BackToTop from './BackToTop';
import MobileBookBar from './MobileBookBar';

const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

/**
 * App shell: skip link, navbar, animated page area, footer and floating helpers.
 * useOutlet() keeps the outgoing page rendered while it fades out.
 */
export default function Layout() {
  const location = useLocation();
  const outlet = useOutlet();

  return (
    <>
      <ScrollProgress />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <AnimatePresence mode="wait" initial={false} onExitComplete={scrollToTop}>
          <PageTransition key={location.pathname}>{outlet}</PageTransition>
        </AnimatePresence>
      </main>

      <Footer />

      <BackToTop />
      <MobileBookBar />
    </>
  );
}