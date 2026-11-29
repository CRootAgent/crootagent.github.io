import { RELEASES_PAGE, REPO_PAGE } from '../data/lontar';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-title">Lontar CLI</p>
          <p className="footer-meta">
            Produk Proyek 2 D4 Teknik Informatika, ULBI Bandung 2026. Pengembang: Ahmad Zakky Nurfauzan (NIM 714250028).
          </p>
        </div>
        <nav className="footer-links" aria-label="Tautan proyek">
          <a
            href={REPO_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            GitHub CRootAgent
          </a>
          <a
            href={RELEASES_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Rilis Resmi
          </a>
          <a
            href="https://www.rust-lang.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Rust
          </a>
          <a
            href="https://croot.js.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            CrootJS
          </a>
        </nav>
      </div>
    </footer>
  );
}
