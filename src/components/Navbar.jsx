import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { REPO_PAGE } from '../data/lontar';

const NAV_ITEMS = [
  { href: '#unduh', label: 'Instalasi' },
  { href: '#demo', label: 'Demo' },
  { href: '#arsitektur', label: 'Arsitektur' },
  { href: '#versi', label: 'Versi' },
  { href: '#rilis', label: 'Rilis' },
];
const WEB_APP_URL = 'https://crootagent.github.io/lontar/';

function getInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)')?.matches) {
    return 'light';
  }
  return 'dark';
}

function ThemeIcon({ theme }) {
  if (theme === 'light') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="4" />
      <line x1="12" y1="20" x2="12" y2="22" />
      <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
      <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
      <line x1="2" y1="12" x2="4" y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
      <line x1="6.34" y1="17.66" x2="4.93" y2="19.07" />
      <line x1="19.07" y1="4.93" x2="17.66" y2="6.34" />
    </svg>
  );
}

export default function Navbar({ version }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('lontar_theme', next);
    } catch {
      // Ignore storage failures
    }
  };

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-link" aria-label="Beranda Lontar CLI">
          <svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true">
            <path d="M6 5h4v16.5h10V25H4V21.5h2V5z" fill="#F2917B" />
            <path d="M16 9l7.5 6.5L16 22l-2.4-2.4 4.8-4.1-4.8-4.1L16 9z" fill="#F2917B" />
            <rect x="24.5" y="21.5" width="3.5" height="3.5" rx="0.8" fill="currentColor" opacity="0.72" />
          </svg>
          <span>Lontar</span>
          <span className="brand-version tabular">{version}</span>
        </a>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a
            href={WEB_APP_URL}
            className="btn btn-primary nav-web-cta"
          >
            Buka Web
          </a>
          <button
            type="button"
            className="theme-toggle-btn"
            aria-label={theme === 'light' ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
            title={theme === 'light' ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
            onClick={toggleTheme}
          >
            <ThemeIcon theme={theme} />
          </button>
          <a
            href={REPO_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            GitHub
          </a>
        </nav>

        <div className="mobile-header-actions">
          <a href={WEB_APP_URL} className="btn btn-primary mobile-web-pill">
            Web
          </a>
          <button
            type="button"
            className="theme-toggle-btn mobile-theme-btn"
            aria-label={theme === 'light' ? 'Ganti ke tema gelap' : 'Ganti ke tema terang'}
            onClick={toggleTheme}
          >
            <ThemeIcon theme={theme} />
          </button>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="mobile-drawer-nav" aria-label="Navigasi seluler">
              <a
                href={WEB_APP_URL}
                className="btn btn-primary"
                onClick={() => setMenuOpen(false)}
              >
                Buka Lontar Web
              </a>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={REPO_PAGE}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                onClick={() => setMenuOpen(false)}
              >
                GitHub
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
