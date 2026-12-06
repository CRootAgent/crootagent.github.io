import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { animate, stagger } from 'animejs';
import { animated, useSpring } from '@react-spring/web';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LONTAR_ASCII_ROWS, TUI_MODES } from '../data/lontar';
import { formatBytes } from '../lib/platform';

gsap.registerPlugin(ScrollTrigger);

const WEB_APP_URL = 'https://crootagent.github.io/lontar/';
const QUICK_COMMANDS = {
  unix: 'curl -fsSL https://crootagent.github.io/install.sh | bash',
  win: 'irm https://crootagent.github.io/install.ps1 | iex',
};

export default function HeroStage({ userOS, release, matchedAsset, onCopyCommand }) {
  const [quickOS, setQuickOS] = useState(userOS.os === 'Windows' ? 'win' : 'unix');
  const [copiedKey, setCopiedKey] = useState(false);
  const [activeModeId, setActiveModeId] = useState('build');
  const prefersReducedMotion = useReducedMotion();
  const asciiRef = useRef(null);
  const heroRef = useRef(null);
  const copyWrapRef = useRef(null);
  const specimenWrapRef = useRef(null);
  const backdropBandRef = useRef(null);

  // GSAP ScrollTrigger compositor-only parallax on desktop hero
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1021px) and (prefers-reduced-motion: no-preference)', () => {
      if (copyWrapRef.current) {
        gsap.to(copyWrapRef.current, {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }
      if (specimenWrapRef.current) {
        gsap.to(specimenWrapRef.current, {
          y: 38,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.65,
          },
        });
      }
      if (backdropBandRef.current) {
        gsap.to(backdropBandRef.current, {
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    });

    return () => mm.revert();
  }, []);

  // Sync initial shell snippet once OS detection resolves on Windows
  useEffect(() => {
    if (userOS.os === 'Windows') {
      setQuickOS('win');
    }
  }, [userOS.os]);

  // Anime.js: resolve Lontar ASCII block emblem rows once on mount
  useEffect(() => {
    if (prefersReducedMotion || !asciiRef.current) return;
    const rows = asciiRef.current.querySelectorAll('.ascii-row');
    if (!rows.length) return;

    const anim = animate(rows, {
      opacity: [0.35, 1],
      translateX: [-6, 0],
      delay: stagger(42),
      duration: 320,
      ease: 'outQuad',
    });

    return () => {
      if (anim && typeof anim.revert === 'function') anim.revert();
    };
  }, [prefersReducedMotion]);

  // React Spring: tactile hover tilt + settle for the interactive TUI specimen
  const [springStyle, springApi] = useSpring(() => ({
    rotateX: 0,
    rotateY: 0,
    config: { tension: 280, friction: 28, clamp: true },
  }));

  const handleSpecimenMove = (e) => {
    if (prefersReducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    springApi.start({
      rotateX: -py * 3.5,
      rotateY: px * 4,
    });
  };

  const handleSpecimenLeave = () => {
    springApi.start({ rotateX: 0, rotateY: 0 });
  };

  const activeMode = TUI_MODES.find((m) => m.id === activeModeId) || TUI_MODES[0];
  const primaryHref = matchedAsset ? matchedAsset.browser_download_url : '#unduh';
  const primaryLabel = matchedAsset
    ? `${userOS.label} (${formatBytes(matchedAsset.size)})`
    : userOS.label;

  const handleCopy = async () => {
    const cmd = QUICK_COMMANDS[quickOS];
    const ok = await onCopyCommand(cmd, 'Perintah instalasi tersalin');
    if (ok) {
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 1800);
    }
  };

  return (
    <section id="top" ref={heroRef} className="hero-section">
      <div ref={backdropBandRef} className="hero-parallax-layer" aria-hidden="true" />
      <div className="container hero-grid">
        <div ref={copyWrapRef} className="hero-copy">
          <h1>Agen terminal Rust untuk kode dan dokumen lokal.</h1>

          <p className="hero-subtitle">
            Lontar menyatukan routing multi-provider LLM, grounded RAG SQLite, dan konfirmasi tool di satu executable.
          </p>

          <div className="hero-actions">
            <motion.a
              href={primaryHref}
              className="btn btn-primary tabular hero-primary-dl"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            >
              {primaryLabel}
            </motion.a>
            <a href={WEB_APP_URL} className="btn btn-secondary">
              Buka Lontar Web
            </a>
            <a href="#demo" className="btn btn-secondary">
              Coba Demo
            </a>
          </div>

          <p className="hero-os-note tabular">
            Perangkat terdeteksi: <strong>{userOS.os}</strong>
            {userOS.arch && userOS.arch !== 'unknown' ? ` (${userOS.arch})` : ''}
            {release?.tagName ? `, rilis terbaru ${release.tagName}` : ''}
          </p>

          <div className="cmd-bar">
            <div className="cmd-bar-top">
              <span className="cmd-caption">Pemasangan cepat satu baris</span>
              <div className="cmd-switch" role="group" aria-label="Pilih skrip shell">
                <button
                  type="button"
                  className="cmd-pill"
                  aria-pressed={quickOS === 'unix'}
                  onClick={() => setQuickOS('unix')}
                >
                  macOS / Linux
                </button>
                <button
                  type="button"
                  className="cmd-pill"
                  aria-pressed={quickOS === 'win'}
                  onClick={() => setQuickOS('win')}
                >
                  Windows
                </button>
              </div>
            </div>

            <div className="cmd-row">
              <code className="cmd-code">
                <span className="cmd-prompt" aria-hidden="true">$</span>
                {QUICK_COMMANDS[quickOS]}
              </code>
              <motion.button
                type="button"
                className="btn btn-ghost cmd-copy-btn"
                whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                onClick={handleCopy}
              >
                {copiedKey ? 'Tersalin' : 'Salin'}
              </motion.button>
            </div>
          </div>
        </div>

        <div ref={specimenWrapRef} className="hero-specimen-wrap">
        <animated.aside
          className="tui-specimen"
          aria-label="Pratinjau interaktif tiga mode TUI Lontar"
          onMouseMove={handleSpecimenMove}
          onMouseLeave={handleSpecimenLeave}
          style={
            prefersReducedMotion
              ? undefined
              : {
                  transform: springStyle.rotateX.to(
                    (rx) =>
                      `perspective(960px) rotateX(${rx}deg) rotateY(${springStyle.rotateY.get()}deg)`
                  ),
                }
          }
        >
          <div className="tui-header">
            <span className="tui-session-label">lontar tui / workspace</span>
            <div className="tui-tabs" role="tablist" aria-label="Mode kerja Lontar">
              {TUI_MODES.map((mode) => {
                const selected = mode.id === activeModeId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    id={`tab-mode-${mode.id}`}
                    aria-selected={selected}
                    aria-controls={`panel-mode-${mode.id}`}
                    className="tui-tab"
                    onClick={() => setActiveModeId(mode.id)}
                  >
                    {selected && (
                      <motion.span
                        layoutId="tui-active-pill"
                        className="tui-tab-pill"
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="tui-body">
            <div className="ascii-stage">
              <pre
                ref={asciiRef}
                className="ascii-logo"
                aria-label="Logo ASCII Lontar CLI"
              >
                {LONTAR_ASCII_ROWS.map((row, idx) => (
                  <span key={idx} className="ascii-row">
                    {row}
                  </span>
                ))}
              </pre>
              <div className="tui-spec-meta">
                <span>
                  Versi aktif: <strong>{release?.tagName || 'v0.2.0'}</strong>
                </span>
                <span>
                  Tools siap: <strong>12 bawaan</strong>
                </span>
                <span>
                  Penyimpanan: <strong>SQLite + config.toml.bak</strong>
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeMode.id}
                id={`panel-mode-${activeMode.id}`}
                role="tabpanel"
                aria-labelledby={`tab-mode-${activeMode.id}`}
                className="tui-mode-panel"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="tui-mode-head">
                  <span className="tui-mode-title">Mode {activeMode.label}</span>
                  <span className="tui-mode-guard">{activeMode.guard}</span>
                </div>
                <p className="tui-mode-desc">{activeMode.description}</p>
                <div className="tui-log">
                  {activeMode.lines.map((line, i) => (
                    <span
                      key={i}
                      className={`tui-log-line ${
                        line.kind === 'accent'
                          ? 'tui-log-accent'
                          : line.kind === 'amber'
                          ? 'tui-log-amber'
                          : ''
                      }`}
                    >
                      {line.text}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="tui-footer-strip">
            <span>Tab ganti mode</span>
            <span>/guide url untuk API kustom</span>
            <span>Ctrl+X m pilih model</span>
          </div>
        </animated.aside>
        </div>
      </div>
    </section>
  );
}
