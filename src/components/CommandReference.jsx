import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CLI_REFERENCES, FAQ_ITEMS } from '../data/lontar';

export default function CommandReference({ onCopyCommand }) {
  const [copiedCmd, setCopiedCmd] = useState(null);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const handleCopy = async (cmd) => {
    const ok = await onCopyCommand(cmd, `Perintah "${cmd}" tersalin`);
    if (ok) {
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd(null), 1600);
    }
  };

  return (
    <>
      <section id="perintah" className="band">
        <div className="container">
          <motion.div
            className="band-head"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h2>Referensi Perintah Harian</h2>
              <p className="band-lead">
                Perintah terminal dan slash command di dalam TUI yang siap disalin langsung.
              </p>
            </div>
          </motion.div>

          <div className="synopsis-list">
            {CLI_REFERENCES.map((item, idx) => (
              <motion.div
                key={item.cmd}
                className="synopsis-row"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.44,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <code className="synopsis-cmd">{item.cmd}</code>
                <span className="synopsis-desc">{item.desc}</span>
                <motion.button
                  type="button"
                  className="btn btn-ghost"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                  onClick={() => handleCopy(item.cmd)}
                >
                  {copiedCmd === item.cmd ? 'Tersalin' : 'Salin'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-tinted" aria-labelledby="faq-heading">
        <div className="container">
          <motion.div
            className="band-head"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>
              <h2 id="faq-heading">Pertanyaan Teknis</h2>
              <p className="band-lead">
                Hal praktis seputar runtime, provider API kustom, dan arsitektur halaman ini.
              </p>
            </div>
          </motion.div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <motion.span
                      className="mono"
                      aria-hidden="true"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {isOpen ? '−' : '+'}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        style={{ overflow: 'hidden' }}
                        initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="faq-answer">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
