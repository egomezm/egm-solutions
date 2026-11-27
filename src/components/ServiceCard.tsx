import { Card } from './Card';
import styles from './ServiceCard.module.css';

export interface ServiceCardProps {
  /** Mono index label, e.g. "01". */
  index: string;
  title: string;
  description: string;
  /** Short bullet list of what is included. */
  points: string[];
}

/** Card describing one service area. */
export function ServiceCard({ index, title, description, points }: ServiceCardProps) {
  return (
    <Card as="article" interactive className={styles.card}>
      <span className={`mono-label ${styles.index}`}>{index}</span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{description}</p>
      <ul className={styles.points}>
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </Card>
  );
}
