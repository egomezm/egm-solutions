import { createContext } from 'react';
import type { Dictionary, Lang } from '../i18n';

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: Dictionary;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
