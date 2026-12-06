import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ECOSYSTEM_PLATFORMS, VERSION_COMPARISON_ROWS } from '../data/lontar';

gsap.registerPlugin(ScrollTrigger);

export default function ComparisonSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const cards = el.querySelectorAll('.platform-card');
      gsap.from(cards, {
        opacity: 0.25,
        y: 14,
        duration: 0.52,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'opacity,transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="versi" ref={sectionRef} className="band band-tinted" aria-labelledby="versi-heading">
      <div className="container">
        <div className="band-head">
          <div>
            <h2 id="versi-heading">Perbandingan Tiga Versi Lontar</h2>
            <p className="band-lead">
              Satu ekosistem tanpa login akun: atur API key di CLI atau Web, lalu salin paket{' '}
              <code>lontar1.</code> ber-PIN ke perangkat mana saja termasuk Android.
            </p>
          </div>
          <a href="#perintah" className="btn btn-secondary">
            Perintah Ekspor / Impor
          </a>
        </div>

        <div className="platform-cards-grid">
          {ECOSYSTEM_PLATFORMS.map((platform) => (
            <article key={platform.id} className="platform-card">
              <div className="platform-card-top">
                <h3>{platform.name}</h3>
                <span className="platform-tag">{platform.tag}</span>
              </div>
              <p className="platform-audience">{platform.audience}</p>
              <a
                href={platform.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                {platform.actionLabel}
              </a>
            </article>
          ))}
        </div>

        <div className="compare-panel">
          <div className="table-scroll">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">Aspek</th>
                  <th scope="col">Lontar CLI (Terminal)</th>
                  <th scope="col">Lontar Web (Browser)</th>
                  <th scope="col">Lontar Android (Mobile)</th>
                </tr>
              </thead>
              <tbody>
                {VERSION_COMPARISON_ROWS.map((row) => (
                  <tr key={row.aspect}>
                    <th scope="row" className="compare-aspect-cell">
                      {row.aspect}
                    </th>
                    <td data-label="Lontar CLI">{row.cli}</td>
                    <td data-label="Lontar Web">{row.web}</td>
                    <td data-label="Lontar Android">{row.android}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
