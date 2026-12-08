import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  FALLBACK_ASSETS,
  FALLBACK_MOBILE_ASSETS,
  INSTALL_METHODS,
  MOBILE_RELEASES_PAGE,
  MOBILE_REPO_PAGE,
  RELEASES_PAGE,
} from '../data/lontar';
import { describeBinaryTarget, formatBytes } from '../lib/platform';

function buildAssetRows(rawAssets, fallbackRows) {
  const binaries = rawAssets.filter((a) => !a.name.endsWith('.sha256'));
  const shaAssets = new Map(
    rawAssets
      .filter((a) => a.name.endsWith('.sha256'))
      .map((a) => [a.name.replace(/\.sha256$/, ''), a.browser_download_url])
  );
  if (binaries.length === 0) return fallbackRows;
  return binaries.map((a) => ({
    osLabel: describeBinaryTarget(a.name),
    name: a.name,
    size: a.size,
    downloadUrl: a.browser_download_url,
    shaUrl: shaAssets.get(a.name) || null,
  }));
}

export default function ReleaseSection({
  releaseState,
  mobileReleaseState,
  onRetryFetch,
  onCopyCommand,
}) {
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

  const rows = buildAssetRows(releaseState.assets || [], FALLBACK_ASSETS);
  const mobileRows = buildAssetRows(
    mobileReleaseState?.assets || [],
    FALLBACK_MOBILE_ASSETS
  );

  return (
    <section id="unduh" className="band band-tinted">
      <div className="container install-layout">
        <motion.div
          className="band-head"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <h2>Instalasi, Binary Multi-OS &amp; Rilisan Mobile</h2>
            <p className="band-lead">
              Pasang CLI lewat skrip terminal atau unduh binary desktop serta APK Android langsung dari rilis GitHub lewat CrootJS.
            </p>
          </div>
          <a
            href={RELEASES_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Semua rilis CLI di GitHub
          </a>
        </motion.div>

        {/* Motion Shared Layout Tab Switcher */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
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
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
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
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="tui-mode-desc">{activeMethod.note}</p>
              <div className="cmd-row">
                <code className="cmd-code">
                  <span className="cmd-prompt" aria-hidden="true">$</span>
                  {activeMethod.command}
                </code>
                <motion.button
                  type="button"
                  className="btn btn-ghost cmd-copy-btn"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={handleCopyMethod}
                >
                  {copiedId === activeMethod.id ? 'Tersalin' : 'Salin'}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Live GitHub Release Matrix via CrootJS */}
        <motion.div
          id="rilis"
          className="release-panel"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="release-summary-bar">
            <div className="summary-cell">
              <span className="summary-label">Tag Rilis CLI &amp; Mobile</span>
              <span className="summary-value accent tabular">
                {releaseState.status === 'loading'
                  ? 'Memeriksa API...'
                  : `${releaseState.tagName} · Mobile ${mobileReleaseState?.tagName || 'v4.1'}`}
              </span>
            </div>
            <div className="summary-cell">
              <span className="summary-label">Tanggal Publikasi</span>
              <span className="summary-value tabular">{releaseState.dateLabel}</span>
            </div>
            <div className="summary-cell">
              <span className="summary-label">Target Platform</span>
              <span className="summary-value">Linux, macOS, Windows &amp; Android</span>
            </div>
          </div>

          {releaseState.status === 'error' && (
            <div className="release-status-banner error" role="status">
              <span>
                {releaseState.message} Menampilkan daftar binary standar untuk v4.1.
              </span>
              <button type="button" className="btn btn-ghost" onClick={onRetryFetch}>
                Muat ulang API
              </button>
            </div>
          )}

          {releaseState.status === 'loading' && (
            <div className="release-status-banner" role="status" aria-live="polite">
              <span>Mengambil data rilis CLI &amp; Android terbaru dari GitHub API...</span>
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

          <div className="release-mobile-band">
            <div className="release-mobile-head">
              <div>
                <h3 className="release-mobile-title">
                  Rilisan Mobile (Android APK){' '}
                  <span className="demo-badge tabular">
                    {mobileReleaseState?.tagName || 'v4.1'}
                  </span>
                </h3>
                <p className="release-mobile-sub">
                  Klien native Android (minSdk 26 / Android 8.0+) dari repositori{' '}
                  <code>CRootAgent/crootagent-mobile</code>.
                </p>
              </div>
              <div className="release-mobile-links">
                <a
                  href={MOBILE_RELEASES_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  Rilis APK GitHub
                </a>
                <a
                  href={MOBILE_REPO_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  Repo Android
                </a>
              </div>
            </div>

            <div className="table-scroll">
              <table className="release-table">
                <thead>
                  <tr>
                    <th scope="col">Target Mobile</th>
                    <th scope="col">Berkas APK</th>
                    <th scope="col">Ukuran</th>
                    <th scope="col">Verifikasi</th>
                    <th scope="col">Unduhan</th>
                  </tr>
                </thead>
                <tbody>
                  {mobileReleaseState?.status === 'loading'
                    ? [0].map((idx) => (
                        <tr key={`mob-skeleton-${idx}`} className="skeleton-row" aria-hidden="true">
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
                    : mobileRows.map((row) => (
                        <tr key={`mob-${row.name}`}>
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
                              className="btn btn-primary release-apk-btn"
                              download={Boolean(row.shaUrl)}
                            >
                              Unduh APK
                            </a>
                          </td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
