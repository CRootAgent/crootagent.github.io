import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import {
  MOBILE_REPO_PAGE,
  PRESENTATION_URL,
  RELEASES_PAGE,
  REPO_PAGE,
  WEB_APP_URL,
} from '../data/lontar';
import Magnetic from './Magnetic';
import Reveal, { EASE_OUT } from './Reveal';

const CLOSING_LINES = ['Mulai di terminal,', 'lanjut di browser,', 'bawa ke ponsel.'];

export default function Footer({ version, onOpenLegal, onReplayIntro }) {
  const reduced = useReducedMotion();
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, amount: 0.2 });

  return (
    <>
      <section className="l-closing">
        <div className="l-wrap l-closing-grid">
          <div style={{ maxWidth: 640 }}>
            <Reveal>
              <p className="l-section-kicker">Siap dipakai hari ini</p>
            </Reveal>
            <h2 className="l-h2" ref={headingRef}>
              {CLOSING_LINES.map((line, idx) => (
                <span key={line} className="l-line-mask">
                  <motion.span
                    className="l-line-inner"
                    initial={
                      reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(104%)' }
                    }
                    animate={
                      headingInView || reduced
                        ? reduced
                          ? { opacity: 1 }
                          : { opacity: 1, transform: 'translateY(0%)' }
                        : { opacity: 0, transform: 'translateY(104%)' }
                    }
                    transition={{
                      duration: reduced ? 0.18 : 0.56,
                      delay: reduced ? 0 : idx * 0.08,
                      ease: EASE_OUT,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
          </div>

          <Reveal delay={0.14}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Magnetic strength={5}>
                <a href={WEB_APP_URL} className="l-btn l-btn-primary">
                  Buka Lontar Web
                </a>
              </Magnetic>
              <Magnetic strength={5}>
                <a
                  href={RELEASES_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="l-btn l-btn-outline"
                >
                  Unduh Rilis {version}
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="l-colophon">
        <Reveal className="l-wrap l-colophon-inner">
          <div className="l-colophon-meta">
            <strong>Lontar {version}</strong> disusun oleh Ahmad Zakky Nurfauzan (714250028) dan
            Izat Ibrahimovic Irawan (714250024) untuk Proyek 2 D4 Teknik Informatika ULBI Bandung
            2026. Lisensi GNU GPL-3.0, ditenagai CrootJS 0.0.28.
          </div>

          <nav className="l-colophon-links" aria-label="Tautan sumber daya dan legal">
            <a
              href={REPO_PAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="l-colophon-link"
            >
              GitHub CLI
            </a>
            <a
              href={MOBILE_REPO_PAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="l-colophon-link"
            >
              GitHub Android
            </a>
            <a href={WEB_APP_URL} className="l-colophon-link">
              Web Console
            </a>
            <a
              href={PRESENTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="l-colophon-link"
            >
              Presentasi
            </a>
            <button
              type="button"
              className="l-colophon-link"
              onClick={() => onOpenLegal('privacy')}
            >
              Privasi
            </button>
            <button
              type="button"
              className="l-colophon-link"
              onClick={() => onOpenLegal('terms')}
            >
              Lisensi
            </button>
            {onReplayIntro && (
              <button
                type="button"
                className="l-colophon-link"
                onClick={onReplayIntro}
              >
                Putar ulang intro
              </button>
            )}
          </nav>
        </Reveal>
      </footer>
    </>
  );
}
