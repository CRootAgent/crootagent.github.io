import { useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Reveal, { EASE_OUT } from './Reveal';

gsap.registerPlugin(ScrollTrigger);

const ZERO_PROOFS = [
  { label: 'Catatan percakapan atau berkas tersimpan di server pengembang', tag: '0 byte' },
  { label: 'Cookie pelacak, analitik pihak ketiga, atau pendaftaran akun', tag: 'Tidak ada' },
  { label: 'Kerentanan dependensi tercatat pada cargo audit dan npm audit', tag: '0 CVE' },
  { label: 'Kasus uji otomatis lulus lintas repositori (107 Rust, 31 Web, 35 Android)', tag: '173 / 173' },
];

export default function PrivacyMonolith({ onOpenLegal }) {
  const sectionRef = useRef(null);
  const zeroRef = useRef(null);
  const ringRef = useRef(null);
  const listRef = useRef(null);
  const listInView = useInView(listRef, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (zeroRef.current) {
        gsap.fromTo(
          zeroRef.current,
          { y: 38, scale: 0.86, rotate: -3 },
          {
            y: -30,
            scale: 1.07,
            rotate: 2,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      }
      if (ringRef.current) {
        const len = ringRef.current.getTotalLength();
        gsap.set(ringRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(ringRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'center 42%',
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="privasi" className="l-section l-section-bordered" ref={sectionRef}>
      <div className="l-wrap l-privacy-grid">
        <div className="l-zero-stage" aria-hidden="true">
          <svg className="l-zero-halo" viewBox="0 0 220 220" width="220" height="220" fill="none">
            <circle
              cx="110"
              cy="110"
              r="98"
              stroke="var(--border)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <circle
              ref={ringRef}
              cx="110"
              cy="110"
              r="98"
              stroke="var(--accent)"
              strokeWidth="2"
              transform="rotate(-90 110 110)"
            />
          </svg>
          <div className="l-giant-zero tabular" ref={zeroRef}>
            0
          </div>
        </div>

        <div>
          <Reveal>
            <p className="l-section-kicker">Arsitektur tanpa server pusat</p>
            <h2 className="l-h2">Nol server perantara. Nol akun wajib.</h2>
            <p className="l-section-lead">
              Prompt, dokumen rujukan, dan kunci API Anda tidak pernah singgah di server milik kami.
              Lontar terhubung langsung dari perangkat Anda ke penyedia API pilihan Anda, atau tetap
              tinggal di mesin Anda sendiri ketika diarahkan ke Ollama lokal.
            </p>
          </Reveal>

          <ul className="l-zero-list" ref={listRef}>
            {ZERO_PROOFS.map((item, idx) => (
              <motion.li
                key={item.label}
                initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(12px)' }}
                animate={
                  listInView || reduced
                    ? reduced
                      ? { opacity: 1 }
                      : { opacity: 1, transform: 'translateY(0px)' }
                    : { opacity: 0, transform: 'translateY(12px)' }
                }
                transition={{
                  duration: reduced ? 0.16 : 0.42,
                  delay: reduced ? 0 : idx * 0.065,
                  ease: EASE_OUT,
                }}
              >
                <span>{item.label}</span>
                <span
                  className="l-zero-tag tabular"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <motion.path
                      d="M3 8.5L6.5 12L13 4.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: reduced ? 1 : 0 }}
                      animate={listInView || reduced ? { pathLength: 1 } : { pathLength: 0 }}
                      transition={{
                        duration: reduced ? 0.12 : 0.36,
                        delay: reduced ? 0 : 0.1 + idx * 0.065,
                        ease: EASE_OUT,
                      }}
                    />
                  </svg>
                  {item.tag}
                </span>
              </motion.li>
            ))}
          </ul>

          <Reveal delay={0.18} className="l-privacy-actions">
            <button
              type="button"
              className="l-text-btn"
              onClick={() => onOpenLegal('privacy')}
            >
              Baca kebijakan privasi lengkap
            </button>
            <button
              type="button"
              className="l-text-btn"
              onClick={() => onOpenLegal('details')}
            >
              Cara menghapus seluruh data lokal
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
