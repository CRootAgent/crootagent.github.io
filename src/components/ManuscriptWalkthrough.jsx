import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MONOGRAPH_CHAPTERS } from '../data/lontar';
import Reveal, { EASE_OUT, SPRING_TAB } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

const ACTIVE_FLOW_PATHS = {
  workspace: { d: 'M 125 124 L 125 178 L 146 178', portX: 146, portY: 178 },
  rag: { d: 'M 375 124 L 375 178 L 354 178', portX: 354, portY: 178 },
  guard32k: { d: 'M 125 232 L 125 178 L 146 178', portX: 146, portY: 178 },
  sync: { d: 'M 375 232 L 375 178 L 354 178', portX: 354, portY: 178 },
};

function ArchitectureSchematic({ activeId, reduced }) {
  const isWorkspace = activeId === 'workspace';
  const isRag = activeId === 'rag';
  const isGuard = activeId === 'guard32k';
  const isSync = activeId === 'sync';
  const activeFlow = ACTIVE_FLOW_PATHS[activeId] || ACTIVE_FLOW_PATHS.workspace;

  const nodeFill = (active) => (active ? 'var(--accent-tint)' : 'var(--canvas)');
  const nodeStroke = (active) => (active ? 'var(--accent)' : 'var(--border-ui)');
  const textFill = (active) => (active ? 'var(--accent)' : 'var(--ink)');

  return (
    <svg
      viewBox="0 0 500 356"
      width="500"
      height="356"
      role="img"
      aria-label="Skema arsitektur empat subsistem Lontar: Perkakas lokal HITL, SQLite FTS5 BM25, Router 32k, dan Sinkronisasi QR lontar1z."
      style={{ width: '100%', height: 'auto' }}
    >
      <line x1="250" y1="36" x2="250" y2="320" stroke="var(--border)" strokeWidth="1.4" strokeDasharray="4 4" />
      <path d="M 125 124 L 125 232" stroke="var(--border)" strokeWidth="1.4" fill="none" />
      <path d="M 375 124 L 375 232" stroke="var(--border)" strokeWidth="1.4" fill="none" />
      <line x1="125" y1="178" x2="375" y2="178" stroke="var(--border)" strokeWidth="1.4" />

      {/* Animated Pengutik Ink Flow Path */}
      <motion.path
        key={`path-${activeId}`}
        d={activeFlow.d}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 1 : 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: reduced ? 0.14 : 0.48, ease: EASE_OUT }}
      />

      {/* Arrival spark ring at Mesin Lontar Lokal port (plays once per switch) */}
      <motion.circle
        key={`port-${activeId}`}
        cx={activeFlow.portX}
        cy={activeFlow.portY}
        r="5"
        fill="var(--accent)"
        initial={reduced ? { opacity: 1 } : { opacity: 0, transform: 'scale(0.6)' }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'scale(1)' }}
        transition={{ delay: reduced ? 0 : 0.34, duration: 0.24, ease: EASE_OUT }}
        style={{ transformOrigin: `${activeFlow.portX}px ${activeFlow.portY}px` }}
      />

      <g>
        <rect
          className="l-schematic-node"
          x="16"
          y="24"
          width="218"
          height="100"
          rx="3"
          fill={nodeFill(isWorkspace)}
          stroke={nodeStroke(isWorkspace)}
          strokeWidth={isWorkspace ? '2' : '1.2'}
        />
        <circle cx="32" cy="42" r="3.2" fill={nodeStroke(isWorkspace)} />
        <text x="44" y="46" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--muted)">
          01 / WORKSPACE
        </text>
        <text x="32" y="74" fontSize="14.5" fontWeight="700" fontFamily="var(--font-display)" fill={textFill(isWorkspace)}>
          14 Tool + MCP
        </text>
        <text x="32" y="96" fontSize="11.2" fontFamily="var(--font-body)" fill="var(--ink-2)">
          HITL diff, atomic write, /undo
        </text>
      </g>

      <g>
        <rect
          className="l-schematic-node"
          x="266"
          y="24"
          width="218"
          height="100"
          rx="3"
          fill={nodeFill(isRag)}
          stroke={nodeStroke(isRag)}
          strokeWidth={isRag ? '2' : '1.2'}
        />
        <circle cx="282" cy="42" r="3.2" fill={nodeStroke(isRag)} />
        <text x="294" y="46" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--muted)">
          02 / GROUNDING
        </text>
        <text x="282" y="74" fontSize="14.5" fontWeight="700" fontFamily="var(--font-display)" fill={textFill(isRag)}>
          SQLite FTS5 BM25
        </text>
        <text x="282" y="96" fontSize="11.2" fontFamily="var(--font-body)" fill="var(--ink-2)">
          98,33% Recall@4 (0,061 ms)
        </text>
      </g>

      <g>
        <rect
          x="146"
          y="151"
          width="208"
          height="54"
          rx="3"
          fill="var(--teak)"
          stroke="var(--teak-accent)"
          strokeWidth="1.4"
        />
        <text
          x="250"
          y="175"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="700"
          fontFamily="var(--font-display)"
          fill="var(--teak-ink)"
        >
          Mesin Lontar Lokal
        </text>
        <text
          x="250"
          y="193"
          textAnchor="middle"
          fontSize="10.5"
          fontFamily="var(--font-mono)"
          fill="var(--teak-ink-2)"
        >
          Nol server relai
        </text>
      </g>

      <g>
        <rect
          className="l-schematic-node"
          x="16"
          y="232"
          width="218"
          height="100"
          rx="3"
          fill={nodeFill(isGuard)}
          stroke={nodeStroke(isGuard)}
          strokeWidth={isGuard ? '2' : '1.2'}
        />
        <circle cx="32" cy="250" r="3.2" fill={nodeStroke(isGuard)} />
        <text x="44" y="254" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--muted)">
          03 / ROUTER &amp; 32K
        </text>
        <text x="32" y="282" fontSize="14" fontWeight="700" fontFamily="var(--font-display)" fill={textFill(isGuard)}>
          Failover &amp; Auto-Continue
        </text>
        <text x="32" y="304" fontSize="11.2" fontFamily="var(--font-body)" fill="var(--ink-2)">
          20/20 pulih 32k (1,97 ms)
        </text>
      </g>

      <g>
        <rect
          className="l-schematic-node"
          x="266"
          y="232"
          width="218"
          height="100"
          rx="3"
          fill={nodeFill(isSync)}
          stroke={nodeStroke(isSync)}
          strokeWidth={isSync ? '2' : '1.2'}
        />
        <circle cx="282" cy="250" r="3.2" fill={nodeStroke(isSync)} />
        <text x="294" y="254" fontSize="10.5" fontFamily="var(--font-mono)" fill="var(--muted)">
          04 / SINKRONISASI
        </text>
        <text x="282" y="282" fontSize="14.5" fontWeight="700" fontFamily="var(--font-display)" fill={textFill(isSync)}>
          QR lontar1z. Ber-PIN
        </text>
        <text x="282" y="304" fontSize="11" fontFamily="var(--font-body)" fill="var(--ink-2)">
          PBKDF2 210k + AES-256-GCM
        </text>
      </g>
    </svg>
  );
}

