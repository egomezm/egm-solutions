import { siteConfig } from '../data/config';
import { format } from '../i18n';
import { useI18n } from '../hooks/useI18n';
import { Badge } from './Badge';

export interface AvailabilityBadgeProps {
  /** Override the config values (mainly for tests). */
  status?: 'open' | 'limited' | 'closed';
  month?: string;
}

/** Status chip driven by src/data/config.ts so availability is editable in one place. */
export function AvailabilityBadge({
  status = siteConfig.availability.status,
  month = siteConfig.availability.month,
}: AvailabilityBadgeProps) {
  const { t } = useI18n();
  const text = format(t.availability[status], { month });
  return (
    <Badge tone={status === 'open' ? 'ok' : status === 'limited' ? 'primary' : 'neutral'} dot>
      <span className="visually-hidden">{t.availability.label}: </span>
      {text}
    </Badge>
  );
}
