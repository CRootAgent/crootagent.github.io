import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  EXP1_RSS,
  EXP1_STARTUP,
  EXP3_FAILOVER,
  EXP3_OVERFLOW_32K,
  EXP4_CRYPTO_SCALING,
  QR_V40_MAX_BYTES,
} from '../data/lontar';
import Reveal, { EASE_OUT, SPRING_TAB } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

const BENCH_TABS = [
  { id: 'runtime', label: 'Startup & Memori' },
  { id: 'failover', label: 'Failover 429 & 32k' },
  { id: 'crypto', label: 'Skala QR lontar1z.' },
];

const ROUTER_NODES = [
  { name: 'Groq (Utama)', role: 'Llama 3.3 70B' },
  { name: 'Gemini (Cadangan 1)', role: 'Flash 1M context' },
  { name: 'OpenRouter (Cadangan 2)', role: 'Model gratis' },
  { name: 'Ollama (Lokal)', role: '100% luring' },
];

function getNodeStatus(faultRate, idx) {
  if (faultRate === 0) return idx === 0 ? { text: 'Menjawab', ok: true } : { text: 'Siaga', ok: false };
  if (faultRate === 25) {
    if (idx === 0) return { text: 'HTTP 429', ok: false, fault: true };
    if (idx === 1) return { text: 'Mengambil alih', ok: true };
    return { text: 'Siaga', ok: false };
  }
  if (faultRate === 50) {
    if (idx <= 1) return { text: 'HTTP 429', ok: false, fault: true };
    if (idx === 2) return { text: 'Menjawab', ok: true };
    return { text: 'Siaga', ok: false };
  }
  if (idx <= 2) return { text: 'HTTP 429 / 404', ok: false, fault: true };
  return { text: 'Jalur terakhir', ok: true };
}

function getWinningNodeIndex(faultRate) {
  if (faultRate === 0) return 0;
  if (faultRate === 25) return 1;
  if (faultRate === 50) return 2;
  return 3;
}

