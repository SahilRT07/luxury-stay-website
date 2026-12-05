import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

const PATTERN = /^(\D*)(\d+)(\D*)$/;

/**
 * Counts up to a number when scrolled into view. Handles values like "42" or "24h".
 * Years (1000 and over) and non-numeric values are shown as they are.
 */
export default function AnimatedNumber({ value, duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -80px 0px' });
  const reduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);

  const match = PATTERN.exec(String(value));
  const target = match ? Number(match[2]) : 0;
  const canAnimate = Boolean(match) && target < 1000 && !reduceMotion;

  useEffect(() => {
    if (!canAnimate || !inView) return undefined;

    const controls = animate(0, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setCurrent(Math.round(latest)),
    });
    return () => controls.stop();
  }, [canAnimate, inView, target, duration]);

  if (!canAnimate) return <span ref={ref}>{value}</span>;

  const [, prefix, , suffix] = match;

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {prefix}
        {current}
        {suffix}
      </span>
      <span className="visually-hidden">{value}</span>
    </span>
  );
} 