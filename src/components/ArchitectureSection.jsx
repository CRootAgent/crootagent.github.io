import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ARCHITECTURE_STAGES } from '../data/lontar';

gsap.registerPlugin(ScrollTrigger);

export default function ArchitectureSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const steps = el.querySelectorAll('.pipeline-step');
      gsap.from(steps, {
        opacity: 0.45,
        y: 14,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 78%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="arsitektur" ref={sectionRef} className="band">
      <div className="container arch-split">
        <div className="arch-sticky">
          <h2>Satu binary Rust untuk inspeksi kode, riset web, dan grounding dokumen.</h2>
          <p>
            Semua sub-sistem di dalam Lontar berjalan lokal dari direktori kerja Anda tanpa bergantung pada daemon luar. Riwayat sesi dan indeks konteks tersimpan di SQLite agar mudah dilanjutkan antar sesi.
          </p>
        </div>

        <div className="pipeline-steps">
          {ARCHITECTURE_STAGES.map((item) => (
            <article key={item.step} className="pipeline-step">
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
