import styles from './Timeline.module.css';

export interface TimelineItem {
  label: string;
  /** Mono meta text such as a duration. */
  meta: string;
  body: string;
}

export interface TimelineProps {
  items: TimelineItem[];
  /** Index of the item marked with the orange active node. */
  activeIndex?: number;
  /** Accessible name for the list. */
  label: string;
}

/** Vertical timeline with CSS-drawn rail and nodes. */
export function Timeline({ items, activeIndex = 0, label }: TimelineProps) {
  return (
    <ol className={styles.list} aria-label={label}>
      {items.map((item, i) => (
        <li key={item.label} className={`${styles.item} ${i === activeIndex ? styles.active : ''}`}>
          <span className={styles.node} aria-hidden="true" />
          <span className="mono-label">{item.meta}</span>
          <h3 className={styles.title}>{item.label}</h3>
          <p className={styles.body}>{item.body}</p>
        </li>
      ))}
    </ol>
  );
}
