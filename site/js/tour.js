/* ============================================================================
   nebius.nixfred.com // Production Fred-Narrated Interactive Walkthrough Engine
   - Custom easeInOutCubic smooth scroll (NEVER cuts off hero/graphics under header)
   - Cinema vignette spotlight + spring-interpolated neon ring
   - Curved animated SVG arrow with traveling plasma dashes
   - Multi-beat themed Idea Bubbles (lime / cyan / amber / violet / red) synced to
     Fred's ElevenLabs eleven_v4 @ 192kbps chapters
   - On-screen ◀ Prev / 1..9 / Next ▶ skip controls (no stop)
   - Frosted obsidian "Continue? or Quit" modal on user interruption
   ============================================================================ */
(() => {
  'use strict';

  const THEME_COLORS = {
    lime:   { hex: '#a3e635', glow: 'rgba(163, 230, 53, 0.42)', bg: 'rgba(10, 22, 14, 0.95)' },
    cyan:   { hex: '#38bdf8', glow: 'rgba(56, 189, 248, 0.42)', bg: 'rgba(7, 19, 32, 0.95)' },
    amber:  { hex: '#ffb347', glow: 'rgba(255, 179, 71, 0.42)', bg: 'rgba(28, 18, 7, 0.95)' },
    violet: { hex: '#c084fc', glow: 'rgba(192, 132, 252, 0.45)', bg: 'rgba(20, 11, 34, 0.95)' },
    red:    { hex: '#f87171', glow: 'rgba(248, 113, 113, 0.48)', bg: 'rgba(34, 9, 13, 0.95)' },
  };

  const state = {
    chapters: [],
    active: false,
    pausedByUser: false,
    idx: 0,
    beatIdx: 0,
    audio: null,
    firedBeats: new Set(),
    rafId: 0,
    scrollRafId: 0,
    graceUntil: 0,
    anchorMouse: null,
    programmatic: false,
    ringRect: null, // smooth spring-lerped spotlight rect
  };

  function headerHeight() {
    const h = document.querySelector('header.hud-header');
    return h ? Math.ceil(h.getBoundingClientRect().height) : 78;
  }

  // Custom easeInOutCubic smooth scroll that ALWAYS frames the full graphic below the sticky header
  function smoothScrollTo(destY, durationMs = 820) {
    cancelAnimationFrame(state.scrollRafId);
    const startY = window.scrollY;
    const clampedDest = Math.max(0, Math.min(destY, document.documentElement.scrollHeight - window.innerHeight));
    const delta = clampedDest - startY;
    if (Math.abs(delta) < 4) return;

    state.programmatic = true;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / durationMs);
      const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo(0, startY + delta * ease);
      if (p < 1) {
        state.scrollRafId = requestAnimationFrame(step);
      } else {
        setTimeout(() => { state.programmatic = false; }, 160);
      }
    };
    state.scrollRafId = requestAnimationFrame(step);
  }

  function scrollToElement(selector, forceTop = false) {
    if (forceTop) {
      smoothScrollTo(0, 750);
      return;
    }
    const el = document.querySelector(selector);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const hdr = headerHeight() + 18;
    const dockH = 118;
    const availH = window.innerHeight - hdr - dockH;
    let targetY = window.scrollY + r.top - hdr;
    // If element fits comfortably inside the safe viewport band, center it gently inside that band
    if (r.height < availH - 20) {
      targetY = window.scrollY + r.top - hdr - (availH - r.height) * 0.35;
    }
    smoothScrollTo(targetY, 850);
  }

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
            <path id="ft-arrowhead-path" d="M1,1 L11,6 L1,11 L3.5,6 Z" fill="#a3e635"></path>
          </marker>
          <filter id="ft-glow">
            <feGaussianBlur stdDeviation="3.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <path id="ft-arrow-glow" d="" fill="none" stroke="#a3e635" stroke-width="5" stroke-opacity="0.22" stroke-linecap="round"></path>
        <path id="ft-arrow-path" class="ft-arrow-dash" d="" fill="none" stroke="#a3e635" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ft-arrowhead)" filter="url(#ft-glow)"></path>
      </svg>

      <div id="fred-tour-bubble" class="fred-tour-bubble">
        <div class="ft-bubble-kicker" id="ft-bubble-kicker">CUSTOMER ZERO</div>
        <div class="ft-bubble-title" id="ft-bubble-title">Loading...</div>
        <div class="ft-bubble-note" id="ft-bubble-note"></div>
      </div>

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
            You moved the mouse or pressed a key. Want to keep exploring on your own, or should Fred keep driving from right here?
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
      setTimeout(() => { state.programmatic = false; }, 140);
    }
  }

  function applyBeatVisual(beat) {
    const pal = THEME_COLORS[beat.theme] || THEME_COLORS.lime;
    const ring = document.getElementById('fred-tour-ring');
    const arrowPath = document.getElementById('ft-arrow-path');
    const arrowGlow = document.getElementById('ft-arrow-glow');
    const arrowHead = document.getElementById('ft-arrowhead-path');
    const bubble = document.getElementById('fred-tour-bubble');

    if (ring) {
      ring.style.borderColor = pal.hex;
      ring.style.boxShadow = `0 0 0 9999px rgba(2, 5, 14, 0.54), 0 0 28px ${pal.glow}`;
    }
    if (arrowPath) arrowPath.setAttribute('stroke', pal.hex);
    if (arrowGlow) arrowGlow.setAttribute('stroke', pal.hex);
    if (arrowHead) arrowHead.setAttribute('fill', pal.hex);
    if (bubble) {
      bubble.style.borderColor = pal.hex;
      bubble.style.background = pal.bg;
      bubble.style.boxShadow = `0 16px 40px rgba(0,0,0,0.75), 0 0 24px ${pal.glow}`;
      bubble.classList.remove('pop');
      void bubble.offsetWidth;
      bubble.classList.add('pop');
    }
    const kEl = document.getElementById('ft-bubble-kicker');
    const tEl = document.getElementById('ft-bubble-title');
    const nEl = document.getElementById('ft-bubble-note');
    if (kEl) { kEl.textContent = beat.kicker || ''; kEl.style.color = pal.hex; }
    if (tEl) tEl.textContent = beat.title || '';
    if (nEl) nEl.textContent = beat.note || '';
  }

  function renderFrame() {
    if (!state.active) return;
    const ch = state.chapters[state.idx];
    const beats = (ch && ch.beats && ch.beats.length) ? ch.beats : [];

    // Advance beats synced to audio timestamp
    if (state.audio && !state.audio.paused && ch) {
      const cur = state.audio.currentTime || 0;
      const dur = state.audio.duration || ch.durationSec || 25;
      const pct = Math.min(100, (cur / Math.max(1, dur)) * 100);
      const fill = document.getElementById('ft-progress-fill');
      if (fill) fill.style.width = `${pct.toFixed(1)}%`;

      beats.forEach((b, bIdx) => {
        if (cur >= b.atSec && !state.firedBeats.has(bIdx)) {
          state.firedBeats.add(bIdx);
          state.beatIdx = bIdx;
          applyBeatVisual(b);
          if (b.scrollTo) scrollToElement(b.scrollTo, false);
          if (b.click) runProgrammaticClick(b.click);
        }
      });
    }

    const beat = beats[state.beatIdx] || beats[0];
    const target = beat ? document.querySelector(beat.target) : null;
    const ring = document.getElementById('fred-tour-ring');
    const arrowPath = document.getElementById('ft-arrow-path');
    const arrowGlow = document.getElementById('ft-arrow-glow');
    const bubble = document.getElementById('fred-tour-bubble');

    if (target && ring && arrowPath && arrowGlow && bubble) {
      const r = target.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const topSafe = headerHeight() + 10;
      const botSafe = vh - 122;
      const pad = 8;

      const gx = Math.max(10, r.left - pad);
      const gy = Math.max(topSafe, r.top - pad);
      const gw = Math.max(60, Math.min(vw - gx - 10, r.width + pad * 2));
      const gh = Math.max(50, Math.min(botSafe - gy, r.bottom + pad - gy));

      // Smooth spring lerp so spotlight glides like butter between ideas
      if (!state.ringRect) {
        state.ringRect = { x: gx, y: gy, w: gw, h: gh };
      } else {
        const k = 0.16;
        state.ringRect.x += (gx - state.ringRect.x) * k;
        state.ringRect.y += (gy - state.ringRect.y) * k;
        state.ringRect.w += (gw - state.ringRect.w) * k;
        state.ringRect.h += (gh - state.ringRect.h) * k;
      }

      const rr = state.ringRect;
      ring.style.left = `${rr.x.toFixed(1)}px`;
      ring.style.top = `${rr.y.toFixed(1)}px`;
      ring.style.width = `${rr.w.toFixed(1)}px`;
      ring.style.height = `${rr.h.toFixed(1)}px`;

      // Smart non-overlapping floating Idea Bubble placement
      const bw = Math.min(315, vw - 28);
      const bh = bubble.offsetHeight || 96;
      const pref = beat.bubblePos || 'top-right';
      let bx = vw - bw - 22;
      let by = topSafe + 12;

      if (pref === 'left' && rr.x > bw + 36) {
        bx = rr.x - bw - 28;
        by = Math.max(topSafe + 10, Math.min(botSafe - bh - 12, rr.y + rr.h * 0.22));
      } else if (pref === 'bottom-right') {
        bx = vw - bw - 24;
        by = Math.max(topSafe + 12, botSafe - bh - 16);
      } else if (pref === 'top-left') {
        bx = 22;
        by = topSafe + 12;
      } else {
        bx = vw - bw - 22;
        by = topSafe + 12;
      }

      bubble.style.left = `${bx.toFixed(1)}px`;
      bubble.style.top = `${by.toFixed(1)}px`;

      // Curved glowing arrow from nearest edge of Idea Bubble -> spotlight target edge
      const bCx = bx + bw * 0.5;
      const bCy = by + bh * 0.5;
      const tCx = rr.x + rr.w * 0.5;
      const tCy = rr.y + rr.h * 0.5;
      const startX = bCx < tCx ? bx + bw - 4 : bx + 4;
      const startY = bCy;
      const endX = bCx < tCx ? rr.x + 18 : rr.x + rr.w - 18;
      const endY = Math.max(rr.y + 18, Math.min(rr.y + rr.h - 18, tCy));
      const ctrlX = (startX + endX) * 0.5;
      const ctrlY = Math.min(startY, endY) - 42;

      const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      arrowPath.setAttribute('d', d);
      arrowGlow.setAttribute('d', d);
    }

    state.rafId = requestAnimationFrame(renderFrame);
  }

  function setGrace(ms = 1600) {
    state.graceUntil = Date.now() + ms;
    state.anchorMouse = null;
  }

  function jumpChapter(newIdx) {
    if (!state.chapters.length) return;
    state.idx = Math.max(0, Math.min(state.chapters.length - 1, newIdx));
    state.beatIdx = 0;
    state.pausedByUser = false;
    state.firedBeats.clear();
    setGrace(1800);

    const modal = document.getElementById('fred-tour-modal');
    if (modal) modal.hidden = true;

    const ch = state.chapters[state.idx];
    document.getElementById('ft-ch-meta').textContent = `CHAPTER ${ch.id} / ${state.chapters.length}`;
    document.getElementById('ft-ch-title').textContent = ch.title;
    document.getElementById('ft-caption').textContent = ch.text;
    document.getElementById('ft-prev').disabled = state.idx === 0;
    document.getElementById('ft-next').innerHTML = state.idx === state.chapters.length - 1 ? 'Finish &#10003;' : 'Next Chapter &#9654;';
    document.getElementById('ft-progress-fill').style.width = '0%';
    renderDots();

    // Smooth controlled scroll directly to the active visual target (NEVER cuts off hero or leaves stages low!)
    scrollToElement((ch.beats && ch.beats[0]?.target) || ch.section, Boolean(ch.scrollTop));

    // Fire beat 0 immediately
    if (ch.beats && ch.beats[0]) {
      state.firedBeats.add(0);
      applyBeatVisual(ch.beats[0]);
      if (ch.beats[0].click) runProgrammaticClick(ch.beats[0].click);
    }

    // Play studio eleven_v4 MP3
    if (state.audio) {
      state.audio.pause();
      state.audio.onended = null;
    }
    const audio = new Audio(`${ch.audio}?v=20261212-14`);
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
    audio.play().catch(() => {});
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
    state.ringRect = null;
    if (state.audio) {
      state.audio.pause();
      state.audio.onended = null;
      state.audio = null;
    }
    cancelAnimationFrame(state.rafId);
    cancelAnimationFrame(state.scrollRafId);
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
    if (dist > 60) triggerPauseModal('moved the mouse');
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
      const res = await fetch('tour/chapters.json?v=20261212-14');
      const data = await res.json();
      state.chapters = data.chapters || [];
    }
    state.active = true;
    state.pausedByUser = false;
    state.ringRect = null;
    document.getElementById('fred-tour-overlay').hidden = false;
    attachListeners();
    jumpChapter(0);
    cancelAnimationFrame(state.rafId);
    renderFrame();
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
