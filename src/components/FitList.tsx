import { Badge } from './Badge';
import { HudPanel } from './HudPanel';
import styles from './FitList.module.css';

export interface FitListProps {
  title: string;
  /** Mono status text such as "MATCH". */
  status: string;
  items: string[];
  /** `match` uses the aqua tone; `nomatch` is muted. */
  tone: 'match' | 'nomatch';
}

/** HUD panel listing qualities of a best-fit (or not-a-fit) client. */
export function FitList({ title, status, items, tone }: FitListProps) {
  return (
    <HudPanel
      as="section"
      title={status}
      status={
        <Badge tone={tone === 'match' ? 'ok' : 'neutral'} dot={tone === 'match'}>
          {status}
        </Badge>
      }
    >
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.list}>
        {items.map((i) => (
          <li key={i} className={tone === 'match' ? styles.yes : styles.no}>
            {i}
          </li>
        ))}
      </ul>
    </HudPanel>
  );
}
