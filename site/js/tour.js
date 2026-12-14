/* ============================================================================
   nebius.nixfred.com // Production Fred-Narrated Interactive Walkthrough Engine
   - Zero text-over-text: compact themed Top Idea Ribbon docked below sticky header
   - Ultra-slim 42px bottom chapter bar (◀ Prev | 1..9 | Next ▶ | CC | ✕)
   - Every beat smoothly scrolls its target into the unobstructed safe band so
     arrows briefly point off-screen toward incoming targets, then lock cleanly on!
   - Cinema spotlight vignette + spring-lerped ring + animated plasma-dash SVG arrow
   - Frosted obsidian "Continue? or Quit" modal on user interruption
   ============================================================================ */
(() => {
  'use strict';

  const THEME_COLORS = {
    lime:   { hex: '#a3e635', glow: 'rgba(163, 230, 53, 0.40)', bg: 'rgba(8, 18, 12, 0.96)' },
    cyan:   { hex: '#38bdf8', glow: 'rgba(56, 189, 248, 0.40)', bg: 'rgba(6, 16, 28, 0.96)' },
    amber:  { hex: '#ffb347', glow: 'rgba(255, 179, 71, 0.40)', bg: 'rgba(24, 15, 6, 0.96)' },
    violet: { hex: '#c084fc', glow: 'rgba(192, 132, 252, 0.42)', bg: 'rgba(18, 9, 30, 0.96)' },
    red:    { hex: '#f87171', glow: 'rgba(248, 113, 113, 0.46)', bg: 'rgba(30, 8, 12, 0.96)' },
  };

  const state = {
    chapters: [],
    active: false,
    pausedByUser: false,
    showCaptions: false,
    idx: 0,
    beatIdx: 0,
    audio: null,
    firedBeats: new Set(),
    rafId: 0,
    scrollRafId: 0,
    graceUntil: 0,
    anchorMouse: null,
    programmatic: false,
    ringRect: null,
  };

  function headerHeight() {
    const h = document.querySelector('header.hud-header');
    return h ? Math.ceil(h.getBoundingClientRect().height) : 78;
  }

  function safeBand() {
    const top = headerHeight() + 8; // Top Idea Ribbon docks inside header Row 2 (zero content overlap)
    const dock = document.getElementById('fred-tour-dock');
    const dockTop = dock && !dock.hidden ? dock.getBoundingClientRect().top : 0;
    const bot = dockTop > top + 180 ? Math.floor(dockTop - 16) : window.innerHeight - (state.showCaptions ? 136 : 104);
    return { top, bot, height: Math.max(200, bot - top) };
  }

  function smoothScrollTo(destY, durationMs = 880) {
    cancelAnimationFrame(state.scrollRafId);
    const startY = window.scrollY;
    const clampedDest = Math.max(0, Math.min(destY, document.documentElement.scrollHeight - window.innerHeight));
    const delta = clampedDest - startY;
    if (Math.abs(delta) < 6) return;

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
    const band = safeBand();
    // If element is already comfortably inside the safe band (well clear of header & bottom dock), don't jiggle
    if (r.top >= band.top + 8 && r.bottom <= band.bot - 12) return;

    let targetY = window.scrollY + r.top - band.top - 8;
    if (r.height < band.height - 24) {
      targetY = window.scrollY + r.top - band.top - (band.height - r.height) * 0.42;
    }
    smoothScrollTo(targetY, 880);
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
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>
        <path id="ft-arrow-glow" d="" fill="none" stroke="#a3e635" stroke-width="5" stroke-opacity="0.22" stroke-linecap="round"></path>
        <path id="ft-arrow-path" class="ft-arrow-dash" d="" fill="none" stroke="#a3e635" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ft-arrowhead)" filter="url(#ft-glow)"></path>
      </svg>

      <!-- Compact Top Idea Ribbon docked cleanly below sticky header (ZERO overlap over content!) -->
      <div id="fred-tour-ribbon" class="fred-tour-ribbon">
        <span class="ft-ribbon-kicker" id="ft-bubble-kicker">CUSTOMER ZERO</span>
        <span class="ft-ribbon-sep" aria-hidden="true">&bull;</span>
        <span class="ft-ribbon-title" id="ft-bubble-title">Loading...</span>
        <span class="ft-ribbon-note" id="ft-bubble-note"></span>
      </div>

      <!-- Ultra-slim 42px bottom chapter bar -->
      <div id="fred-tour-dock" class="fred-tour-dock" role="region" aria-label="Fred Guided Walkthrough Controls">
        <div class="ft-progress-track"><div class="ft-progress-fill" id="ft-progress-fill"></div></div>
        <div class="ft-dock-top">
          <div class="ft-voice-pill">
            <span class="ft-eq" aria-hidden="true"><i></i><i></i><i></i></span>
            <span id="ft-ch-meta">1/9</span>
            <span class="ft-ch-title" id="ft-ch-title">Loading...</span>
          </div>
          <div class="ft-nav-arrows">
            <button type="button" class="ft-btn" id="ft-prev" title="Previous Chapter">&#9664; Prev</button>
            <div class="ft-dots" id="ft-dots"></div>
            <button type="button" class="ft-btn primary" id="ft-next" title="Next Chapter">Next &#9654;</button>
            <button type="button" class="ft-btn" id="ft-cc" title="Toggle Captions">CC</button>
            <button type="button" class="ft-btn ft-esc-hint" id="ft-quit" title="Press ESC to pause or stop">ESC to Stop</button>
          </div>
        </div>
        <div class="ft-caption" id="ft-caption" hidden></div>
      </div>

      <div id="fred-tour-modal" class="fred-tour-modal" hidden role="dialog" aria-modal="true" aria-labelledby="ft-modal-title">
        <div class="ft-modal-card">
          <div class="ft-modal-kicker">WALKTHROUGH PAUSED // ESC PRESSED</div>
          <h3 id="ft-modal-title" class="ft-modal-title">Continue Fred's Walkthrough?</h3>
          <p class="ft-modal-desc" id="ft-modal-desc">
            Want to stop and explore on your own, or should Fred keep driving from right here?
          </p>
          <div class="ft-modal-actions">
            <button type="button" class="ft-btn primary lg" id="ft-modal-continue">&#9654; Continue Tour</button>
            <button type="button" class="ft-btn danger lg" id="ft-modal-quit">&#10005; Stop &amp; Explore Free</button>
          </div>
          <div class="ft-modal-hint">Press ESC anytime to pause or stop &bull; Use &#9664; Prev / Next &#9654; or Left/Right arrow keys to skip chapters.</div>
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
    document.getElementById('ft-cc').addEventListener('click', (e) => {
      e.stopPropagation();
      state.showCaptions = !state.showCaptions;
      document.getElementById('ft-caption').hidden = !state.showCaptions;
      e.currentTarget.classList.toggle('primary', state.showCaptions);
    });
    document.getElementById('ft-quit').addEventListener('click', (e) => {
      e.stopPropagation();
      triggerPauseModal('clicked ESC to Stop', true);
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
    const ribbon = document.getElementById('fred-tour-ribbon');

    if (ring) {
      ring.style.borderColor = pal.hex;
      ring.style.boxShadow = `0 0 0 9999px rgba(2, 5, 14, 0.50), 0 0 26px ${pal.glow}`;
    }
    if (arrowPath) arrowPath.setAttribute('stroke', pal.hex);
    if (arrowGlow) arrowGlow.setAttribute('stroke', pal.hex);
    if (arrowHead) arrowHead.setAttribute('fill', pal.hex);
    if (ribbon) {
      const pills = document.querySelector('.hud-pills');
      const pillsTop = pills ? Math.max(52, Math.round(pills.getBoundingClientRect().top) - 4) : 56;
      ribbon.style.top = `${pillsTop}px`;
      ribbon.style.borderColor = pal.hex;
      ribbon.style.background = pal.bg;
      ribbon.style.boxShadow = `0 10px 28px rgba(0,0,0,0.65), 0 0 18px ${pal.glow}`;
      ribbon.classList.remove('pop');
      void ribbon.offsetWidth;
      ribbon.classList.add('pop');
    }
    const kEl = document.getElementById('ft-bubble-kicker');
    const tEl = document.getElementById('ft-bubble-title');
    const nEl = document.getElementById('ft-bubble-note');
    if (kEl) { kEl.textContent = beat.kicker || ''; kEl.style.color = pal.hex; }
    if (tEl) tEl.textContent = beat.title || '';
    if (nEl) nEl.textContent = beat.note ? `| ${beat.note}` : '';
    if (typeof window.setFabricFocusTier === 'function') {
      window.setFabricFocusTier(beat.fabricTier || null);
    }
    if (typeof beat.scale8x === 'boolean' && typeof window.setNebiusScale8x === 'function') {
      window.setNebiusScale8x(beat.scale8x);
    }
    if (typeof window.setDagFocusNode === 'function') {
      window.setDagFocusNode(beat.dagFocus || null, beat.dagFocusMode || 'glow');
    }
    // Pulse and glow the active on-screen DOM target while Fred talks about it
    document.querySelectorAll('.tour-pulse-glow').forEach((el) => {
      el.classList.remove('tour-pulse-glow');
      el.removeAttribute('data-tour-theme');
    });
    const activeTargetEl = beat.target ? document.querySelector(beat.target) : null;
    if (activeTargetEl && !activeTargetEl.matches('.topo-viewport, .sg-viewport, .dna-viewport, .hero-intro')) {
      activeTargetEl.classList.add('tour-pulse-glow');
      activeTargetEl.setAttribute('data-tour-theme', beat.theme || 'lime');
    }

    if (typeof window.setBenchFocusBar === 'function') {
      window.setBenchFocusBar(typeof beat.benchBar === 'number' ? beat.benchBar : -1);
    }
    if (typeof window.pulseTopoPlanet === 'function') {
      window.pulseTopoPlanet(beat.topoPlanet || null);
    }
    if (typeof window.setRadarFocusBeacons === 'function') {
      window.setRadarFocusBeacons(beat.radarBeacons || null);
    }
    if (typeof window.flySynapseDataStar === 'function') {
      if (beat.dataStar && beat.dataStar.from && beat.dataStar.to) {
        window.flySynapseDataStar(beat.dataStar.from, beat.dataStar.to, beat.dataStar.color, beat.dataStar.label);
      } else {
        window.flySynapseDataStar(null, null);
      }
    }
  }

  function renderFrame() {
    if (!state.active) return;
    const ch = state.chapters[state.idx];
    const beats = (ch && ch.beats && ch.beats.length) ? ch.beats : [];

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
          // Smoothly glide any off-screen beat target into view (arrow points toward it while gliding!)
          scrollToElement(b.scrollTo || b.target, Boolean(b.scrollTop));
          if (b.click) runProgrammaticClick(b.click);
        }
      });
    }

    const beat = beats[state.beatIdx] || beats[0];
    const target = beat ? document.querySelector(beat.target) : null;
    const ring = document.getElementById('fred-tour-ring');
    const arrowPath = document.getElementById('ft-arrow-path');
    const arrowGlow = document.getElementById('ft-arrow-glow');
    const ribbon = document.getElementById('fred-tour-ribbon');

    if (target && ring && arrowPath && arrowGlow && ribbon) {
      const r = target.getBoundingClientRect();
      const vw = window.innerWidth;
      const band = safeBand();
      const ribR = ribbon.getBoundingClientRect();
      const pad = 7;

      const isOffBelow = r.top > band.bot - 10;
      const isOffAbove = r.bottom < band.top + 10;

      if (isOffBelow || isOffAbove) {
        // Element is currently gliding into view: hide stale ring and aim arrow cleanly toward incoming edge!
        ring.style.opacity = '0';
        const sx = vw * 0.5;
        const sy = ribR.bottom + 4;
        const ex = Math.max(60, Math.min(vw - 60, r.left + r.width * 0.5));
        const ey = isOffBelow ? band.bot - 10 : band.top + 10;
        const d = `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${((sx + ex) * 0.5).toFixed(1)} ${((sy + ey) * 0.5).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
        arrowPath.setAttribute('d', d);
        arrowGlow.setAttribute('d', d);
      } else {
        ring.style.opacity = '1';
        const padBot = (beat.target === '.topo-viewport' || beat.target === '.sg-viewport' || beat.target === '.dna-viewport') ? -2 : pad;
        const gx = Math.max(8, r.left - pad);
        const gy = Math.max(band.top, r.top - pad);
        const gw = Math.max(50, Math.min(vw - gx - 8, r.width + pad * 2));
        const gh = Math.max(40, Math.min(band.bot - gy, r.bottom + padBot - gy));

        if (!state.ringRect) {
          state.ringRect = { x: gx, y: gy, w: gw, h: gh };
        } else {
          const k = 0.34;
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

        // Arrow sweeps cleanly from bottom of Top Idea Ribbon straight onto the top edge of the spotlighted target!
        const endX = Math.max(rr.x + 28, Math.min(rr.x + rr.w - 28, rr.x + rr.w * 0.35));
        const endY = Math.max(band.top + 6, rr.y + 4);
        const startX = Math.max(ribR.left + 40, Math.min(ribR.right - 40, endX + (endX < vw * 0.5 ? 110 : -110)));
        const startY = ribR.bottom + 2;
        const ctrlX = (startX + endX) * 0.5 + (startX < endX ? -35 : 35);
        const ctrlY = (startY + endY) * 0.5 - 10;

        // Only draw arrow when there is real vertical clearance (>36px) so it never scrunches into a flat stub
        if (endY - startY > 36) {
          const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
          arrowPath.setAttribute('d', d);
          arrowGlow.setAttribute('d', d);
        } else {
          arrowPath.setAttribute('d', '');
          arrowGlow.setAttribute('d', '');
        }
      }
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
    document.getElementById('ft-ch-meta').textContent = `${ch.id}/${state.chapters.length}`;
    document.getElementById('ft-ch-title').textContent = ch.title;
    document.getElementById('ft-caption').textContent = ch.text;
    document.getElementById('ft-prev').disabled = state.idx === 0;
    document.getElementById('ft-next').innerHTML = state.idx === state.chapters.length - 1 ? 'Done &#10003;' : 'Next &#9654;';
    document.getElementById('ft-progress-fill').style.width = '0%';
    renderDots();

    scrollToElement((ch.beats && ch.beats[0]?.target) || ch.section, Boolean(ch.scrollTop));

    if (ch.beats && ch.beats[0]) {
      state.firedBeats.add(0);
      applyBeatVisual(ch.beats[0]);
      if (ch.beats[0].click) runProgrammaticClick(ch.beats[0].click);
    }

    if (state.audio) {
      state.audio.pause();
      state.audio.onended = null;
    }
    const audio = new Audio(`${ch.audio}?v=20261214-3`);
    audio.preload = 'auto';
    audio.onended = () => {
      if (!state.active || state.pausedByUser) return;
      if (state.idx < state.chapters.length - 1) jumpChapter(state.idx + 1);
      else {
        stopTour();
        window.location.href = '/fg/?tour=fg-outro';
      }
    };
    state.audio = audio;
    audio.play().catch(() => {});
  }

  function showPostTourPicker() {
    let card = document.getElementById('fred-post-tour-modal');
    if (!card) {
      card = document.createElement('div');
      card.id = 'fred-post-tour-modal';
      card.className = 'fred-tour-modal';
      card.innerHTML = `
        <div class="ft-modal-card" style="max-width:520px;">
          <div class="ft-modal-kicker">TOUR COMPLETE // NOW IT&apos;S YOUR TURN</div>
          <h3>3 Interactive Things To Try Yourself</h3>
          <p style="margin-bottom:14px;">Everything on this page is live and interactive. Jump straight into any of these three:</p>
          <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:16px; text-align:left;">
            <button type="button" class="ft-btn ft-btn-primary" data-pt-jump="#constellation" data-pt-scale8x="1" data-pt-fullscreen="#topo-stage" style="justify-content:flex-start; padding:10px 14px;">
              1. Launch 3D NVIDIA H200 SXM &amp; Quantum-2 IB Universe FULL-SCREEN &rarr;
            </button>
            <button type="button" class="ft-btn" data-pt-jump="#pii-sandbox" style="justify-content:flex-start; padding:10px 14px; border-color:rgba(248,113,113,0.55); color:#fecaca;">
              2. Drop a Patient Record or API Key into the Demo PII Policy Router &rarr;
            </button>
            <button type="button" class="ft-btn" data-pt-jump="#finops" style="justify-content:flex-start; padding:10px 14px; border-color:rgba(56,189,248,0.55); color:#bae6fd;">
              3. Drag the $100 FinOps Sliders &amp; Simulate Host Reboot &rarr;
            </button>
          </div>
          <div class="ft-modal-actions" style="justify-content:space-between; flex-wrap:wrap; gap:8px;">
            <a class="ft-btn" href="https://docs.google.com/presentation/d/1daNcwxuPh1UmN8UwgKjiLuijY-aBkepfqLxaO39V-og/edit?usp=sharing" target="_blank" rel="noopener" style="text-decoration:none;">Google Slides (v2.2)</a>
            <a class="ft-btn" href="https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit?usp=sharing" target="_blank" rel="noopener" style="text-decoration:none;">8-Findings Sheet</a>
            <a class="ft-btn" href="/fg/" style="text-decoration:none; border-color:rgba(163,230,53,0.6); color:#a3e635;">SA Field Guide (/fg)</a>
            <button type="button" class="ft-btn" id="ft-pt-close">Explore Free (ESC)</button>
          </div>
        </div>
      `;
      document.body.appendChild(card);
      const closePicker = () => {
        card.hidden = true;
      };
      card.querySelector('#ft-pt-close').addEventListener('click', closePicker);
      card.addEventListener('click', (e) => {
        if (e.target === card) closePicker();
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !card.hidden) {
          e.preventDefault();
          closePicker();
        }
      });
      card.querySelectorAll('[data-pt-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          card.hidden = true;
          const el = document.querySelector(btn.dataset.ptJump);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          if (btn.dataset.ptScale8x && typeof window.setNebiusScale8x === 'function') {
            setTimeout(() => window.setNebiusScale8x(true), 250);
          }
          if (btn.dataset.ptFullscreen) {
            const stage = document.querySelector(btn.dataset.ptFullscreen);
            if (stage && stage.requestFullscreen) {
              try { stage.requestFullscreen().catch(() => {}); } catch (_) {}
            }
          }
        });
      });
    }
    card.hidden = false;
  }

  function triggerPauseModal(reason, bypassGrace = false) {
    if (!state.active || state.pausedByUser || state.programmatic) return;
    if (!bypassGrace && Date.now() < state.graceUntil) return;
    state.pausedByUser = true;
    if (state.audio) state.audio.pause();
    const ch = state.chapters[state.idx];
    const desc = document.getElementById('ft-modal-desc');
    if (desc && ch) {
      desc.textContent = `Paused during Chapter ${ch.id} (${ch.title}). Want to stop and explore on your own, or should Fred keep driving from right here?`;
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
    document.body.classList.remove('fred-tour-running');
    if (typeof window.setFabricFocusTier === 'function') window.setFabricFocusTier(null);
    if (typeof window.setNebiusScale8x === 'function') window.setNebiusScale8x(false);
    if (typeof window.setDagFocusNode === 'function') window.setDagFocusNode(null);
    document.querySelectorAll('.tour-pulse-glow').forEach((el) => {
      el.classList.remove('tour-pulse-glow');
      el.removeAttribute('data-tour-theme');
    });
    if (typeof window.setBenchFocusBar === 'function') window.setBenchFocusBar(-1);
    if (typeof window.pulseTopoPlanet === 'function') window.pulseTopoPlanet(null);
    if (typeof window.setRadarFocusBeacons === 'function') window.setRadarFocusBeacons(null);
    if (typeof window.flySynapseDataStar === 'function') window.flySynapseDataStar(null, null);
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
    if (!state.anchorMouse) { state.anchorMouse = { x: e.clientX, y: e.clientY }; return; }
    if (Math.hypot(e.clientX - state.anchorMouse.x, e.clientY - state.anchorMouse.y) > 60) {
      triggerPauseModal('moved the mouse');
    }
  }

  function onWheel(e) {
    if (!state.active || state.pausedByUser || state.programmatic || Date.now() < state.graceUntil) return;
    if (isInsideTourUi(e.target)) return;
    triggerPauseModal('scrolled the page');
  }

  function onClick(e) {
    if (!state.active || state.pausedByUser || state.programmatic) return;
    if (e.target && e.target.closest && (e.target.closest('#btn-live-slides') || e.target.closest('#btn-findings-sheet'))) {
      stopTour();
    }
  }

  function onKeyDown(e) {
    if (!state.active) return;
    if (state.pausedByUser) {
      if (e.key === 'Escape') { e.preventDefault(); stopTour(); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); resumeTour(); }
      return;
    }
    if (e.key === 'ArrowRight') { e.preventDefault(); if (state.idx < state.chapters.length - 1) jumpChapter(state.idx + 1); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); jumpChapter(Math.max(0, state.idx - 1)); return; }
    if (e.key === 'Escape') {
      e.preventDefault();
      triggerPauseModal('pressed ESC', true);
    }
  }

  function attachListeners() {
    window.addEventListener('click', onClick, true);
    window.addEventListener('keydown', onKeyDown);
  }

  function detachListeners() {
    window.removeEventListener('click', onClick, true);
    window.removeEventListener('keydown', onKeyDown);
  }

  async function startTour() {
    ensureOverlay();
    if (!state.chapters.length) {
      const res = await fetch('tour/chapters.json?v=20261214-4');
      const data = await res.json();
      state.chapters = data.chapters || [];
    }
    state.active = true;
    state.pausedByUser = false;
    state.ringRect = null;
    document.body.classList.add('fred-tour-running');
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
