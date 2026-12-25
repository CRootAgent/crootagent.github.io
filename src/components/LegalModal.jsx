import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE_DRAWER, EASE_OUT, SPRING_TAB } from './Reveal';

const TABS = [
  { id: 'privacy', label: 'Kebijakan Privasi' },
  { id: 'terms', label: 'Ketentuan Layanan' },
  { id: 'details', label: 'Pengembang & Hapus Data' },
];

export default function LegalModal({ open, initialTab = 'privacy', onClose }) {
  const [tab, setTab] = useState(initialTab);
  const prefersReducedMotion = useReducedMotion();
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  // Modal keyboard focus trap & restore focus on close (R-32 / A11Y-PATTERNS)
  useEffect(() => {
    if (!open) return undefined;

    previousFocusRef.current = document.activeElement;
    const modal = modalRef.current;

    const focusTimer = window.setTimeout(() => {
      if (!modal) return;
      const focusable = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) focusable[0].focus();
    }, 10);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !modal) return;
      const focusable = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
        previousFocusRef.current.focus();
      }
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="l-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={modalRef}
            className="l-modal"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, transform: 'translateY(12px) scale(0.96)' }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, transform: 'translateY(0px) scale(1)' }
            }
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, transform: 'translateY(8px) scale(0.97)' }
            }
            transition={{ duration: 0.24, ease: EASE_DRAWER }}
          >
            <div className="l-modal-header">
              <h2 id="legal-modal-title">Transparansi, Privasi, dan Lisensi Lontar</h2>
              <button
                type="button"
                className="l-step-chip"
                aria-label="Tutup dialog transparansi"
                onClick={onClose}
              >
                Tutup
              </button>
            </div>

            <div className="l-modal-tabs" role="tablist" aria-label="Dokumen legal dan data">
              {TABS.map((t, idx) => {
                const isActive = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    id={`legal-tab-${t.id}`}
                    aria-selected={isActive}
                    aria-controls="legal-tabpanel"
                    tabIndex={isActive ? 0 : -1}
                    className={`l-tab-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => setTab(t.id)}
                    onKeyDown={(e) => {
                      let next = null;
                      if (e.key === 'ArrowRight') next = (idx + 1) % TABS.length;
                      else if (e.key === 'ArrowLeft') next = (idx - 1 + TABS.length) % TABS.length;
                      else if (e.key === 'Home') next = 0;
                      else if (e.key === 'End') next = TABS.length - 1;
                      if (next !== null) {
                        e.preventDefault();
                        setTab(TABS[next].id);
                        document.getElementById(`legal-tab-${TABS[next].id}`)?.focus();
                      }
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="legal-tab-pill"
                        className="l-tab-pill-bg"
                        aria-hidden="true"
                        transition={prefersReducedMotion ? { duration: 0.14 } : SPRING_TAB}
                      />
                    )}
                    <span className="l-tab-label">{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              id="legal-tabpanel"
              role="tabpanel"
              aria-labelledby={`legal-tab-${tab}`}
              className="l-modal-body"
            >
              {tab === 'privacy' && (
                <div>
                  <h3>Kebijakan Privasi (Nol Server Pusat dan Nol Cookie Pelacak)</h3>
                  <p>
                    Halaman ini berjalan statis di GitHub Pages. Lontar tidak mengumpulkan akun
                    pengguna, tidak memakai cookie analitik atau iklan, dan tidak menyimpan riwayat
                    obrolan di server milik pengembang.
                  </p>
                  <ul>
                    <li>
                      <strong>Halaman pendaratan:</strong> hanya memanggil GitHub REST API publik (
                      <code>api.github.com</code>) untuk daftar biner dan APK Android, serta
                      menggunakan fon lokal yang dibundel bersama situs.
                    </li>
                    <li>
                      <strong>Lontar Web dan Android:</strong> bekerja memakai kunci API milik Anda
                      sendiri. Kunci, riwayat sesi, dan setelan disimpan lokal di perangkat Anda (
                      <code>localStorage</code> / <code>IndexedDB</code> browser, atau{' '}
                      <code>EncryptedSharedPreferences</code> dan Room di Android).
                    </li>
                    <li>
                      <strong>Pengiriman langsung ke penyedia API:</strong> prompt, riwayat obrolan
                      aktif, dan isi lampiran dikirim langsung dari perangkat Anda ke penyedia API
                      yang Anda pilih. Kebijakan retensi pihak ketiga mengikuti ketentuan penyedia
                      tersebut.
                    </li>
                  </ul>
                </div>
              )}

              {tab === 'terms' && (
                <div>
                  <h3>Ketentuan Layanan dan Lisensi Open-Source</h3>
                  <ul>
                    <li>
                      <strong>Lisensi:</strong> Ekosistem Lontar dirilis di bawah lisensi GNU General
                      Public License v3.0 (GPL-3.0) tanpa biaya langganan.
                    </li>
                    <li>
                      <strong>Kuota API pihak ketiga:</strong> Penggunaan dan batas kuota penyedia
                      API eksternal menjadi tanggung jawab pemegang kunci API masing-masing.
                    </li>
                    <li>
                      <strong>Eksekusi lokal (CLI):</strong> Penyuntingan berkas dan perintah shell
                      memakai kendali konfirmasi HITL. Pengguna bertanggung jawab memeriksa
                      perubahan sebelum menyetujuinya pada repositori lokal.
                    </li>
                  </ul>
                </div>
              )}

              {tab === 'details' && (
                <div>
                  <h3>Identitas Pengembang dan Penghapusan Data Lokal</h3>
                  <p>
                    Proyek 2 D4 Teknik Informatika, Universitas Logistik dan Bisnis Internasional
                    (ULBI), Bandung, 2026. Pengembang: Ahmad Zakky Nurfauzan (NPM 714250028) dan
                    Izat Ibrahimovic Irawan (NPM 714250024). Pelaporan isu resmi melalui{' '}
                    <a
                      href="https://github.com/CRootAgent/crootagent/issues"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                    >
                      github.com/CRootAgent/crootagent/issues
                    </a>
                    .
                  </p>
                  <h3 style={{ marginTop: 18 }}>Cara Menghapus Seluruh Data</h3>
                  <ul>
                    <li>
                      <strong>Halaman pendaratan:</strong> hanya menyimpan pilihan tema terang/gelap
                      di <code>localStorage</code> (<code>lontar_theme_v2</code>).
                    </li>
                    <li>
                      <strong>Lontar Web:</strong> buka Pengaturan, pilih tab Privasi dan Data, lalu
                      klik tombol Hapus Semua Data Browser.
                    </li>
                    <li>
                      <strong>Lontar Android:</strong> buka Pengaturan dan pilih Hapus Semua Data
                      Lokal, atau bersihkan penyimpanan aplikasi dari setelan Android.
                    </li>
                    <li>
                      <strong>Lontar CLI:</strong> hapus folder <code>~/.config/lontar</code> serta
                      berkas biner di <code>~/.local/bin/lontar</code>.
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