export default function ManuscriptWalkthrough() {
  const [activeIdx, setActiveIdx] = useState(0);
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const cordFillRef = useRef(null);
  const schematicRef = useRef(null);
  const chapterRefs = useRef([]);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (cordFillRef.current && !prefersReduced) {
        gsap.fromTo(
          cordFillRef.current,
          { scaleY: 0.08 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 55%',
              end: 'bottom 70%',
              scrub: 0.5,
            },
          }
        );
      }

      if (schematicRef.current && !prefersReduced) {
        gsap.fromTo(
          schematicRef.current,
          { y: 14 },
          {
            y: -12,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      chapterRefs.current.forEach((node, idx) => {
        if (!node) return;
        ScrollTrigger.create({
          trigger: node,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIdx(idx),
          onEnterBack: () => setActiveIdx(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChapterKey = (e, idx) => {
    let next = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % MONOGRAPH_CHAPTERS.length;
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft')
      next = (idx - 1 + MONOGRAPH_CHAPTERS.length) % MONOGRAPH_CHAPTERS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = MONOGRAPH_CHAPTERS.length - 1;
    if (next !== null) {
      e.preventDefault();
      setActiveIdx(next);
      chapterRefs.current[next]?.focus();
    }
  };

  const current = MONOGRAPH_CHAPTERS[activeIdx];

  return (
    <section id="arsitektur" className="l-section" ref={sectionRef}>
      <div className="l-wrap">
        <Reveal className="l-section-head">
          <p className="l-section-kicker">Di balik layar ekosistem</p>
          <h2 className="l-h2">Empat mekanisme yang menjaga pekerjaan panjang tetap utuh.</h2>
          <p className="l-section-lead">
            Alih-alih menumpuk skrip pembungkus, Lontar memadukan perkakas lokal, basis data
            dokumen, kendali konteks, dan kriptografi sinkronisasi ke dalam satu rancangan yang
            saling terhubung.
          </p>
        </Reveal>

        <div className="l-monograph-grid">
          <div className="l-chapters" role="tablist" aria-label="Bab arsitektur Lontar">
            <div className="l-cord-rail" aria-hidden="true">
              <div className="l-cord-progress" ref={cordFillRef} />
            </div>

            {MONOGRAPH_CHAPTERS.map((chapter, idx) => {
              const active = idx === activeIdx;
              return (
                <motion.button
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`chapter-tab-${chapter.id}`}
                  aria-selected={active}
                  aria-controls="chapter-schematic-panel"
                  tabIndex={active ? 0 : -1}
                  className={`l-chapter-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => handleChapterKey(e, idx)}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateX(-14px)' }}
                  whileInView={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateX(0px)' }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: reduced ? 0.18 : 0.44,
                    delay: reduced ? 0 : idx * 0.06,
                    ease: EASE_OUT,
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="chapter-active-bar"
                      className="l-chapter-bar"
                      aria-hidden="true"
                      transition={reduced ? { duration: 0.14 } : SPRING_TAB}
                    />
                  )}
                  <div className="l-chapter-index">{chapter.index}</div>
                  <h3 className="l-chapter-title">{chapter.title}</h3>
                  <p className="l-chapter-body">{chapter.body}</p>
                  <p className="l-chapter-detail">{chapter.detail}</p>
                </motion.button>
              );
            })}
          </div>

          <aside
            id="chapter-schematic-panel"
            ref={schematicRef}
            role="tabpanel"
            aria-labelledby={`chapter-tab-${current.id}`}
            className="l-schematic-sticky l-leaf-grain"
            aria-live="polite"
          >
            <ArchitectureSchematic activeId={current.id} reduced={Boolean(reduced)} />
            <div className="l-schematic-caption">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-4px)' }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                >
                  <strong>{current.index}:</strong> {current.detail}
                </motion.div>
              </AnimatePresence>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
