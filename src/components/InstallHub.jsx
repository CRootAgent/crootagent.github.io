import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  FALLBACK_ANDROID_ASSETS,
  FALLBACK_CLI_ASSETS,
  INSTALL_TABS,
  LONTAR_FAQS,
  MOBILE_RELEASES_PAGE,
  RELEASES_PAGE,
} from '../data/lontar';
import { describeBinaryTarget, formatBytes } from '../lib/platform';
import Reveal, { EASE_OUT, SPRING_TAB } from './Reveal';

export default function InstallHub({
  releaseState,
  mobileReleaseState,
  onRetryFetch,
  onCopyCommand,
}) {
  const [activeTabId, setActiveTabId] = useState('unix');
  const [copiedId, setCopiedId] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const reduced = useReducedMotion();

  const activeTab = INSTALL_TABS.find((t) => t.id === activeTabId) || INSTALL_TABS[0];
  const snippetLines = activeTab.snippet.split('\n');

  const handleInstallTabKey = (e, idx) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (idx + 1) % INSTALL_TABS.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + INSTALL_TABS.length) % INSTALL_TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = INSTALL_TABS.length - 1;
    if (next !== null) {
      e.preventDefault();
      setActiveTabId(INSTALL_TABS[next].id);
      document.getElementById(`install-tab-${INSTALL_TABS[next].id}`)?.focus();
    }
  };

  const handleCopyTab = async () => {
    const ok = await onCopyCommand(
      activeTab.copyText,
      `Perintah ${activeTab.label} disalin ke papan klip.`
    );
    if (ok) {
      setCopiedId(activeTab.id);
      window.setTimeout(() => setCopiedId(''), 2200);
    }
  };

  const liveCliAssets = (releaseState.assets || [])
    .filter((a) => !a.name.endsWith('.sha256') && !a.name.endsWith('.sig'))
    .map((a) => ({
      osLabel: describeBinaryTarget(a.name),
      name: a.name,
      size: a.size,
      url: a.browser_download_url,
    }));

  const liveApkAssets = (mobileReleaseState.assets || [])
    .filter((a) => a.name.endsWith('.apk') && !a.name.includes('unsigned'))
    .map((a) => ({
      osLabel: describeBinaryTarget(a.name),
      name: a.name,
      size: a.size,
      url: a.browser_download_url,
    }));

  const cliList = liveCliAssets.length > 0 ? liveCliAssets : FALLBACK_CLI_ASSETS;
  const apkList = liveApkAssets.length > 0 ? liveApkAssets : FALLBACK_ANDROID_ASSETS;
  const isLoading = releaseState.status === 'loading' || mobileReleaseState.status === 'loading';
  const hasError = releaseState.status === 'error' || mobileReleaseState.status === 'error';

  return (
    <section id="pasang" className="l-section l-section-bordered">
      <div className="l-wrap">
        <Reveal className="l-section-head">
          <p className="l-section-kicker">Mulai dalam hitungan detik</p>
          <h2 className="l-h2">Pasang biner CLI atau unduh paket rilis resmi.</h2>
          <p className="l-section-lead">
            Metadata rilis di sebelah kanan diambil langsung dari GitHub API melalui modul CrootJS.
            Jika batas laju API sedang penuh, tautan langsung ke halaman rilis tetap tersedia.
          </p>
        </Reveal>

        <div className="l-hub-grid">
          <Reveal className="l-panel-slab">
            <div className="l-slab-bar">
              <div className="l-tab-row" role="tablist" aria-label="Pilih metode instalasi Lontar">
                {INSTALL_TABS.map((tab, idx) => {
                  const isActive = activeTab.id === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`install-tab-${tab.id}`}
                      aria-selected={isActive}
                      aria-controls={`install-panel-${tab.id}`}
                      tabIndex={isActive ? 0 : -1}
                      className={`l-tab-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveTabId(tab.id)}
                      onKeyDown={(e) => handleInstallTabKey(e, idx)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="install-tab-pill"
                          className="l-tab-pill-bg"
                          aria-hidden="true"
                          transition={reduced ? { duration: 0.14 } : SPRING_TAB}
                        />
                      )}
                      <span className="l-tab-label">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
              <button type="button" className="l-copy-btn" onClick={handleCopyTab}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copiedId === activeTab.id ? 'copied' : 'copy'}
                    style={{ display: 'inline-block' }}
                    initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-6px)' }}
                    transition={{ duration: 0.16, ease: EASE_OUT }}
                  >
                    {copiedId === activeTab.id ? 'Tersalin' : 'Salin'}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab.id}
                id={`install-panel-${activeTab.id}`}
                role="tabpanel"
                aria-labelledby={`install-tab-${activeTab.id}`}
                initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-4px)' }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
              >
                <div
                  style={{
                    padding: '12px 20px',
                    borderBottom: '1px solid var(--border-subtle)',
                    fontSize: '0.86rem',
                    color: 'var(--muted)',
                  }}
                >
                  {activeTab.note}
                </div>
                <pre className="l-pre">
                  {snippetLines.map((line, idx) => (
                    <motion.span
                      key={`${activeTab.id}-${idx}`}
                      className="l-pre-line"
                      initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateX(-6px)' }}
                      animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateX(0px)' }}
                      transition={{
                        duration: reduced ? 0.12 : 0.22,
                        delay: reduced ? 0 : idx * 0.024,
                        ease: EASE_OUT,
                      }}
                    >
                      {line || ' '}
                    </motion.span>
                  ))}
                </pre>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          <Reveal delay={0.07} className="l-panel-slab">
            <div className="l-slab-bar">
              <div>
                <strong style={{ fontSize: '0.94rem' }}>
                  Berkas Rilis {releaseState.tagName}
                </strong>
                <span style={{ marginLeft: 10, fontSize: '0.82rem', color: 'var(--muted)' }}>
                  {releaseState.dateLabel}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <a
                  href={RELEASES_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="l-text-btn"
                  style={{ fontSize: '0.84rem' }}
                >
                  Rilis CLI
                </a>
                <a
                  href={MOBILE_RELEASES_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="l-text-btn"
                  style={{ fontSize: '0.84rem' }}
                >
                  Rilis Android
                </a>
              </div>
            </div>

            {isLoading && (
              <div className="l-status-box" role="status" aria-live="polite">
                <span>Memuat daftar biner terbaru dari GitHub Releases API melalui CrootJS...</span>
              </div>
            )}

            {!isLoading && hasError && (
              <div className="l-status-box" role="alert">
                <span>
                  {releaseState.message || 'GitHub API tidak merespons.'} Menampilkan daftar cadangan
                  yang mengarah ke halaman rilis resmi.
                </span>
                <button type="button" className="l-step-chip" onClick={onRetryFetch}>
                  Muat ulang
                </button>
              </div>
            )}

            <ul className="l-release-list tabular">
              {[...cliList, ...apkList].map((asset, idx) => (
                <motion.li
                  key={asset.name}
                  className="l-release-row"
                  initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(8px)' }}
                  whileInView={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduced ? 0.14 : 0.34,
                    delay: reduced ? 0 : idx * 0.045,
                    ease: EASE_OUT,
                  }}
                >
                  <div>
                    <div className="l-release-target">{asset.osLabel}</div>
                    <div className="l-release-file">
                      {asset.name} ({formatBytes(asset.size)})
                    </div>
                  </div>
                  <a
                    href={asset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="l-btn l-btn-outline l-btn-sm"
                  >
                    Unduh
                  </a>
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="l-faq-wrap">
          <Reveal>
            <p className="l-section-kicker">Pertanyaan umum</p>
            <h2 className="l-h2">Hal yang sering ditanyakan sebelum memasang.</h2>
          </Reveal>

          <div className="l-faq-list">
            {LONTAR_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className={`l-faq-item ${isOpen ? 'is-open' : ''}`}>
                  {isOpen && (
                    <motion.span
                      layoutId="faq-active-bar"
                      className="l-faq-bar"
                      aria-hidden="true"
                      transition={reduced ? { duration: 0.14 } : SPRING_TAB}
                    />
                  )}
                  <button
                    type="button"
                    className="l-faq-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="l-faq-icon" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: reduced ? 0.14 : 0.24, ease: EASE_OUT }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="l-faq-answer">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