export default function BenchmarkStage() {
  const [activeTab, setActiveTab] = useState('runtime');
  const [raceRunId, setRaceRunId] = useState(0);
  const [raceVisible, setRaceVisible] = useState(false);
  const [faultIdx, setFaultIdx] = useState(2); // Default 50% fault rate
  const [cryptoIdx, setCryptoIdx] = useState(6); // Default 16 providers
  const reduced = useReducedMotion();

  const sectionRef = useRef(null);
  const panelWrapRef = useRef(null);
  const counterRefs = useRef([]);

  // Scroll-scrubbed gentle elevation entrance on the teakwood empirical panel
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (panelWrapRef.current && !prefersReduced) {
        gsap.fromTo(
          panelWrapRef.current,
          { y: 26, scale: 0.985 },
          {
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              end: 'top 30%',
              scrub: 0.6,
            },
          }
        );
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 72%',
        once: true,
        onEnter: () => setRaceVisible(true),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Synchronized live millisecond readout rolling up with each bar (0 React re-renders)
  useEffect(() => {
    if (activeTab !== 'runtime' || !raceVisible || reduced) return undefined;

    let rafId = 0;
    const start = performance.now();

    const tick = (now) => {
      const elapsedSec = (now - start) / 1000;
      let anyRunning = false;

      EXP1_STARTUP.forEach((item, idx) => {
        const el = counterRefs.current[idx];
        if (!el) return;
        const durationSec = Math.max(0.14, (item.meanMs / 100) * 1.45);
        const p = Math.min(1, elapsedSec / durationSec);
        if (p < 1) anyRunning = true;
        const cur = item.meanMs * p;
        el.textContent = `${cur.toFixed(2).replace('.', ',')} ms (sd ${item.stdMs.toFixed(2).replace('.', ',')})`;
      });

      if (anyRunning) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeTab, raceRunId, raceVisible, reduced]);

  const handleBenchTabKey = (e, idx) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (idx + 1) % BENCH_TABS.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + BENCH_TABS.length) % BENCH_TABS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = BENCH_TABS.length - 1;
    if (next !== null) {
      e.preventDefault();
      setActiveTab(BENCH_TABS[next].id);
      document.getElementById(`bench-tab-${BENCH_TABS[next].id}`)?.focus();
    }
  };

  const activeFailover = EXP3_FAILOVER[faultIdx];
  const activeCrypto = EXP4_CRYPTO_SCALING[cryptoIdx];
  const winnerIdx = getWinningNodeIndex(activeFailover.faultRate);
  const maxStartup = 79.09;
  const maxRss = 43.51;
  const maxPayload = 4740;
  const qrLimitPct = (QR_V40_MAX_BYTES / maxPayload) * 100;

  const panelMotion = reduced
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.16 },
      }
    : {
        initial: { opacity: 0, transform: 'translateY(10px)' },
        animate: { opacity: 1, transform: 'translateY(0px)' },
        exit: { opacity: 0, transform: 'translateY(-6px)' },
        transition: { duration: 0.22, ease: EASE_OUT },
      };

  return (
    <section id="uji" className="l-teak-band" ref={sectionRef}>
      <div className="l-wrap">
        <Reveal className="l-section-head">
          <p className="l-section-kicker">Pengukuran nyata, bukan perkiraan</p>
          <h2 className="l-h2">Angka yang bisa diuji ulang di terminal Anda.</h2>
          <p className="l-section-lead">
            Seluruh grafik di bawah berasal langsung dari empat eksperimen otomatis Lontar v5.0 pada
            perangkat Apple Silicon ARM64. Pilih percobaan atau ubah parameternya untuk melihat
            perilaku sistem secara langsung.
          </p>
        </Reveal>

        <div className="l-bench-tabs" role="tablist" aria-label="Pilih percobaan benchmark Lontar">
          {BENCH_TABS.map((tab, idx) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`bench-tab-${tab.id}`}
                aria-selected={active}
                aria-controls={`bench-panel-${tab.id}`}
                tabIndex={active ? 0 : -1}
                className={`l-bench-tab ${active ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleBenchTabKey(e, idx)}
              >
                {active && (
                  <motion.span
                    layoutId="bench-tab-pill"
                    className="l-bench-tab-bg"
                    aria-hidden="true"
                    transition={reduced ? { duration: 0.14 } : SPRING_TAB}
                  />
                )}
                <span className="l-bench-tab-label">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div ref={panelWrapRef}>
          <AnimatePresence mode="wait">
            {activeTab === 'runtime' && (
              <motion.div
                key="runtime"
                id="bench-panel-runtime"
                role="tabpanel"
                aria-labelledby="bench-tab-runtime"
                className="l-bench-panel"
                {...panelMotion}
              >
                <div className="l-bench-grid">
                  <div>
                    <div className="l-bench-runtime-head">
                      <div>
                        <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
                          Waktu nyala dingin (n = 30 kali per runtime)
                        </h3>
                        <p style={{ margin: '4px 0 0', fontSize: '0.88rem', color: 'var(--teak-ink-2)' }}>
                          Bilah dan angka bergerak pada kecepatan 10x lebih lambat dari milidetik aslinya.
                        </p>
                      </div>
                      <button
                        type="button"
                        className="l-teak-btn"
                        style={{ flexShrink: 0 }}
                        onClick={() => {
                          setRaceVisible(true);
                          setRaceRunId((n) => n + 1);
                        }}
                      >
                        Putar ulang
                      </button>
                    </div>

                    <div className="l-bench-bar-list tabular">
                      {EXP1_STARTUP.map((item, idx) => {
                        const ratio = item.meanMs / maxStartup;
                        const durationSec = reduced ? 0.16 : Math.max(0.14, (item.meanMs / 100) * 1.45);
                        return (
                          <div key={`${item.id}-${raceRunId}`}>
                            <div className="l-bar-meta">
                              <span className="l-bar-name">{item.name}</span>
                              <span
                                ref={(el) => {
                                  counterRefs.current[idx] = el;
                                }}
                                className={`l-bar-val ${item.highlight ? 'is-accent' : ''}`}
                              >
                                {item.meanMs.toFixed(2).replace('.', ',')} ms (sd {item.stdMs.toFixed(2).replace('.', ',')})
                              </span>
                            </div>
                            <div className="l-bar-track">
                              <motion.div
                                className={`l-bar-fill ${item.highlight ? 'is-accent' : ''}`}
                                initial={{ transform: 'scaleX(0)' }}
                                animate={
                                  raceVisible || reduced
                                    ? { transform: `scaleX(${ratio})` }
                                    : { transform: 'scaleX(0)' }
                                }
                                transition={{ duration: durationSec, ease: 'linear' }}
                                style={{ width: '100%' }}
                              />
                            </div>
                            <div className="l-bar-note">{item.ratioLabel}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="l-bench-aside">
                    <div className="l-big-figure tabular">9,17 MB</div>
                    <p style={{ margin: '10px 0 18px', fontSize: '0.94rem', color: 'var(--teak-ink-2)' }}>
                      Rata-rata memori siaga (idle RSS, n = 5) biner statis Rust, 78,9% lebih hemat
                      dibanding Node.js REPL kosong.
                    </p>

                    <div className="l-bench-bar-list tabular" style={{ gap: 14 }}>
                      {EXP1_RSS.map((item, idx) => (
                        <div key={`${item.id}-${raceRunId}`}>
                          <div className="l-bar-meta">
                            <span className="l-bar-name">{item.name}</span>
                            <span className={`l-bar-val ${item.highlight ? 'is-accent' : ''}`}>
                              {item.meanMb.toFixed(2).replace('.', ',')} MB
                            </span>
                          </div>
                          <div className="l-bar-track">
                            <motion.div
                              className={`l-bar-fill ${item.highlight ? 'is-positive' : ''}`}
                              initial={{ transform: 'scaleX(0)' }}
                              animate={
                                raceVisible || reduced
                                  ? { transform: `scaleX(${item.meanMb / maxRss})` }
                                  : { transform: 'scaleX(0)' }
                              }
                              transition={{
                                duration: reduced ? 0.15 : 0.52,
                                delay: reduced ? 0 : idx * 0.08,
                                ease: EASE_OUT,
                              }}
                              style={{ width: '100%' }}
                            />
                          </div>
                          <div className="l-bar-note">{item.note}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="l-bench-footnote">
                  Sumber data: <code>q1_exp12_results.json</code>, diukur pada macOS Apple Silicon ARM64
                  memakai biner rilis <code>lontar</code> 12,27 MB (LTO+strip) tanpa runtime tambahan.
                </div>
              </motion.div>
            )}

            {activeTab === 'failover' && (
              <motion.div
                key="failover"
                id="bench-panel-failover"
                role="tabpanel"
                aria-labelledby="bench-tab-failover"
                className="l-bench-panel"
                {...panelMotion}
              >
                <div className="l-bench-grid">
                  <div>
                    <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
                      Pilih tingkat gangguan HTTP 429 / 404 yang disuntikkan
                    </h3>
                    <p style={{ margin: '0 0 16px', fontSize: '0.9rem', color: 'var(--teak-ink-2)' }}>
                      Simulasi 40 permintaan per skenario (total 160 uji) membandingkan klien satu
                      provider terhadap Smart Router 4-jalur Lontar.
                    </p>

                    <div className="l-pill-group" role="group" aria-label="Pilih persentase gangguan API">
                      {EXP3_FAILOVER.map((row, idx) => {
                        const isActive = faultIdx === idx;
                        return (
                          <button
                            key={row.faultRate}
                            type="button"
                            className={`l-choice-btn tabular ${isActive ? 'is-active' : ''}`}
                            aria-pressed={isActive}
                            onClick={() => setFaultIdx(idx)}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="fault-choice-pill"
                                className="l-choice-pill-bg"
                                aria-hidden="true"
                                transition={reduced ? { duration: 0.14 } : SPRING_TAB}
                              />
                            )}
                            <span className="l-tab-label">Galat {row.faultRate}%</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="l-bench-bar-list tabular">
                      <div>
                        <div className="l-bar-meta">
                          <span className="l-bar-name">Lontar Smart Router (4 provider)</span>
                          <span className="l-bar-val is-accent">{activeFailover.routerTcr}% tuntas</span>
                        </div>
                        <div className="l-bar-track">
                          <motion.div
                            className="l-bar-fill is-positive"
                            animate={{ transform: `scaleX(${activeFailover.routerTcr / 100})` }}
                            transition={{ duration: reduced ? 0.14 : 0.4, ease: EASE_OUT }}
                            style={{ width: '100%' }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="l-bar-meta">
                          <span className="l-bar-name">Klien satu provider (tanpa failover)</span>
                          <span className="l-bar-val">{activeFailover.singleTcr}% tuntas</span>
                        </div>
                        <div className="l-bar-track">
                          <motion.div
                            className="l-bar-fill"
                            animate={{ transform: `scaleX(${activeFailover.singleTcr / 100})` }}
                            transition={{ duration: reduced ? 0.14 : 0.4, ease: EASE_OUT }}
                            style={{ width: '100%' }}
                          />
                        </div>
                      </div>
                    </div>

                    <p style={{ margin: '18px 0 0', fontSize: '0.92rem', color: 'var(--teak-ink)' }}>
                      {activeFailover.summary}
                    </p>

                    {/* Animated request routing track */}
                    <div className="l-router-track" aria-hidden="true">
                      <motion.div
                        key={`route-fill-${activeFailover.faultRate}`}
                        className="l-router-track-fill"
                        initial={{ transform: 'scaleX(0)' }}
                        animate={{ transform: `scaleX(${(winnerIdx + 0.5) / 4})` }}
                        transition={{ duration: reduced ? 0.14 : 0.48, ease: EASE_OUT }}
                      />
                    </div>

                    <div className="l-router-chain" aria-label="Ilustrasi jalur perpindahan provider">
                      {ROUTER_NODES.map((node, idx) => {
                        const st = getNodeStatus(activeFailover.faultRate, idx);
                        return (
                          <motion.div
                            key={`${node.name}-${activeFailover.faultRate}`}
                            initial={reduced ? { opacity: 0.6 } : { opacity: 0.4, transform: 'translateY(6px)' }}
                            animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                            transition={{
                              duration: 0.26,
                              delay: reduced ? 0 : idx * 0.06,
                              ease: EASE_OUT,
                            }}
                            className={`l-router-node ${st.ok ? 'is-ok' : st.fault ? 'is-fault' : ''}`}
                          >
                            <div style={{ fontWeight: 700, color: 'var(--teak-ink)' }}>{node.name}</div>
                            <div style={{ color: 'var(--teak-ink-2)', marginTop: 2 }}>{node.role}</div>
                            <div
                              className="mono"
                              style={{
                                marginTop: 8,
                                fontSize: '0.76rem',
                                color: st.ok
                                  ? 'var(--teak-positive)'
                                  : st.fault
                                    ? 'var(--teak-accent)'
                                    : 'var(--teak-ink-2)',
                              }}
                            >
                              {st.text}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="l-bench-aside tabular">
                    <div className="l-big-figure">
                      {EXP3_OVERFLOW_32K.recovered}/{EXP3_OVERFLOW_32K.trials}
                    </div>
                    <p style={{ margin: '10px 0 0', fontSize: '0.95rem', color: 'var(--teak-ink)' }}>
                      Uji pemulihan otomatis batas konteks 32.768 token (100% pulih dalam rata-rata{' '}
                      {EXP3_OVERFLOW_32K.meanMs.toFixed(2).replace('.', ',')} ms).
                    </p>
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={activeFailover.faultRate}
                        style={{ margin: '14px 0 0', fontSize: '0.88rem', color: 'var(--teak-ink-2)' }}
                        initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
                        animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                        exit={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-4px)' }}
                        transition={{ duration: 0.2, ease: EASE_OUT }}
                      >
                        Pada tingkat gangguan {activeFailover.faultRate}%, tercatat {activeFailover.failovers}{' '}
                        perpindahan otomatis dengan latensi rata-rata{' '}
                        {activeFailover.meanMs.toFixed(2).replace('.', ',')} ms pada mock HTTP lokal.
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="l-bench-footnote">
                  Sumber data: <code>q1_exp34_results.json</code>, 160 percobaan failover HTTP mock dan
                  20 percobaan pemulihan batas konteks 32k.
                </div>
              </motion.div>
            )}

            {activeTab === 'crypto' && (
              <motion.div
                key="crypto"
                id="bench-panel-crypto"
                role="tabpanel"
                aria-labelledby="bench-tab-crypto"
                className="l-bench-panel"
                {...panelMotion}
              >
                <div className="l-bench-grid">
                  <div>
                    <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
                      Uji muatan QR berdasarkan jumlah provider API
                    </h3>
                    <p style={{ margin: '0 0 16px', fontSize: '0.9rem', color: 'var(--teak-ink-2)' }}>
                      Bandingkan format teks biasa <code>lontar1.</code> melawan paket terkompresi
                      Deflate + AES-256-GCM <code>lontar1z.</code> terhadap batas fisik QR v40-L (2.953
                      byte).
                    </p>

                    <div className="l-pill-group" role="group" aria-label="Pilih jumlah provider API">
                      {EXP4_CRYPTO_SCALING.map((row, idx) => {
                        const isActive = cryptoIdx === idx;
                        return (
                          <button
                            key={row.providers}
                            type="button"
                            className={`l-choice-btn tabular ${isActive ? 'is-active' : ''}`}
                            aria-pressed={isActive}
                            onClick={() => setCryptoIdx(idx)}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="crypto-choice-pill"
                                className="l-choice-pill-bg"
                                aria-hidden="true"
                                transition={reduced ? { duration: 0.14 } : SPRING_TAB}
                              />
                            )}
                            <span className="l-tab-label">{row.providers} provider</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="l-bench-bar-list tabular">
                      <div>
                        <div className="l-bar-meta">
                          <span className="l-bar-name">Format lontar1z. (Deflate + AES-256-GCM)</span>
                          <span className="l-bar-val is-accent">
                            {activeCrypto.compactChars.toLocaleString('id-ID')} karakter (muat QR)
                          </span>
                        </div>
                        <div className="l-bar-track">
                          <span
                            className="l-qr-limit-line"
                            style={{ left: `${qrLimitPct}%` }}
                            title="Batas QR v40-L: 2.953 byte"
                          />
                          <motion.div
                            className="l-bar-fill is-positive"
                            animate={{ transform: `scaleX(${activeCrypto.compactChars / maxPayload})` }}
                            transition={{ duration: reduced ? 0.14 : 0.4, ease: EASE_OUT }}
                            style={{ width: '100%' }}
                          />
                        </div>
                      </div>

                      <div>
                        <div className="l-bar-meta">
                          <span className="l-bar-name">Format lontar1. (tanpa kompresi)</span>
                          <span className="l-bar-val">
                            {activeCrypto.plainChars.toLocaleString('id-ID')} karakter
                            {activeCrypto.plainChars > QR_V40_MAX_BYTES ? ' (melampaui batas QR)' : ''}
                          </span>
                        </div>
                        <div className="l-bar-track">
                          <span
                            className="l-qr-limit-line"
                            style={{ left: `${qrLimitPct}%` }}
                            title="Batas QR v40-L: 2.953 byte"
                          />
                          <motion.div
                            className="l-bar-fill"
                            animate={{ transform: `scaleX(${activeCrypto.plainChars / maxPayload})` }}
                            transition={{ duration: reduced ? 0.14 : 0.4, ease: EASE_OUT }}
                            style={{ width: '100%' }}
                          />
                        </div>
                        <div className="l-bar-note">
                          Garis vertikal menandai batas maksimum kode QR versi 40-L (2.953 byte).
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="l-bench-aside tabular">
                    <div style={{ overflow: 'hidden' }}>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeCrypto.providers}
                          className="l-big-figure"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(16px)' }}
                          animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-12px)' }}
                          transition={{ duration: 0.22, ease: EASE_OUT }}
                        >
                          -{activeCrypto.reductionPct.toFixed(1).replace('.', ',')}%
                        </motion.div>
                      </AnimatePresence>
                    </div>
                    <p style={{ margin: '10px 0 0', fontSize: '0.95rem', color: 'var(--teak-ink)' }}>
                      Penyusutan ukuran payload untuk {activeCrypto.providers} provider (dari{' '}
                      {activeCrypto.plainChars.toLocaleString('id-ID')} menjadi{' '}
                      {activeCrypto.compactChars.toLocaleString('id-ID')} karakter).
                    </p>
                    <p style={{ margin: '14px 0 0', fontSize: '0.88rem', color: 'var(--teak-ink-2)' }}>
                      Waktu enkripsi PBKDF2-HMAC-SHA256 (210.000 iterasi) + AES-256-GCM:{' '}
                      {activeCrypto.encryptMs.toFixed(1).replace('.', ',')} ms.
                    </p>
                  </div>
                </div>

                <div className="l-bench-footnote">
                  Sumber data: <code>q1_exp34_results.json</code>, pengukuran payload nyata 1 sampai 16
                  provider pada modul kriptografi Lontar.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
