import { motion } from 'framer-motion';
import SmartImage from './SmartImage';
import Breadcrumbs from './Breadcrumbs';
import './PageHeader.css';

/**
 * Photo banner for inner pages. The page's route must be listed in
 * transparentNavRoutes (data/navigation.js) so the navbar sits over the photo.
 */
export default function PageHeader({ eyebrow, title, subtitle, image, breadcrumbs }) {
  return (
    <section className="page-header">
      <div className="page-header__media">
        {image && <SmartImage id={image.id} alt={image.alt} sizes="100vw" priority />}
        <div className="page-header__overlay" />
      </div>

      <div className="container page-header__inner">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="page-header__title">{title}</h1>
          {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
        </motion.div>
      </div>
    </section>
  );
}