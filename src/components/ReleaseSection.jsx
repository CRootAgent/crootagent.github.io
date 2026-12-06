import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FALLBACK_ASSETS, INSTALL_METHODS, RELEASES_PAGE } from '../data/lontar';
import { describeBinaryTarget, formatBytes } from '../lib/platform';

export default function ReleaseSection({ releaseState, onRetryFetch, onCopyCommand }) {
  const [selectedInstallId, setSelectedInstallId] = useState(INSTALL_METHODS[0].id);
  const [copiedId, setCopiedId] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const activeMethod =
    INSTALL_METHODS.find((m) => m.id === selectedInstallId) || INSTALL_METHODS[0];

  const handleCopyMethod = async () => {
    const ok = await onCopyCommand(
      activeMethod.command,
      `Perintah ${activeMethod.label} tersalin`
    );
    if (ok) {
      setCopiedId(activeMethod.id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  // Group binary assets with their matching .sha256 sidecars
  const rawAssets = releaseState.assets || [];
  const binaryAssets = rawAssets.filter((a) => !a.name.endsWith('.sha256'));
  const shaAssets = new Map(
    rawAssets
      .filter((a) => a.name.endsWith('.sha256'))
      .map((a) => [a.name.replace(/\.sha256$/, ''), a.browser_download_url])
  );

  const rows =
    binaryAssets.length > 0
      ? binaryAssets.map((a) => ({
          osLabel: describeBinaryTarget(a.name),
          name: a.name,
          size: a.size,
          downloadUrl: a.browser_download_url,
          shaUrl: shaAssets.get(a.name) || null,
        }))
      : FALLBACK_ASSETS;

  return (
    <section id="unduh" className="band band-tinted">
      <div className="container install-layout">
        <div className="band-head">
          <div>
            <h2>Instalasi dan Rilis Binary Multi-OS</h2>
            <p className="band-lead">
              Pasang lewat skrip terminal otomatis atau unduh langsung binary rilis yang diambil melalui CrootJS.
            </p>
          </div>
          <a
            href={RELEASES_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Semua rilis di GitHub
          </a>
        </div>

        {/* Motion Shared Layout Tab Switcher */}
        <div>
          <div className="install-tabs-row" role="tablist" aria-label="Metode pemasangan Lontar">
            {INSTALL_METHODS.map((method) => {
              const selected = method.id === selectedInstallId;
              return (
                <button
                  key={method.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className="install-tab-btn"
                  onClick={() => setSelectedInstallId(method.id)}
                >
                  {selected && (
                    <motion.span
                      layoutId="install-method-pill"
                      className="install-tab-bg"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  {method.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeMethod.id}
              className="install-detail-box"
              style={{ marginTop: '0.85rem' }}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="tui-mode-desc">{activeMethod.note}</p>
              <div className="cmd-row">
                <code className="cmd-code">
                  <span className="cmd-prompt" aria-hidden="true">$</span>
                  {activeMethod.command}
                </code>
                <motion.button
                  type="button"
                  className="btn btn-ghost"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={handleCopyMethod}
                >
                  {copiedId === activeMethod.id ? 'Tersalin' : 'Salin'}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Live GitHub Release Matrix via CrootJS */}
        <div id="rilis" className="release-panel">
          <div className="release-summary-bar">
            <div className="summary-cell">
              <span className="summary-label">Tag Rilis</span>
              <span className="summary-value accent tabular">
                {releaseState.status === 'loading' ? 'Memeriksa API...' : releaseState.tagName}
              </span>
            </div>
            <div className="summary-cell">
              <span className="summary-label">Tanggal Publikasi</span>
              <span className="summary-value tabular">{releaseState.dateLabel}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-label">Target Platform</span>
              <span className="summary-value">Linux, macOS arm64/x64, Windows</span>
            </div>
          </div>

          {releaseState.status === 'error' && (
            <div className="release-status-banner error" role="status">
              <span>
                {releaseState.message} Menampilkan daftar binary standar untuk v0.2.0.
              </span>
              <button type="button" className="btn btn-ghost" onClick={onRetryFetch}>
                Muat ulang API
              </button>
            </div>
          )}

          {releaseState.status === 'loading' && (
            <div className="release-status-banner" role="status" aria-live="polite">
              <span>Mengambil data rilis terbaru dari GitHub API lewat CrootJS...</span>
            </div>
          )}

          <div className="table-scroll">
            <table className="release-table">
              <thead>
                <tr>
                  <th scope="col">Target OS</th>
                  <th scope="col">Berkas Arsip</th>
                  <th scope="col">Ukuran</th>
                  <th scope="col">Verifikasi</th>
                  <th scope="col">Unduhan</th>
                </tr>
              </thead>
              <tbody>
                {releaseState.status === 'loading'
                  ? Array.from({ length: 4 }, (_, idx) => (
                      <tr key={`skeleton-${idx}`} className="skeleton-row" aria-hidden="true">
                        <td>
                          <span className="skeleton-bar skeleton-w-md" />
                        </td>
                        <td>
                          <span className="skeleton-bar skeleton-w-lg" />
                        </td>
                        <td>
                          <span className="skeleton-bar skeleton-w-sm" />
                        </td>
                        <td>
                          <span className="skeleton-bar skeleton-w-sm" />
                        </td>
                        <td>
                          <span className="skeleton-bar skeleton-w-sm" />
                        </td>
                      </tr>
                    ))
                  : rows.map((row) => (
                      <tr key={row.name}>
                        <td>
                          <strong>{row.osLabel}</strong>
                        </td>
                        <td>
                          <code className="asset-name">{row.name}</code>
                        </td>
                        <td className="tabular">{formatBytes(row.size)}</td>
                        <td>
                          {row.shaUrl ? (
                            <a
                              href={row.shaUrl}
                              className="footer-link checksum-badge"
                              download
                            >
                              SHA256
                            </a>
                          ) : (
                            <span className="checksum-badge">Di halaman rilis</span>
                          )}
                        </td>
                        <td>
                          <a
                            href={row.downloadUrl}
                            className="btn btn-ghost"
                            download={Boolean(row.shaUrl)}
                          >
                            Unduh
                          </a>
                        </td>
                      </tr>
                    ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
