/** Numeric data for the HUD stats; labels live in the i18n dictionaries (stats.<id>). */
export interface StatDatum {
  id: 'years' | 'enterprise' | 'founder' | 'apps';
  value: number;
  suffix?: string;
  /** Decorative sparkline series (illustrative, not measured data). */
  trend: number[];
  /** The single orange-highlighted metric. */
  highlight?: boolean;
}

export const stats: StatDatum[] = [
  { id: 'years', value: 20, suffix: '+', trend: [2, 3, 3, 5, 6, 8, 9, 12, 15, 20] },
  { id: 'enterprise', value: 15, trend: [1, 2, 4, 4, 6, 7, 9, 11, 13, 15] },
  { id: 'founder', value: 18, trend: [1, 2, 3, 5, 6, 9, 11, 13, 16, 18] },
  {
    id: 'apps',
    value: 20,
    suffix: '+',
    trend: [1, 1, 3, 4, 7, 9, 12, 15, 18, 20],
    highlight: true,
  },
];
