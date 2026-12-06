import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ARCHITECTURE_STAGES } from '../data/lontar';

gsap.registerPlugin(ScrollTrigger);

export default function ArchitectureSection() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const sticky = stickyRef.current;
    if (!section || !container || !sticky) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1021px) and (prefers-reduced-motion: no-preference)', () => {
      const steps = Array.from(container.querySelectorAll('.pipeline-step'));

      // Pinned left summary column while user scrolls through the 4 architectural pillars
      ScrollTrigger.create({
        trigger: container,
        start: 'top 96px',
        end: () => `+=${Math.max(120, container.offsetHeight - sticky.offsetHeight)}`,
        pin: sticky,
        pinSpacing: false,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const next = Math.min(
            steps.length - 1,
            Math.max(0, Math.floor(self.progress * steps.length))
          );
          setActiveStepIdx(next);
        },
      });

      gsap.from(steps, {
        opacity: 0.25,
        y: 16,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: container,
          start: 'top 84%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="arsitektur" ref={sectionRef} className="band band-pinned">
      <div ref={containerRef} className="container arch-split">
        <div ref={stickyRef} className="arch-sticky">
          <span className="pin-badge tabular">
            Pinned Arsitektur · 0{activeStepIdx + 1} / 0{ARCHITECTURE_STAGES.length}
          </span>
          <h2>Satu binary Rust untuk inspeksi kode, riset web, dan grounding dokumen.</h2>
          <p>
            Semua sub-sistem di dalam Lontar berjalan lokal dari direktori kerja Anda tanpa bergantung pada daemon luar. Riwayat sesi dan indeks konteks tersimpan di SQLite agar mudah dilanjutkan antar sesi.
          </p>
          <div className="pin-step-dots" aria-hidden="true">
            {ARCHITECTURE_STAGES.map((st, idx) => (
              <span
                key={st.step}
                className={`pin-step-pill ${idx === activeStepIdx ? 'active' : ''}`}
              >
                {st.step}
              </span>
            ))}
          </div>
        </div>

        <div className="pipeline-steps">
          {ARCHITECTURE_STAGES.map((item, idx) => (
            <article
              key={item.step}
              className={`pipeline-step ${idx === activeStepIdx ? 'is-active' : ''}`}
            >
              <span className="step-idx tabular">{item.step}</span>
              <div className="step-content">
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                {item.tools.length > 0 && (
                  <div className="tool-chips" aria-label="Daftar 12 tool bawaan Lontar">
                    {item.tools.map((toolName) => (
                      <code key={toolName} className="tool-chip">
                        {toolName}
                      </code>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
