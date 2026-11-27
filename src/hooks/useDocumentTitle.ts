import { useEffect } from 'react';
import { useI18n } from './useI18n';

/** Sets document.title to "<page> · EGM Solutions" (or just the site name when empty). */
export function useDocumentTitle(page?: string) {
  const { t } = useI18n();
  useEffect(() => {
    document.title = page
      ? `${page} · ${t.meta.siteName}`
      : `${t.meta.siteName} — Eduardo Gomez · ${t.hero.tagline}`;
  }, [page, t]);
}
