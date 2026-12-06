import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { REPO_PAGE } from '../data/lontar';

const NAV_ITEMS = [
  { href: '#unduh', label: 'Instalasi' },
  { href: '#arsitektur', label: 'Arsitektur' },
  { href: '#alur', label: 'Alur' },
  { href: '#versi', label: 'Versi' },
  { href: '#perintah', label: 'Perintah' },
  { href: '#rilis', label: 'Rilis' },
];

export default function Navbar({ version }) {
  const [menuOpen, setMenuOpen] = useState(false);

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
          <span className="brand-mark" aria-hidden="true">L&gt;</span>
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
            href={REPO_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            GitHub
          </a>
        </nav>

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

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="mobile-drawer-nav" aria-label="Navigasi seluler">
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
