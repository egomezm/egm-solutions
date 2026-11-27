import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from './Badge';
import { Card } from './Card';
import styles from './CaseStudyCard.module.css';

export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  solution: string;
  result: string;
  metrics: { label: string; value: string }[];
}

export interface CaseStudyCardProps {
  study: CaseStudy;
  /** Localized headings for the four narrative blocks. */
  sections: { challenge: string; approach: string; solution: string; result: string };
  metricsLabel: string;
  expandLabel: string;
  collapseLabel: string;
  /** Label for the link to the full page. Omit to hide the link (e.g. on the detail page). */
  openPageLabel?: string;
  /** Start expanded. */
  defaultExpanded?: boolean;
  /** Heading level for the title. Defaults to 3. */
  headingLevel?: 2 | 3;
  /** Hide tag, title and summary (when the page already shows them). */
  hideHeader?: boolean;
}

/** Anonymized case study: summary + metrics always visible, Challenge/Approach/Solution/Result expandable. */
export function CaseStudyCard({
  study,
  sections,
  metricsLabel,
  expandLabel,
  collapseLabel,
  openPageLabel,
  defaultExpanded = false,
  headingLevel = 3,
  hideHeader = false,
}: CaseStudyCardProps) {
  const [open, setOpen] = useState(defaultExpanded);
  const regionId = useId();
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const blocks = ['challenge', 'approach', 'solution', 'result'] as const;
  return (
    <Card as="article" interactive className={styles.card}>
      {!hideHeader && (
        <>
          <Badge tone="neutral">{study.tag}</Badge>
          <Heading className={styles.title}>{study.title}</Heading>
          <p className={styles.summary}>{study.summary}</p>
        </>
      )}
      <dl className={styles.metrics} aria-label={metricsLabel}>
        {study.metrics.map((m, i) => (
          <div key={m.label} className={styles.metric}>
            <dt className="mono-label">{m.label}</dt>
            <dd className={i === 0 ? styles.hot : ''}>{m.value}</dd>
          </div>
        ))}
      </dl>
      <div
        id={regionId}
        className={`${styles.details} ${open ? styles.shown : ''}`}
        role="region"
        aria-label={study.title}
        hidden={!open}
      >
        <div className={styles.detailsInner}>
          {blocks.map((b) => (
            <div key={b} className={styles.block}>
              <h4 className={`mono-label ${styles.blockTitle}`}>{sections[b]}</h4>
              <p>{study[b]}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls={regionId}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? collapseLabel : expandLabel}
          <span className={`${styles.chev} ${open ? styles.chevOpen : ''}`} aria-hidden="true" />
        </button>
        {openPageLabel && (
          <Link className={styles.page} to={`/portfolio/${study.id}`}>
            {openPageLabel}
          </Link>
        )}
      </div>
    </Card>
  );
}
