import type { ReactNode } from 'react';
import styles from './Badge.module.css';

export interface BadgeProps {
  /** `accent` is the orange emphasis tone; use sparingly. */
  tone?: 'primary' | 'neutral' | 'accent' | 'ok';
  /** Show a small status dot before the text. */
  dot?: boolean;
  children: ReactNode;
}

/** Compact mono status chip. */
export function Badge({ tone = 'primary', dot, children }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[tone]}`}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}
