import { motion, useReducedMotion } from 'framer-motion';

const ease = [0.22, 1, 0.36, 1];

/**
 * Plays once when scrolled into view.
 * variant: 'fade' (default, fade and lift) or 'mask' (a wipe that uncovers the content).
 * `as` accepts any HTML tag supported by framer-motion (div, section, li, ...).
 */
export default function Reveal({
  as = 'div',
  variant = 'fade',
  delay = 0,
  y = 28,
  children,
  ...rest
}) {
  const reduceMotion = useReducedMotion();
  const Component = motion[as] ?? motion.div;
  const isMask = variant === 'mask';

  if (reduceMotion) {
    return <Component {...rest}>{children}</Component>;
  }

  return (
    <Component
      initial={isMask ? { clipPath: 'inset(0 0 100% 0)' } : { opacity: 0, y }}
      whileInView={isMask ? { clipPath: 'inset(0 0 0% 0)' } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: isMask ? 1.1 : 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </Component>
  );
}