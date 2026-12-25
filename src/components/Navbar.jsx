import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { WEB_APP_URL } from '../data/lontar';
import { smoothScrollTo } from '../lib/smoothScroll';
import Magnetic from './Magnetic';
import { EASE_DRAWER, EASE_OUT, SPRING_TAB } from './Reveal';

const NAV_ITEMS = [
  { id: 'uji', href: '#uji', label: 'Pengujian' },
  { id: 'arsitektur', href: '#arsitektur', label: 'Arsitektur' },
  { id: 'ekosistem', href: '#ekosistem', label: 'Ekosistem' },
  { id: 'pasang', href: '#pasang', label: 'Pasang' },
];

function getInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme;
  }
  return 'light';
}

export default function Navbar({ version, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);
  const [scrolled, setScrolled] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const cordScaleX = useSpring(scrollYProgress, { stiffness: 190, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#140F0A' : '#F3E9D6');
    try {
      localStorage.setItem('lontar_theme_v2', next);
    } catch {
      // Ignore private browsing storage error
    }
  };

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    smoothScrollTo(href === '#top' ? 0 : href, -64);
  };

  return (
    <header className={`l-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="l-wrap l-header-inner">
        <a
          href="#top"
          className="l-brand"
          aria-label="Lontar, kembali ke atas"
          onClick={(e) => handleNavClick(e, '#top')}
        >
          <svg
            className="l-brand-mark"
            viewBox="0 0 32 32"
            width="30"
            height="30"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="4" fill="var(--teak)" />
            <rect
              x="3"
              y="4"
              width="26"
              height="24"
              rx="2"
              fill="none"
              stroke="var(--teak-accent)"
              strokeWidth="1.2"
            />
            <circle cx="7" cy="16" r="1.4" fill="var(--teak-accent)" />
            <circle cx="25" cy="16" r="1.4" fill="var(--teak-accent)" />
            <path d="M11 9.5h2.6v10.4h7.4v2.6H11V9.5z" fill="var(--teak-ink)" />
            <path
              className="l-brand-nib"
              d="M18.2 10.5l4.2 3.5-4.2 3.5-1.5-1.6 2.3-1.9-2.3-1.9 1.5-1.6z"
              fill="var(--teak-accent)"
            />
          </svg>
          <span className="l-brand-name">Lontar</span>
          <span className="l-brand-ver tabular">{version}</span>
        </a>

        <nav className="l-nav" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`l-nav-link ${active ? 'is-current' : ''}`}
                onClick={(e) => handleNavClick(e, item.href)}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="l-nav-underline"
                    aria-hidden="true"
                    transition={reduced ? { duration: 0.14 } : SPRING_TAB}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="l-header-actions">
          <button
            type="button"
            className="l-theme-btn"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Ganti ke tema gelap Jelaga' : 'Ganti ke tema terang Lontar'}
            aria-pressed={theme === 'dark'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.svg
                key={theme}
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'rotate(-28deg) scale(0.9)' }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'rotate(0deg) scale(1)' }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, transform: 'rotate(28deg) scale(0.9)' }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
              >
                {theme === 'light' ? (
                  <path
                    d="M15.8 12.6A6.5 6.5 0 0 1 7.4 4.2a6.6 6.6 0 1 0 8.4 8.4z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                ) : (
                  <>
                    <circle cx="10" cy="10" r="3.6" stroke="currentColor" strokeWidth="1.7" />
                    <path
                      d="M10 2.5v2M10 15.5v2M2.5 10h2M15.5 10h2M4.7 4.7l1.4 1.4M13.9 13.9l1.4 1.4M15.3 4.7l-1.4 1.4M6.1 13.9l-1.4 1.4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </>
                )}
              </motion.svg>
            </AnimatePresence>
            <span className="l-theme-label">{theme === 'light' ? 'Jelaga' : 'Siang'}</span>
          </button>

          <Magnetic strength={4} className="l-header-cta">
            <a href={WEB_APP_URL} className="l-btn l-btn-primary l-btn-sm">
              Buka Web Console
            </a>
          </Magnetic>

          <button
            type="button"
            className="l-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            className="l-mobile-drawer"
            aria-label="Navigasi seluler"
            initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-8px)' }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-8px)' }}
            transition={{ duration: 0.22, ease: EASE_DRAWER }}
          >
            {NAV_ITEMS.map((item, idx) => (
              <motion.a
                key={item.href}
                href={item.href}
                className="l-nav-link"
                onClick={(e) => handleNavClick(e, item.href)}
                initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateX(-8px)' }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateX(0px)' }}
                transition={{ duration: 0.2, delay: reduced ? 0 : idx * 0.04, ease: EASE_OUT }}
              >
                <span>{item.label}</span>
              </motion.a>
            ))}
            <a
              href={WEB_APP_URL}
              className="l-btn l-btn-primary"
              style={{ marginTop: 8 }}
              onClick={() => setMenuOpen(false)}
            >
              Buka Web Console
            </a>
          </motion.nav>
        )}
      </AnimatePresence>

      {!reduced && (
        <motion.div
          className="l-header-cord"
          aria-hidden="true"
          style={{ scaleX: cordScaleX }}
        />
      )}
    </header>
  );
}
