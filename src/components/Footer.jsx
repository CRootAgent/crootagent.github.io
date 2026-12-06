import { RELEASES_PAGE, REPO_PAGE } from '../data/lontar';

export default function Footer({ onOpenLegal }) {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-title">Lontar CLI · Ekosistem Terbuka GPL-3.0</p>
          <p className="footer-meta">
            Produk Proyek 2 D4 Teknik Informatika, ULBI Bandung 2026. Pengembang: Ahmad Zakky Nurfauzan (NPM 714250028) &amp; Izat Ibrahimovic Irawan (NPM 714250024). Tanpa cookie pelacak &amp; tanpa server akun.
          </p>
        </div>
        <nav className="footer-links" aria-label="Tautan proyek dan legal">
          <button
            type="button"
            className="footer-link footer-link-btn"
            onClick={() => onOpenLegal('privacy')}
          >
            Kebijakan Privasi
          </button>
          <button
            type="button"
            className="footer-link footer-link-btn"
            onClick={() => onOpenLegal('terms')}
          >
            Ketentuan Layanan
          </button>
          <button
            type="button"
            className="footer-link footer-link-btn"
            onClick={() => onOpenLegal('details')}
          >
            Pengembang &amp; Hapus Data
          </button>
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
            href="https://crootagent.github.io/presentasi/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Presentasi 3D
          </a>
        </nav>
      </div>
    </footer>
  );
}
