import { en, type Dictionary } from './en';
import { es } from './es';

export type Lang = 'en' | 'es';
export const LANGS: readonly Lang[] = ['en', 'es'];
export const dictionaries: Record<Lang, Dictionary> = { en, es };
export type { Dictionary };

/** Replace {token} placeholders in a translated string. */
export function format(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
}
