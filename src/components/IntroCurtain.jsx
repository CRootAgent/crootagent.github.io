import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { EASE_DRAWER, EASE_OUT } from './Reveal';

export default function IntroCurtain({ open, onComplete }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return undefined;

    if (reduced) {
      const quick = window.setTimeout(onComplete, 180);
      return () => window.clearTimeout(quick);
    }

    const timer = window.setTimeout(onComplete, 1280);
    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        onComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, reduced, onComplete]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="l-intro-stage"
          role="presentation"
          aria-label="Pembukaan naskah Lontar"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.62 } }}
        >
          {/* Top Smoked Teakwood Kropak Cover */}
          <motion.div
            className="l-intro-half l-intro-top"
            initial={{ transform: 'translateY(0%)' }}
            exit={
              reduced
                ? { opacity: 0 }
                : { transform: 'translateY(-102%)' }
            }
            transition={{ duration: reduced ? 0.18 : 0.62, ease: EASE_DRAWER }}
          >
            <div className="l-intro-rivets" aria-hidden="true">
              <span />
              <span />
            </div>
          </motion.div>

          {/* Bottom Smoked Teakwood Kropak Cover */}
          <motion.div
            className="l-intro-half l-intro-bottom"
            initial={{ transform: 'translateY(0%)' }}
            exit={
              reduced
                ? { opacity: 0 }
                : { transform: 'translateY(102%)' }
            }
            transition={{ duration: reduced ? 0.18 : 0.62, ease: EASE_DRAWER }}
          >
            <div className="l-intro-rivets" aria-hidden="true">
              <span />
              <span />
            </div>
          </motion.div>

          {/* Horizontal Braided Seam Cord */}
          <motion.div
            className="l-intro-seam"
            initial={reduced ? { opacity: 0.6 } : { transform: 'scaleX(0)' }}
            animate={reduced ? { opacity: 1 } : { transform: 'scaleX(1)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: EASE_OUT }}
            aria-hidden="true"
          />

          {/* Centered Engraved Monogram & Wordmark */}
          <motion.div
            className="l-intro-emblem"
            initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'scale(0.94)' }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'scale(1)' }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, transform: 'scale(0.96) translateY(-10px)' }
            }
            transition={{ duration: 0.38, ease: EASE_OUT }}
          >
            <svg width="56" height="56" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <motion.rect
                x="3"
                y="4"
                width="26"
                height="24"
                rx="2"
                stroke="#E58B5B"
                strokeWidth="1.3"
                initial={{ pathLength: reduced ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
              />
              <motion.circle
                cx="7"
                cy="16"
                r="1.4"
                fill="#E58B5B"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.2 }}
              />
              <motion.circle
                cx="25"
                cy="16"
                r="1.4"
                fill="#E58B5B"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.2 }}
              />
              <motion.path
                d="M11 9.5h2.6v10.4h7.4v2.6H11V9.5z"
                fill="#F5ECE0"
                initial={{ opacity: 0, transform: 'translateX(-3px)' }}
                animate={{ opacity: 1, transform: 'translateX(0px)' }}
                transition={{ delay: 0.22, duration: 0.32, ease: EASE_OUT }}
              />
              <motion.path
                d="M18.2 10.5l4.2 3.5-4.2 3.5-1.5-1.6 2.3-1.9-2.3-1.9 1.5-1.6z"
                fill="#E58B5B"
                initial={{ opacity: 0, transform: 'translateX(-4px)' }}
                animate={{ opacity: 1, transform: 'translateX(0px)' }}
                transition={{ delay: 0.34, duration: 0.32, ease: EASE_OUT }}
              />
            </svg>

            <div className="l-intro-wordmark-mask">
              <motion.span
                className="l-intro-wordmark"
                initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(100%)' }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0%)' }}
                transition={{ delay: 0.24, duration: 0.44, ease: EASE_OUT }}
              >
                Lontar
              </motion.span>
            </div>

            <motion.span
              className="l-intro-sub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.48, duration: 0.32, ease: EASE_OUT }}
            >
              Naskah Kerja AI Lokal
            </motion.span>
          </motion.div>

          <button
            type="button"
            className="l-intro-skip"
            onClick={onComplete}
            aria-label="Lewati animasi pembuka"
          >
            Lewati
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
