import { useI18n } from '../hooks/useI18n';
import styles from './Toggle.module.css';

/** EN/ES switch. Shows the language you will switch to. */
export function LangToggle() {
  const { lang, toggleLang, t } = useI18n();
  const other = lang === 'en' ? 'ES' : 'EN';
  return (
    <button
      type="button"
      className={`${styles.toggle} ${styles.lang}`}
      onClick={toggleLang}
      aria-label={t.toggles.switchTo}
      title={t.toggles.switchTo}
      lang={lang === 'en' ? 'es' : 'en'}
    >
      {other}
    </button>
  );
}
