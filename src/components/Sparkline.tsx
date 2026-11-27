import { useId } from 'react';
import styles from './Sparkline.module.css';

export interface SparklineProps {
  /** Data series; at least two points. */
  data: number[];
  width?: number;
  height?: number;
  /** Uses the orange accent stroke. One per section at most. */
  highlight?: boolean;
}

/** Decorative inline SVG sparkline with a draw-in animation. Hidden from assistive tech. */
export function Sparkline({ data, width = 120, height = 36, highlight }: SparklineProps) {
  const id = useId();
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pad = 3;
  const pts = data.map((v, i) => {
    const x = pad + (i / (data.length - 1)) * (width - pad * 2);
    const y = height - pad - ((v - min) / span) * (height - pad * 2);
    return [x, y] as const;
  });
  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const area = `${pad},${height} ${line} ${width - pad},${height}`;
  const [lx, ly] = pts[pts.length - 1];
  return (
    <svg
      className={`${styles.spark} ${highlight ? styles.accent : ''}`}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="0.28" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill={`url(#${id})`} />
      <polyline
        className={styles.line}
        points={line}
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle cx={lx} cy={ly} r="2.6" fill="currentColor" />
    </svg>
  );
}
