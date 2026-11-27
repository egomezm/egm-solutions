import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import styles from './Section.module.css';

export interface SectionProps {
  /** Unique id; also wires aria-labelledby to the heading. */
  id: string;
  /** Mono eyebrow, e.g. "01 / Capabilities". */
  eyebrow?: string;
  title: string;
  lead?: string;
  /** Heading level to render for the title. Defaults to 2. */
  level?: 1 | 2;
  children?: ReactNode;
}

/** Page section with eyebrow, heading and lead copy, revealed on scroll. */
export function Section({ id, eyebrow, title, lead, level = 2, children }: SectionProps) {
  const Heading = level === 1 ? 'h1' : 'h2';
  return (
    <section className={styles.section} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal className={styles.head}>
          {eyebrow && <p className={`mono-label ${styles.eyebrow}`}>{eyebrow}</p>}
          <Heading id={`${id}-title`} className={styles.title}>
            {title}
          </Heading>
          {lead && <p className={styles.lead}>{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
