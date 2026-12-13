/* ============================================================================
   nebius.nixfred.com // Interactive Fred-Narrated Self-Driving Walkthrough
   - Pre-rendered ElevenLabs MP3 chapters (site/tour/chapters.json)
   - Synchronized smooth scroll, real UI button choreography & neon SVG arrow
   - On-screen ◀ Prev Chapter / Next Chapter ▶ + clickable 1..9 pills (no stop)
   - User-input interruption detector (mouse > 55px / wheel / click / key) ->
     sleek obsidian "Continue? or Quit" modal
   ============================================================================ */
(() => {
  'use strict';

  const state = {
    chapters: [],
    active: false,
    pausedByUser: false,
    idx: 0,
    audio: null,
    firedActions: new Set(),
    rafId: 0,
    graceUntil: 0,
    anchorMouse: null,
    programmatic: false,
  };

  // Inject overlay DOM (SVG neon arrow + spotlight ring + bottom chapter dock + Continue/Quit modal)
  function ensureOverlay() {
    if (document.getElementById('fred-tour-overlay')) return;
    const wrap = document.createElement('div');
    wrap.id = 'fred-tour-overlay';
    wrap.className = 'fred-tour-overlay';
    wrap.hidden = true;
    wrap.innerHTML = `
      <div id="fred-tour-ring" class="fred-tour-ring"></div>
      <svg id="fred-tour-svg" class="fred-tour-svg" aria-hidden="true">
        <defs>
          <marker id="ft-arrowhead" markerWidth="12" markerHeight="12" refX="9" refY="6" orient="auto">
            <path d="M1,1 L11,6 L1,11 L3.5,6 Z" fill="#a3e635"></path>
          </marker>
          <filter id="ft-glow">
            <feGaussianBlur stdDeviation="3.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <path id="ft-arrow-path" d="" fill="none" stroke="#a3e635" stroke-width="3.2" stroke-linecap="round" marker-end="url(#ft-arrowhead)" filter="url(#ft-glow)"></path>
      </svg>
      <div id="fred-tour-tag" class="fred-tour-tag"></div>

      <div id="fred-tour-dock" class="fred-tour-dock" role="region" aria-label="Fred Guided Walkthrough Controls">
        <div class="ft-dock-top">
          <div class="ft-voice-pill">
            <span class="ft-eq" aria-hidden="true"><i></i><i></i><i></i></span>
            <span id="ft-ch-meta">CHAPTER 1 / 9</span>
            <span class="ft-ch-title" id="ft-ch-title">Loading...</span>
          </div>
          <div class="ft-nav-arrows">
            <button type="button" class="ft-btn" id="ft-prev" title="Skip to Previous Chapter (without stopping)">&#9664; Prev Chapter</button>
            <div class="ft-dots" id="ft-dots"></div>
            <button type="button" class="ft-btn primary" id="ft-next" title="Skip to Next Chapter (without stopping)">Next Chapter &#9654;</button>
            <button type="button" class="ft-btn danger" id="ft-quit" title="Exit Walkthrough">&#10005; Quit</button>
          </div>
        </div>
        <div class="ft-progress-track"><div class="ft-progress-fill" id="ft-progress-fill"></div></div>
        <div class="ft-caption" id="ft-caption"></div>
      </div>

      <div id="fred-tour-modal" class="fred-tour-modal" hidden role="dialog" aria-modal="true" aria-labelledby="ft-modal-title">
        <div class="ft-modal-card">
          <div class="ft-modal-kicker">WALKTHROUGH PAUSED // YOU TOOK THE WHEEL</div>
          <h3 id="ft-modal-title" class="ft-modal-title">Continue Fred's Walkthrough?</h3>
          <p class="ft-modal-desc" id="ft-modal-desc">
            You moved the mouse or pressed a key. Want to keep exploring on your own, or should Fred resume from right here?
          </p>
          <div class="ft-modal-actions">
            <button type="button" class="ft-btn primary lg" id="ft-modal-continue">&#9654; Continue Tour</button>
            <button type="button" class="ft-btn danger lg" id="ft-modal-quit">&#10005; Quit &amp; Explore Free</button>
          </div>
          <div class="ft-modal-hint">Tip: Use the &#9664; Prev / Next &#9654; chapter arrows anytime to jump chapters without pausing.</div>
        </div>
      </div>
    `;
    document.body.appendChild(wrap);

    document.getElementById('ft-prev').addEventListener('click', (e) => {
      e.stopPropagation();
      jumpChapter(Math.max(0, state.idx - 1));
    });
    document.getElementById('ft-next').addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.idx < state.chapters.length - 1) jumpChapter(state.idx + 1);
      else stopTour();
    });
    document.getElementById('ft-quit').addEventListener('click', (e) => {
      e.stopPropagation();
      stopTour();
    });
    document.getElementById('ft-modal-continue').addEventListener('click', (e) => {
      e.stopPropagation();
      resumeTour();
    });
    document.getElementById('ft-modal-quit').addEventListener('click', (e) => {
      e.stopPropagation();
      stopTour();
    });
  }

  function renderDots() {
    const box = document.getElementById('ft-dots');
    if (!box) return;
    box.innerHTML = '';
    state.chapters.forEach((ch, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `ft-dot${i === state.idx ? ' active' : i < state.idx ? ' done' : ''}`;
      b.textContent = String(ch.id);
      b.title = `Chapter ${ch.id}: ${ch.title}`;
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        jumpChapter(i);
      });
      box.appendChild(b);
    });
  }

  function runProgrammaticClick(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    state.programmatic = true;
    try { el.click(); } finally {
      setTimeout(() => { state.programmatic = false; }, 120);
    }
  }

  function positionArrowAndRing() {
    if (!state.active) return;
    const ch = state.chapters[state.idx];
    const target = ch ? document.querySelector(ch.target) : null;
    const ring = document.getElementById('fred-tour-ring');
    const path = document.getElementById('ft-arrow-path');
    const tag = document.getElementById('fred-tour-tag');

    if (target && ring && path && tag) {
      const r = target.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const pad = 6;
      const rx = Math.max(8, r.left - pad);
      const ry = Math.max(76, r.top - pad);
      const rw = Math.min(vw - rx - 8, r.width + pad * 2);
      const rh = Math.min(vh - ry - 130, r.height + pad * 2);

      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      ring.style.width = `${Math.max(40, rw)}px`;
      ring.style.height = `${Math.max(40, rh)}px`;
      ring.style.opacity = '1';

      // Curved neon arrow originating from top-right or top-left of viewport toward target
      const endX = Math.min(vw - 40, Math.max(40, rx + Math.min(rw * 0.28, 180)));
      const endY = Math.min(vh - 150, Math.max(96, ry + 14));
      const fromRight = endX < vw * 0.52;
      const startX = fromRight ? Math.min(vw - 230, endX + 190) : Math.max(220, endX - 190);
      const startY = Math.max(92, endY - 58);
      const ctrlX = (startX + endX) * 0.5;
      const ctrlY = Math.max(82, startY - 32);

      path.setAttribute('d', `M ${startX} ${startY} Q ${ctrlX} ${ctrlY} ${endX} ${endY}`);
      tag.textContent = ch.arrowLabel || ch.title.toUpperCase();
      tag.style.left = `${Math.max(14, Math.min(vw - 260, startX - 95))}px`;
      tag.style.top = `${Math.max(80, startY - 30)}px`;
      tag.style.opacity = '1';
    }

    // Check timed actions & progress bar
    if (state.audio && !state.audio.paused && ch) {
      const cur = state.audio.currentTime || 0;
      const dur = state.audio.duration || ch.durationSec || 25;
      const pct = Math.min(100, (cur / Math.max(1, dur)) * 100);
      const fill = document.getElementById('ft-progress-fill');
      if (fill) fill.style.width = `${pct.toFixed(1)}%`;

      (ch.actions || []).forEach((act, aIdx) => {
        if (cur >= act.atSec && !state.firedActions.has(aIdx)) {
          state.firedActions.add(aIdx);
          if (act.click) runProgrammaticClick(act.click);
        }
      });
    }

    state.rafId = requestAnimationFrame(positionArrowAndRing);
  }

  function setGrace(ms = 1400) {
    state.graceUntil = Date.now() + ms;
    state.anchorMouse = null;
  }

  function jumpChapter(newIdx) {
    if (!state.chapters.length) return;
    state.idx = Math.max(0, Math.min(state.chapters.length - 1, newIdx));
    state.pausedByUser = false;
    state.firedActions.clear();
    setGrace(1600);

    const modal = document.getElementById('fred-tour-modal');
    if (modal) modal.hidden = true;

    const ch = state.chapters[state.idx];
    document.getElementById('ft-ch-meta').textContent = `CHAPTER ${ch.id} / ${state.chapters.length}`;
    document.getElementById('ft-ch-title').textContent = ch.title;
    document.getElementById('ft-caption').textContent = ch.text;
    document.getElementById('ft-prev').disabled = state.idx === 0;
    document.getElementById('ft-next').innerHTML = state.idx === state.chapters.length - 1 ? 'Finish &#10003;' : 'Next Chapter &#9654;';
    renderDots();

    // Smooth scroll to chapter section without triggering manual-scroll interruption
    const sec = document.querySelector(ch.section || ch.target);
    if (sec) {
      state.programmatic = true;
      sec.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => { state.programmatic = false; }, 950);
    }

    // Play chapter MP3
    if (state.audio) {
      state.audio.pause();
      state.audio.onended = null;
    }
    const audio = new Audio(`${ch.audio}?v=20261212-12`);
    audio.preload = 'auto';
    audio.onended = () => {
      if (!state.active || state.pausedByUser) return;
      if (state.idx < state.chapters.length - 1) {
        jumpChapter(state.idx + 1);
      } else {
        stopTour();
      }
    };
    state.audio = audio;
    audio.play().catch(() => {
      // Browser blocked autoplay or headless Chromium without audio device: keep visual tour alive
    });
  }

  function triggerPauseModal(reason) {
    if (!state.active || state.pausedByUser || state.programmatic) return;
    if (Date.now() < state.graceUntil) return;
    state.pausedByUser = true;
    if (state.audio) state.audio.pause();
    const ch = state.chapters[state.idx];
    const desc = document.getElementById('ft-modal-desc');
    if (desc && ch) {
      desc.textContent = `You ${reason} during Chapter ${ch.id} (${ch.title}). Want to keep exploring on your own, or should Fred keep driving from right here?`;
    }
    document.getElementById('fred-tour-modal').hidden = false;
  }

  function resumeTour() {
    if (!state.active) return;
    state.pausedByUser = false;
    setGrace(1200);
    document.getElementById('fred-tour-modal').hidden = true;
    if (state.audio) state.audio.play().catch(() => {});
  }

  function stopTour() {
    state.active = false;
    state.pausedByUser = false;
    if (state.audio) {
      state.audio.pause();
      state.audio.onended = null;
      state.audio = null;
    }
    cancelAnimationFrame(state.rafId);
    const ov = document.getElementById('fred-tour-overlay');
    if (ov) ov.hidden = true;
    const modal = document.getElementById('fred-tour-modal');
    if (modal) modal.hidden = true;
    detachListeners();
  }

  function isInsideTourUi(target) {
    return Boolean(target && target.closest && (target.closest('#fred-tour-dock') || target.closest('#fred-tour-modal')));
  }

  function onMouseMove(e) {
    if (!state.active || state.pausedByUser || Date.now() < state.graceUntil) return;
    if (isInsideTourUi(e.target)) { state.anchorMouse = null; return; }
    if (!state.anchorMouse) {
      state.anchorMouse = { x: e.clientX, y: e.clientY };
      return;
    }
    const dist = Math.hypot(e.clientX - state.anchorMouse.x, e.clientY - state.anchorMouse.y);
    if (dist > 55) triggerPauseModal('moved the mouse');
  }

  function onWheel(e) {
    if (!state.active || state.pausedByUser || state.programmatic || Date.now() < state.graceUntil) return;
    if (isInsideTourUi(e.target)) return;
    triggerPauseModal('scrolled the page');
  }

  function onClick(e) {
    if (!state.active || state.pausedByUser || state.programmatic || Date.now() < state.graceUntil) return;
    if (isInsideTourUi(e.target)) return;
    triggerPauseModal('clicked the page');
  }

  function onKeyDown(e) {
    if (!state.active) return;
    if (state.pausedByUser) {
      if (e.key === 'Escape') stopTour();
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); resumeTour(); }
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (state.idx < state.chapters.length - 1) jumpChapter(state.idx + 1);
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      jumpChapter(Math.max(0, state.idx - 1));
      return;
    }
    triggerPauseModal(`pressed "${e.key}"`);
  }

  function attachListeners() {
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('click', onClick, true);
    window.addEventListener('keydown', onKeyDown);
  }

  function detachListeners() {
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('click', onClick, true);
    window.removeEventListener('keydown', onKeyDown);
  }

  async function startTour() {
    ensureOverlay();
    if (!state.chapters.length) {
      const res = await fetch('tour/chapters.json?v=20261212-11');
      const data = await res.json();
      state.chapters = data.chapters || [];
    }
    state.active = true;
    state.pausedByUser = false;
    document.getElementById('fred-tour-overlay').hidden = false;
    attachListeners();
    jumpChapter(0);
    cancelAnimationFrame(state.rafId);
    positionArrowAndRing();
  }

  document.querySelectorAll('[data-start-fred-tour]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      startTour();
    });
  });

  window.FredGuidedTour = { start: startTour, stop: stopTour, jump: jumpChapter, pause: triggerPauseModal, resume: resumeTour };
})();
