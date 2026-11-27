import { useI18n } from '../hooks/useI18n';
import { useTheme } from '../hooks/useTheme';
import styles from './Toggle.module.css';

/** Dark/light switch. The icon is drawn in CSS; the accessible name states the action. */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();
  const label = theme === 'dark' ? t.toggles.toLight : t.toggles.toDark;
  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      <span
        className={`${styles.themeIcon} ${theme === 'dark' ? styles.moon : styles.sun}`}
        aria-hidden="true"
      />
    </button>
  );
}
