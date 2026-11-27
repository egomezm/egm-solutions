import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';

export interface CounterProps {
  /** Final value to count up to. */
  value: number;
  /** Text appended after the number, e.g. "+". */
  suffix?: string;
  prefix?: string;
  /** Animation length in ms. */
  duration?: number;
  className?: string;
}

/** Number that counts up once when scrolled into view. Shows the final value immediately with reduced motion. */
export function Counter({
  value,
  suffix = '',
  prefix = '',
  duration = 1400,
  className,
}: CounterProps) {
  const reduced = useReducedMotion();
  const [ref, seen] = useInView<HTMLSpanElement>(0.4);
  const [animated, setAnimated] = useState(0);
  const shown = reduced ? value : animated;

  useEffect(() => {
    if (reduced || !seen) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setAnimated(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, reduced, value, duration]);

  return (
    <span ref={ref} className={className} aria-label={`${prefix}${value}${suffix}`}>
      <span aria-hidden="true">
        {prefix}
        {shown}
        {suffix}
      </span>
    </span>
  );
}
