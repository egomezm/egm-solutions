import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { dictionaries, type Lang } from '../i18n';
import { LanguageContext } from './language-context';

const KEY = 'egm.lang';

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    /* storage unavailable */
  }
  return (navigator.language || 'en').slice(0, 2).toLowerCase() === 'es' ? 'es' : 'en';
}

/** Provides the active language and dictionary; keeps <html lang> in sync and remembers the choice. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', dictionaries[lang].meta.description);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleLang = useCallback(() => setLang(lang === 'en' ? 'es' : 'en'), [lang, setLang]);

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t: dictionaries[lang] }),
    [lang, setLang, toggleLang],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
