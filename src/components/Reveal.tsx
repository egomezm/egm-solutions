import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useInView } from '../hooks/useInView';
import styles from './Reveal.module.css';

export interface RevealProps {
  /** Content to reveal when it scrolls into view. */
  children: ReactNode;
  /** Stagger delay in milliseconds. */
  delay?: number;
  /** Element to render. Defaults to div. */
  as?: ElementType;
  className?: string;
}

/** Fades and lifts its children in once, when scrolled into view. */
export function Reveal({ children, delay = 0, as: Tag = 'div', className }: RevealProps) {
  const [ref, seen] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={[styles.reveal, seen ? styles.seen : '', className ?? ''].join(' ').trim()}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
