import { motion, useReducedMotion } from 'motion/react';
import { smoothScrollTo } from '../lib/smoothScroll';
import { SPRING_TAB } from './Reveal';

const RAIL_SECTIONS = [
  { id: 'top', numeral: 'I', label: 'Beranda' },
  { id: 'uji', numeral: 'II', label: 'Pengujian' },
  { id: 'arsitektur', numeral: 'III', label: 'Arsitektur' },
  { id: 'ekosistem', numeral: 'IV', label: 'Ekosistem' },
  { id: 'privasi', numeral: 'V', label: 'Privasi' },
  { id: 'pasang', numeral: 'VI', label: 'Pasang' },
];

export default function SectionRail({ activeSection }) {
  const reduced = useReducedMotion();

  return (
    <nav className="l-section-rail" aria-label="Peta cepat bagian halaman">
      {RAIL_SECTIONS.map((sec) => {
        const active = activeSection === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            className={`l-rail-dot ${active ? 'is-active' : ''}`}
            aria-label={`Lompat ke bagian ${sec.label}`}
            aria-current={active ? 'location' : undefined}
            title={sec.label}
            onClick={() => smoothScrollTo(sec.id === 'top' ? 0 : `#${sec.id}`, -64)}
          >
            <span className="l-rail-num">{sec.numeral}</span>
            <span className="l-rail-hole" aria-hidden="true">
              {active && (
                <motion.span
                  layoutId="section-rail-bead"
                  className="l-rail-bead"
                  transition={reduced ? { duration: 0.14 } : SPRING_TAB}
                />
              )}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
