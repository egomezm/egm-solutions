import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useI18n } from '../hooks/useI18n';
import { LangToggle } from './LangToggle';
import { LogoMark } from './LogoMark';
import { ThemeToggle } from './ThemeToggle';
import styles from './Nav.module.css';

const links = [
  { to: '/', key: 'home' },
  { to: '/services', key: 'services' },
  { to: '/portfolio', key: 'portfolio' },
  { to: '/credentials', key: 'credentials' },
  { to: '/about', key: 'about' },
  { to: '/contact', key: 'contact' },
] as const;

/** Sticky top navigation with language/theme toggles and a collapsible mobile menu. */
export function Nav() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link to="/" className={styles.brand} onClick={() => setOpen(false)}>
          <LogoMark size={34} />
          <span className={styles.brandText}>EGM Solutions</span>
        </Link>
        <nav
          id="primary-nav"
          aria-label={t.common.primaryNav}
          className={`${styles.nav} ${open ? styles.open : ''}`}
        >
          <ul className={styles.list}>
            {links.map(({ to, key }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                  onClick={() => setOpen(false)}
                >
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className={styles.burger}
            aria-expanded={open}
            aria-controls="primary-nav"
            aria-label={open ? t.common.closeMenu : t.common.menu}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={styles.burgerBars} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
