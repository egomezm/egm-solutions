import type { ReactNode } from 'react';
import styles from './Card.module.css';

export interface CardProps {
  /** Lifts and glows on hover. Enable for clickable/interactive cards. */
  interactive?: boolean;
  as?: 'div' | 'article' | 'li' | 'blockquote' | 'figure';
  className?: string;
  children: ReactNode;
}

/** Generic glass surface for grouped content. */
export function Card({ interactive, as: Tag = 'div', className, children }: CardProps) {
  return (
    <Tag
      className={[styles.card, interactive ? styles.interactive : '', className ?? '']
        .join(' ')
        .trim()}
    >
      {children}
    </Tag>
  );
}
