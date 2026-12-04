import { motion } from 'framer-motion';

/**
 * Fades and lifts its content into view once, when scrolled into the viewport.
 * `as` accepts any HTML tag name supported by framer-motion (div, section, li, ...).
 */
export default function Reveal({ as = 'div', delay = 0, y = 28, children, ...rest }) {
  const Component = motion[as] ?? motion.div;

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Component>
  );
}