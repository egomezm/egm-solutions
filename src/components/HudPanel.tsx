import type { ReactNode } from 'react';
import styles from './HudPanel.module.css';

export interface HudPanelProps {
  /** Mono caption in the panel header. */
  title?: string;
  /** Optional right-aligned header content, e.g. a Badge. */
  status?: ReactNode;
  /** Element used for the panel; use `section`/`article` when it has a heading. */
  as?: 'div' | 'section' | 'article' | 'aside' | 'li' | 'figure';
  /** Adds an orange corner marker: the single emphasis for the panel. */
  highlight?: boolean;
  className?: string;
  children: ReactNode;
}

/** Glass panel with thin glowing border and corner brackets drawn in CSS. */
export function HudPanel({
  title,
  status,
  as: Tag = 'div',
  highlight,
  className,
  children,
}: HudPanelProps) {
  return (
    <Tag
      className={[styles.panel, highlight ? styles.highlight : '', className ?? '']
        .join(' ')
        .trim()}
    >
      {(title || status) && (
        <div className={styles.header}>
          <span className="mono-label">{title}</span>
          {status}
        </div>
      )}
      {children}
    </Tag>
  );
}
