import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HORIZONTAL_WORKFLOW_CARDS } from '../data/lontar';

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalShowcaseSection() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1021px) and (prefers-reduced-motion: no-preference)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(480, getScrollAmount())}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
            }
            const idx = Math.min(
              HORIZONTAL_WORKFLOW_CARDS.length - 1,
              Math.floor(self.progress * HORIZONTAL_WORKFLOW_CARDS.length)
            );
            setActiveCard(idx);
          },
        },
      });

      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const handleManualStep = (delta) => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const nextIdx = Math.max(
      0,
      Math.min(HORIZONTAL_WORKFLOW_CARDS.length - 1, activeCard + delta)
    );
    setActiveCard(nextIdx);
    const cardEl = track.children[nextIdx];
    if (cardEl && typeof viewport.scrollTo === 'function' && window.innerWidth <= 1020) {
      viewport.scrollTo({ left: cardEl.offsetLeft - 16, behavior: 'smooth' });
    } else if (cardEl) {
      cardEl.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
  };

  return (
    <section
      id="alur"
      ref={sectionRef}
      className="band hscroll-section"
      aria-labelledby="hscroll-heading"
    >
      <div className="container hscroll-header">
        <div>
          <h2 id="hscroll-heading">Alur Kerja Nyata Lintas Perangkat</h2>
          <p className="band-lead">
            Gulir ke bawah untuk menelusuri alur horizontal dari CLI terminal hingga Web dan Android.
          </p>
        </div>

        <div className="hscroll-nav-controls">
          <span className="mono-counter tabular">
            0{activeCard + 1} / 0{HORIZONTAL_WORKFLOW_CARDS.length}
          </span>
          <button
            type="button"
            className="btn btn-ghost"
            aria-label="Kartu alur sebelumnya"
            onClick={() => handleManualStep(-1)}
          >
            &larr;
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            aria-label="Kartu alur berikutnya"
            onClick={() => handleManualStep(1)}
          >
            &rarr;
          </button>
        </div>
      </div>

      <div ref={viewportRef} className="hscroll-viewport" tabIndex={0} aria-label="Galeri horizontal alur Lontar">
        <div ref={trackRef} className="hscroll-track">
          {HORIZONTAL_WORKFLOW_CARDS.map((card, idx) => (
            <article
              key={card.step}
              className={`hscroll-card ${idx === activeCard ? 'is-focused' : ''}`}
            >
              <div className="hscroll-card-top">
                <span className="step-idx tabular">{card.step}</span>
                <span className="hscroll-tag">{card.tag}</span>
              </div>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
              <span className="hscroll-metric mono-sm">{card.metric}</span>
            </article>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="hscroll-progress-track" aria-hidden="true">
          <div ref={progressBarRef} className="hscroll-progress-fill" />
        </div>
      </div>
    </section>
  );
}
