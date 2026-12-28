import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAKEPAN_LEAVES, WEB_APP_URL } from '../data/lontar';
import { smoothScrollTo } from '../lib/smoothScroll';
import Magnetic from './Magnetic';
import { EASE_OUT, SPRING_TAB } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

const HERO_LINES = ['Asisten AI lokal', 'yang hidup di', 'mesin Anda.'];

export default function HeroCakepan({ userOS, matchedAsset, introDone, onCopyCommand }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const cakepanTiltRef = useRef(null);
  const topCapRef = useRef(null);
  const botCapRef = useRef(null);
  const leafRefs = useRef([]);
  const tabRefs = useRef([]);
  const startupNumRef = useRef(null);
  const ramNumRef = useRef(null);
  const testNumRef = useRef(null);

  const installCmd =
    userOS && userOS.os === 'Windows'
      ? 'irm https://crootagent.github.io/install.ps1 | iex'
      : 'curl -fsSL https://crootagent.github.io/install.sh | bash';

  // Kinetic DOM-ref metric roll-up once intro curtain opens (0 React re-renders)
  useEffect(() => {
    if (!introDone || reduced) return undefined;

    let rafId = 0;
    const duration = 960;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const p = 1 - Math.pow(1 - t, 3);
      if (startupNumRef.current) {
        startupNumRef.current.textContent = `${(4.77 * p).toFixed(2).replace('.', ',')} ms`;
      }
      if (ramNumRef.current) {
        ramNumRef.current.textContent = `${(9.17 * p).toFixed(2).replace('.', ',')} MB`;
      }
      if (testNumRef.current) {
        testNumRef.current.textContent = `${Math.round(197 * p)} uji`;
      }
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [introDone, reduced]);

  // Scroll-linked physical leaf fanning + kropak depth parallax (GPU transform only)
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (topCapRef.current) {
        gsap.fromTo(
          topCapRef.current,
          { y: 0 },
          {
            y: -6,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.65 },
          }
        );
      }
      if (botCapRef.current) {
        gsap.fromTo(
          botCapRef.current,
          { y: 12 },
          {
            y: -26,
            ease: 'none',
            scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.65 },
          }
        );
      }
      leafRefs.current.forEach((node, idx) => {
        if (!node) return;
        gsap.fromTo(
          node,
          { y: idx * 5 },
          {
            y: -(idx + 1) * 11,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Fine-pointer 3D tilt directly via DOM ref (0 React re-renders, desktop only)
  const handleTiltMove = (e) => {
    if (reduced || !cakepanTiltRef.current) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const rect = cakepanTiltRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    cakepanTiltRef.current.style.transform = `perspective(1100px) rotateX(${(-py * 3.8).toFixed(2)}deg) rotateY(${(px * 4.6).toFixed(2)}deg)`;
  };

  const handleTiltLeave = () => {
    if (!cakepanTiltRef.current) return;
    cakepanTiltRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg)';
  };

  const handleCopy = async () => {
    const ok = await onCopyCommand(installCmd, 'Perintah pasang Lontar disalin ke papan klip.');
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const selectLeaf = (idx) => {
    const wrapped = (idx + CAKEPAN_LEAVES.length) % CAKEPAN_LEAVES.length;
    setActiveIndex(wrapped);
  };

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % CAKEPAN_LEAVES.length;
      setActiveIndex(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + CAKEPAN_LEAVES.length) % CAKEPAN_LEAVES.length;
      setActiveIndex(prev);
      tabRefs.current[prev]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActiveIndex(0);
      tabRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const last = CAKEPAN_LEAVES.length - 1;
      setActiveIndex(last);
      tabRefs.current[last]?.focus();
    }
  };

  const ready = introDone || reduced;

  const fadeUp = (delay) =>
    reduced
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.2 },
        }
      : {
          initial: { opacity: 0, transform: 'translateY(16px)' },
          animate: ready
            ? { opacity: 1, transform: 'translateY(0px)' }
            : { opacity: 0, transform: 'translateY(16px)' },
          transition: { duration: 0.54, delay: ready ? delay : 0, ease: EASE_OUT },
        };

  return (
    <section id="top" className="l-hero" ref={sectionRef}>
      <div className="l-wrap l-hero-grid">
        <div>
          <h1 className="l-h1">
            {HERO_LINES.map((line, idx) => (
              <span key={line} className="l-line-mask">
                <motion.span
                  className="l-line-inner"
                  initial={
                    reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(104%)' }
                  }
                  animate={
                    ready
                      ? reduced
                        ? { opacity: 1 }
                        : { opacity: 1, transform: 'translateY(0%)' }
                      : reduced
                        ? { opacity: 0 }
                        : { opacity: 0, transform: 'translateY(104%)' }
                  }
                  transition={{
                    duration: reduced ? 0.2 : 0.62,
                    delay: ready && !reduced ? 0.05 + idx * 0.08 : 0,
                    ease: EASE_OUT,
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="l-hero-lead" {...fadeUp(0.24)}>
            Lontar menyatukan terminal Rust, ruang kerja browser berbasis CrootJS, dan aplikasi
            Android dalam satu ekosistem tanpa server perantara. Pakai kuota API gratis milik Anda
            atau jalankan sepenuhnya luring lewat Ollama.
          </motion.p>

          <motion.div className="l-hero-actions" {...fadeUp(0.32)}>
            <Magnetic strength={5}>
              <a href={WEB_APP_URL} className="l-btn l-btn-primary">
                Buka Lontar Web
              </a>
            </Magnetic>
            <Magnetic strength={5}>
              <a
                href={matchedAsset ? matchedAsset.browser_download_url : '#pasang'}
                className="l-btn l-btn-outline"
                onClick={
                  matchedAsset
                    ? undefined
                    : (e) => {
                        e.preventDefault();
                        smoothScrollTo('#pasang', -64);
                      }
                }
              >
                {matchedAsset ? userOS.label : 'Pasang CLI atau APK'}
              </a>
            </Magnetic>
          </motion.div>

          <motion.div className="l-install-bar" {...fadeUp(0.38)}>
            <code className="l-install-code">$ {installCmd}</code>
            <button
              type="button"
              className="l-copy-btn"
              aria-label="Salin perintah pasang Lontar"
              onClick={handleCopy}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={copied ? 'copied' : 'copy'}
                  style={{ display: 'inline-block' }}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-6px)' }}
                  transition={{ duration: 0.16, ease: EASE_OUT }}
                >
                  {copied ? 'Tersalin' : 'Salin'}
                </motion.span>
              </AnimatePresence>
            </button>
          </motion.div>

          <motion.div className="l-hero-proofline tabular" {...fadeUp(0.44)}>
            <span>
              <strong ref={startupNumRef}>4,77 ms</strong> startup biner Rust
            </span>
            <span>
              <strong ref={ramNumRef}>9,17 MB</strong> memori siaga
            </span>
            <span>
              <strong ref={testNumRef}>197 uji</strong> lulus di 3 platform
            </span>
          </motion.div>
        </div>

        <motion.div
          className="l-cakepan"
          initial={
            reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(22px) scale(0.96)' }
          }
          animate={
            ready
              ? reduced
                ? { opacity: 1 }
                : { opacity: 1, transform: 'translateY(0px) scale(1)' }
              : reduced
                ? { opacity: 0 }
                : { opacity: 0, transform: 'translateY(22px) scale(0.96)' }
          }
          transition={{ duration: 0.64, delay: ready && !reduced ? 0.12 : 0, ease: EASE_OUT }}
          aria-label="Cakepan ekosistem tiga platform Lontar"
        >
          <div
            ref={cakepanTiltRef}
            className="l-cakepan-tilt"
            onMouseMove={handleTiltMove}
            onMouseLeave={handleTiltLeave}
          >
            <div className="l-kropak-cap" ref={topCapRef} aria-hidden="true" />

            <div className="l-cakepan-stack" role="tablist" aria-label="Pilih bilah platform Lontar">
              <motion.span
                className="l-cakepan-cord-left"
                aria-hidden="true"
                initial={{ transform: 'scaleY(0)' }}
                animate={ready ? { transform: 'scaleY(1)' } : { transform: 'scaleY(0)' }}
                transition={{ duration: reduced ? 0.15 : 0.72, delay: ready ? 0.18 : 0, ease: EASE_OUT }}
                style={{ transformOrigin: 'top center' }}
              />
              <motion.span
                className="l-cakepan-cord-right"
                aria-hidden="true"
                initial={{ transform: 'scaleY(0)' }}
                animate={ready ? { transform: 'scaleY(1)' } : { transform: 'scaleY(0)' }}
                transition={{ duration: reduced ? 0.15 : 0.72, delay: ready ? 0.24 : 0, ease: EASE_OUT }}
                style={{ transformOrigin: 'top center' }}
              />

              {CAKEPAN_LEAVES.map((leaf, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.div
                    key={leaf.id}
                    ref={(node) => {
                      leafRefs.current[idx] = node;
                    }}
                    initial={
                      reduced
                        ? { opacity: 0 }
                        : { opacity: 0, transform: `translateY(${14 + idx * 8}px)` }
                    }
                    animate={
                      ready
                        ? reduced
                          ? { opacity: 1 }
                          : { opacity: 1, transform: 'translateY(0px)' }
                        : reduced
                          ? { opacity: 0 }
                          : { opacity: 0, transform: `translateY(${14 + idx * 8}px)` }
                    }
                    transition={{
                      duration: 0.5,
                      delay: ready && !reduced ? 0.2 + idx * 0.08 : 0,
                      ease: EASE_OUT,
                    }}
                    className={`l-leaf-strip l-leaf-grain ${isActive ? 'is-active' : ''}`}
                  >
                    <span className="l-leaf-hole left" aria-hidden="true" />
                    <span className="l-leaf-hole right" aria-hidden="true" />
                    {isActive && (
                      <motion.span
                        layoutId="cakepan-cord-bead"
                        className="l-cord-bead"
                        aria-hidden="true"
                        transition={reduced ? { duration: 0.15 } : SPRING_TAB}
                      />
                    )}

                    <button
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`cakepan-tab-${leaf.id}`}
                      aria-selected={isActive}
                      aria-controls={`cakepan-panel-${leaf.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => selectLeaf(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      style={{ width: '100%', textAlign: 'left', minHeight: 44 }}
                    >
                      <div className="l-leaf-head">
                        <span className="l-leaf-title-wrap">
                          <span className="l-leaf-numeral">{leaf.numeral}</span>
                          <span className="l-leaf-title">{leaf.platform}</span>
                        </span>
                        <span className="l-leaf-sub">{isActive ? 'Terbuka' : 'Buka bilah'}</span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          id={`cakepan-panel-${leaf.id}`}
                          role="tabpanel"
                          aria-labelledby={`cakepan-tab-${leaf.id}`}
                          className="l-leaf-body"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.26, ease: EASE_OUT }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p className="l-leaf-summary">{leaf.summary}</p>

                          <dl className="l-leaf-facts tabular">
                            {leaf.facts.map((fact, fIdx) => (
                              <motion.div
                                key={fact.label}
                                className="l-leaf-fact"
                                initial={
                                  reduced
                                    ? { opacity: 0 }
                                    : { opacity: 0, transform: 'translateY(6px)' }
                                }
                                animate={
                                  reduced
                                    ? { opacity: 1 }
                                    : { opacity: 1, transform: 'translateY(0px)' }
                                }
                                transition={{
                                  duration: 0.24,
                                  delay: reduced ? 0 : 0.06 + fIdx * 0.035,
                                  ease: EASE_OUT,
                                }}
                              >
                                <dt>{fact.label}</dt>
                                <dd>{fact.value}</dd>
                              </motion.div>
                            ))}
                          </dl>

                          <div className="l-leaf-footer">
                            <code className="l-leaf-cmd">{leaf.command}</code>
                            <a
                              href={leaf.actionHref}
                              className="l-leaf-link"
                              target={leaf.external ? '_blank' : undefined}
                              rel={leaf.external ? 'noopener noreferrer' : undefined}
                              onClick={
                                leaf.external
                                  ? undefined
                                  : (e) => {
                                      e.preventDefault();
                                      smoothScrollTo(leaf.actionHref, -64);
                                    }
                              }
                            >
                              {leaf.actionLabel}
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            <div className="l-kropak-cap" ref={botCapRef} aria-hidden="true" />
          </div>

          <div className="l-cakepan-controls">
            <span className="l-leaf-sub tabular">
              Bilah {CAKEPAN_LEAVES[activeIndex].numeral} dari III ({CAKEPAN_LEAVES[activeIndex].subtitle})
            </span>
            <div className="l-cakepan-nav-btns">
              <button
                type="button"
                className="l-step-chip"
                onClick={() => selectLeaf(activeIndex - 1)}
                aria-label="Bilah sebelumnya"
              >
                Sebelumnya
              </button>
              <button
                type="button"
                className="l-step-chip"
                onClick={() => selectLeaf(activeIndex + 1)}
                aria-label="Bilah berikutnya"
              >
                Berikutnya
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
