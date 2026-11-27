import { LogoMark } from './LogoMark';
import { format } from '../i18n';
import { useI18n } from '../hooks/useI18n';
import styles from './Footer.module.css';

/** Site footer. Shows the app version (Major.Minor.Patch) from package.json, unobtrusively. */
export function Footer() {
  const { t } = useI18n();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <LogoMark size={28} />
          <div>
            <p className={styles.name}>EGM Solutions</p>
            <p className={styles.tag}>{t.footer.tagline}</p>
          </div>
        </div>
        <div className={styles.meta}>
          <p>{format(t.footer.rights, { year: new Date().getFullYear() })}</p>
          <p className={`mono-label ${styles.version}`}>
            {t.common.version} <span data-testid="app-version">{__APP_VERSION__}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
