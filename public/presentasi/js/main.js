// Presentasi Spasial 3D Lontar v3.1 (CRootAgent)
// Engine: crootss (https://crootss.if.co.id)

import { croot } from 'https://cdn.jsdelivr.net/gh/crootss/crootss@v0.4.0/croot.min.js';

document.addEventListener('DOMContentLoaded', () => {
  const viewport = document.querySelector('.croot-viewport');
  if (!viewport) return;

  const deck = croot(viewport, {
    fit: 0.86,
    pullback: 0.75,
    hash: true,
    keyboard: true,
    touch: true,
  });

  const counterEl = document.getElementById('hud-counter');
  const btnPrev = document.getElementById('hud-prev');
  const btnNext = document.getElementById('hud-next');
  const btnOverview = document.getElementById('hud-overview');
  const btnTheme = document.getElementById('hud-theme');

  const totalSteps = deck.steps.length || 9;

  function syncHudState() {
    if (counterEl) {
      counterEl.textContent = deck.isOverview
        ? 'Peta'
        : `${Math.max(1, deck.index + 1)} / ${totalSteps}`;
    }
    if (btnOverview) {
      btnOverview.classList.toggle('is-active', deck.isOverview);
      btnOverview.setAttribute('aria-pressed', String(deck.isOverview));
    }
  }

  syncHudState();

  if (btnPrev) btnPrev.addEventListener('click', () => deck.prev());
  if (btnNext) btnNext.addEventListener('click', () => deck.next());
  if (btnOverview) btnOverview.addEventListener('click', () => deck.overview());

  const savedTheme = localStorage.getItem('lontar_deck_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    document.documentElement.dataset.theme = savedTheme;
  }

  if (btnTheme) {
    const syncThemeLabel = () => {
      const cur = document.documentElement.dataset.theme || 'dark';
      btnTheme.textContent = cur === 'light' ? 'Gelap' : 'Terang';
    };
    syncThemeLabel();
    btnTheme.addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme || 'dark';
      const next = cur === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('lontar_deck_theme', next);
      } catch {
        // Ignore storage errors
      }
      syncThemeLabel();
    });
  }

  viewport.addEventListener('croot:enter', () => {
    syncHudState();
  });

  viewport.addEventListener('croot:overview', () => {
    syncHudState();
  });
});
