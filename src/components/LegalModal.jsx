import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const TABS = [
  { id: 'privacy', label: 'Kebijakan Privasi' },
  { id: 'terms', label: 'Ketentuan Layanan' },
  { id: 'details', label: 'Pengembang & Hapus Data' },
];

export default function LegalModal({ open, initialTab = 'privacy', onClose }) {
  const [tab, setTab] = useState(initialTab);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (open) setTab(initialTab);
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="legal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="legal-modal"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="legal-header">
              <h2 id="legal-modal-title">Transparansi, Privasi &amp; Lisensi Lontar</h2>
              <button
                type="button"
                className="btn btn-ghost"
                aria-label="Tutup dialog transparansi"
                onClick={onClose}
              >
                Tutup
              </button>
            </div>

            <div className="legal-tabs" role="tablist" aria-label="Dokumen legal dan data">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  className={`legal-tab ${tab === t.id ? 'active' : ''}`}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="legal-body">
              {tab === 'privacy' && (
                <div className="legal-prose">
                  <h3>Kebijakan Privasi (Nol Server Pusat &amp; Nol Cookie Pelacak)</h3>
                  <p>
                    Halaman pendaratan ini bersifat statis di GitHub Pages. Lontar tidak mengumpulkan akun pengguna, tidak memakai cookie analitik/iklan, dan tidak menyimpan data percakapan di server milik pengembang.
                  </p>
                  <ul>
                    <li>
                      <strong>Landing Page:</strong> hanya memanggil GitHub REST API publik (<code>api.github.com</code>) untuk daftar rilis binary dan APK Android serta memakai font lokal yang dibundel di dalam aset situs.
                    </li>
                    <li>
                      <strong>Lontar Web &amp; Android:</strong> berjalan dengan konsep BYOK (Bring Your Own Key). API key, riwayat sesi, dan preferensi disimpan murni secara lokal di perangkat Anda (<code>localStorage</code> browser atau <code>EncryptedSharedPreferences</code> Android).
                    </li>
                    <li>
                      <strong>Transmisi Langsung ke Provider AI:</strong> prompt, riwayat obrolan aktif, serta isi lampiran dikirim langsung dari perangkat Anda ke penyedia API yang Anda pilih (Groq, Gemini, OpenRouter, Anthropic, OpenAI, dll.). Kebijakan retensi pihak ketiga mengikuti ketentuan penyedia API tersebut.
                    </li>
                  </ul>
                </div>
              )}

              {tab === 'terms' && (
                <div className="legal-prose">
                  <h3>Ketentuan Layanan &amp; Lisensi Open-Source</h3>
                  <ul>
                    <li>
                      <strong>Lisensi Perangkat Lunak:</strong> Ekosistem Lontar dirilis di bawah lisensi <strong>GNU General Public License v3.0 (GPL-3.0)</strong> secara gratis, tanpa biaya berlangganan maupun biaya tersembunyi.
                    </li>
                    <li>
                      <strong>Penggunaan Kunci API Pihak Ketiga:</strong> Biaya kuota API penyedia eksternal menjadi tanggung jawab pemegang kunci API masing-masing. Pastikan usia dan kelayakan akun Anda memenuhi syarat ketentuan penyedia API AI yang Anda gunakan.
                    </li>
                    <li>
                      <strong>Eksekusi Lokal (CLI):</strong> Di terminal Lontar CLI, konfirmasi penyuntingan file dan perintah shell menggunakan kendali HITL. Pengguna bertanggung jawab memeriksa perubahan yang disetujui pada repositori lokalnya.
                    </li>
                  </ul>
                </div>
              )}

              {tab === 'details' && (
                <div className="legal-prose">
                  <h3>Identitas Pengembang &amp; Penghapusan Data Lokal</h3>
                  <p>
                    <strong>Proyek:</strong> Ekosistem Lontar (CRootAgent) v1.3, Proyek 2 D4 Teknik Informatika, Universitas Logistik dan Bisnis Internasional (ULBI), Bandung, 2026.
                  </p>
                  <p>
                    <strong>Pengembang &amp; Kontak:</strong> Ahmad Zakky Nurfauzan (NPM 714250028) &amp; Izat Ibrahimovic Irawan (NPM 714250024) · Repositori &amp; pelaporan isu resmi melalui{' '}
                    <a
                      href="https://github.com/CRootAgent/crootagent/issues"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github.com/CRootAgent/crootagent/issues
                    </a>.
                  </p>
                  <h3>Cara Menghapus Seluruh Data</h3>
                  <ul>
                    <li>
                      <strong>Landing Page:</strong> tidak menyimpan data pribadi di browser.
                    </li>
                    <li>
                      <strong>Lontar Web:</strong> buka Pengaturan &rarr; tab Privasi &amp; Data &rarr; tombol <em>Hapus Semua Data Browser (Kunci + Sesi)</em>.
                    </li>
                    <li>
                      <strong>Lontar Android:</strong> buka Pengaturan &rarr; tombol <em>Hapus Semua Data Lokal</em> atau hapus penyimpanan aplikasi di setelan sistem Android.
                    </li>
                    <li>
                      <strong>Lontar CLI:</strong> hapus direktori konfigurasi lokal <code>~/.config/lontar</code> (atau folder sesi proyek) beserta berkas biner di <code>~/.local/bin/lontar</code>.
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
