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
          <svg
            viewBox="0 0 32 32"
            width="26"
            height="26"
            aria-hidden="true"
          >
            <path d="M6.5 5.5h18.5l2 2.8-2 2.8H6.5L4.5 8.3Z" fill="#F2917B" fillOpacity="0.45" />
            <path d="M4.5 13h20.5l2.5 3.7-2.5 3.7H4.5l-2-3.7Z" fill="#F2917B" />
            <circle cx="7.8" cy="16.7" r="1.3" fill="#111215" />
            <path
              d="M12.8 14.5l4.4 2.2-4.4 2.2"
              fill="none"
              stroke="#111215"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M7 22.5h17.5l2 2.3-2 2.3H7l-2-2.3Z" fill="#E5C79C" />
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
