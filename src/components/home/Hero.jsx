import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import Button from '../ui/Button';
import { hero } from '../../data/home';
import './Hero.css';

const ease = [0.22, 1, 0.36, 1];

const contentVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 1, ease } },
};

/** Full-screen hero. Children (the booking bar) are docked at the bottom. */
export default function Hero({ children }) {
  const { eyebrow, title, titleAccent, description, primaryCta, secondaryCta, image } = hero;

  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // The photo drifts slower than the page; the headline fades as you scroll away.
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '15%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, reduceMotion ? 1 : 0]);

  return (
    <section ref={sectionRef} className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <motion.div className="hero__parallax" style={{ y: imageY }}>
          <motion.div
            className="hero__zoom"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.6, ease }}
          >
            <SmartImage id={image.id} alt={image.alt} sizes="100vw" priority />
          </motion.div>
        </motion.div>
        <div className="hero__overlay" />
      </div>

      <div className="container hero__inner">
        <motion.div
          className="hero__content"
          style={{ opacity: contentOpacity }}
          variants={contentVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="eyebrow" variants={itemVariants}>
            {eyebrow}
          </motion.span>
          <motion.h1 id="hero-title" className="hero__title" variants={itemVariants}>
            {title} <em>{titleAccent}</em>
          </motion.h1>
          <motion.p className="hero__description" variants={itemVariants}>
            {description}
          </motion.p>
          <motion.div className="hero__actions" variants={itemVariants}>
            <Button to={primaryCta.to} size="lg" icon={ArrowRight}>
              {primaryCta.label}
            </Button>
            <Button to={secondaryCta.to} size="lg" variant="outline-light">
              {secondaryCta.label}
            </Button>
          </motion.div>
        </motion.div>

        {children && (
          <motion.div
            className="hero__dock"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
} 