import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { ECOSYSTEM_LEDGER } from '../data/lontar';
import Reveal, { EASE_OUT, SPRING_TAB } from './Reveal';

const MOBILE_PLATFORMS = [
  { id: 'cli', label: 'CLI Rust' },
  { id: 'web', label: 'Web Console' },
  { id: 'android', label: 'Android' },
];

export default function PlatformLedger() {
  const [mobilePlatform, setMobilePlatform] = useState('cli');
  const [hoverCol, setHoverCol] = useState(null);
  const reduced = useReducedMotion();
  const ledgerRef = useRef(null);
  const ledgerInView = useInView(ledgerRef, { once: true, amount: 0.15 });

  const handlePlatformKey = (e, idx) => {
    let next = null;
    if (e.key === 'ArrowRight') next = (idx + 1) % MOBILE_PLATFORMS.length;
    else if (e.key === 'ArrowLeft')
      next = (idx - 1 + MOBILE_PLATFORMS.length) % MOBILE_PLATFORMS.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = MOBILE_PLATFORMS.length - 1;
    if (next !== null) {
      e.preventDefault();
      setMobilePlatform(MOBILE_PLATFORMS[next].id);
      document.getElementById(`ledger-tab-${MOBILE_PLATFORMS[next].id}`)?.focus();
    }
  };

  return (
    <section id="ekosistem" className="l-section l-section-bordered">
      <div className="l-wrap">
        <Reveal className="l-section-head">
          <p className="l-section-kicker">Pembagian peran yang jelas</p>
          <h2 className="l-h2">Tiga wujud, satu protokol pertukaran kunci.</h2>
          <p className="l-section-lead">
            Setiap platform memegang porsi kerja yang paling masuk akal untuk perangkatnya, lengkap
            dengan batasan yang kami nyatakan secara terbuka.
          </p>
        </Reveal>

        <div className="l-ledger-desktop" ref={ledgerRef} onMouseLeave={() => setHoverCol(null)}>
          <motion.div
            className="l-ink-rule"
            aria-hidden="true"
            initial={{ transform: 'scaleX(0)' }}
            animate={ledgerInView || reduced ? { transform: 'scaleX(1)' } : { transform: 'scaleX(0)' }}
            transition={{ duration: reduced ? 0.16 : 0.72, ease: EASE_OUT }}
          />
          <table className="l-ledger-table">
            <thead>
              <tr>
                <th scope="col">Aspek</th>
                <th
                  scope="col"
                  className={hoverCol === 'cli' ? 'l-col-lit' : ''}
                  onMouseEnter={() => setHoverCol('cli')}
                >
                  Lontar CLI (Rust)
                </th>
                <th
                  scope="col"
                  className={hoverCol === 'web' ? 'l-col-lit' : ''}
                  onMouseEnter={() => setHoverCol('web')}
                >
                  Lontar Web (CrootJS)
                </th>
                <th
                  scope="col"
                  className={hoverCol === 'android' ? 'l-col-lit' : ''}
                  onMouseEnter={() => setHoverCol('android')}
                >
                  Lontar Android (Kotlin)
                </th>
              </tr>
            </thead>
            <tbody>
              {ECOSYSTEM_LEDGER.map((row, idx) => (
                <motion.tr
                  key={row.aspect}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(12px)' }}
                  whileInView={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: reduced ? 0.16 : 0.44,
                    delay: reduced ? 0 : idx * 0.06,
                    ease: EASE_OUT,
                  }}
                >
                  <th scope="row">{row.aspect}</th>
                  <td
                    className={hoverCol === 'cli' ? 'l-col-lit' : ''}
                    onMouseEnter={() => setHoverCol('cli')}
                  >
                    {row.cli}
                  </td>
                  <td
                    className={hoverCol === 'web' ? 'l-col-lit' : ''}
                    onMouseEnter={() => setHoverCol('web')}
                  >
                    {row.web}
                  </td>
                  <td
                    className={hoverCol === 'android' ? 'l-col-lit' : ''}
                    onMouseEnter={() => setHoverCol('android')}
                  >
                    {row.android}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
          <motion.div
            className="l-ink-rule"
            aria-hidden="true"
            initial={{ transform: 'scaleX(0)' }}
            animate={ledgerInView || reduced ? { transform: 'scaleX(1)' } : { transform: 'scaleX(0)' }}
            transition={{ duration: reduced ? 0.16 : 0.72, delay: 0.12, ease: EASE_OUT }}
          />
        </div>

        <div className="l-ledger-mobile">
          <div className="l-ledger-tabs" role="tablist" aria-label="Pilih platform untuk melihat spesifikasi">
            {MOBILE_PLATFORMS.map((p, idx) => {
              const isActive = mobilePlatform === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  id={`ledger-tab-${p.id}`}
                  aria-selected={isActive}
                  aria-controls="ledger-mobile-panel"
                  tabIndex={isActive ? 0 : -1}
                  className={`l-ledger-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setMobilePlatform(p.id)}
                  onKeyDown={(e) => handlePlatformKey(e, idx)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="ledger-mobile-pill"
                      className="l-tab-pill-bg"
                      aria-hidden="true"
                      transition={reduced ? { duration: 0.14 } : SPRING_TAB}
                    />
                  )}
                  <span className="l-tab-label">{p.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.dl
              key={mobilePlatform}
              id="ledger-mobile-panel"
              role="tabpanel"
              aria-labelledby={`ledger-tab-${mobilePlatform}`}
              className="l-ledger-dl"
              initial={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
              animate={reduced ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, transform: 'translateY(-4px)' }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
            >
              {ECOSYSTEM_LEDGER.map((row) => (
                <div key={row.aspect}>
                  <dt>{row.aspect}</dt>
                  <dd>{row[mobilePlatform]}</dd>
                </div>
              ))}
            </motion.dl>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
