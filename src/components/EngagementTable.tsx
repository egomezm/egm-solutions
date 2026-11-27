import styles from './EngagementTable.module.css';

export interface EngagementRow {
  id: string;
  name: string;
  bestFor: string;
  deliverables: string;
  timeline: string;
  from: string;
}

export interface EngagementTableProps {
  caption: string;
  columns: {
    model: string;
    bestFor: string;
    deliverables: string;
    timeline: string;
    startingAt: string;
  };
  rows: EngagementRow[];
}

/** Engagement-model comparison. Renders as a table on wide screens and stacked labelled rows on mobile. */
export function EngagementTable({ caption, columns, rows }: EngagementTableProps) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <caption className="visually-hidden">{caption}</caption>
        <thead>
          <tr>
            {Object.values(columns).map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <th scope="row" data-label={columns.model}>
                {r.name}
              </th>
              <td data-label={columns.bestFor}>{r.bestFor}</td>
              <td data-label={columns.deliverables}>{r.deliverables}</td>
              <td data-label={columns.timeline} className={styles.mono}>
                {r.timeline}
              </td>
              <td data-label={columns.startingAt} className={`${styles.mono}`}>
                {r.from}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
