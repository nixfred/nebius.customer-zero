/* ============================================================================
   nebius.nixfred.com/fg/ | Shared UI: Ctrl+K Global Search, Copy Code, Glossary Filter
   ============================================================================ */
(() => {
  'use strict';

  // 1 & 2. Re-bindable per-page widgets (Copy Code + Glossary/Table Filter)
  function bindPageWidgets() {
    document.querySelectorAll('.fg-copy-btn').forEach((btn) => {
      if (btn.dataset.fgBound) return;
      btn.dataset.fgBound = '1';
      btn.addEventListener('click', () => {
        const pre = btn.closest('.fg-code-wrap')?.querySelector('pre');
        if (!pre) return;
        navigator.clipboard?.writeText(pre.textContent || '').then(() => {
          const orig = btn.textContent;
          btn.textContent = 'Copied';
          setTimeout(() => { btn.textContent = orig; }, 1400);
        }).catch(() => {});
      });
    });

    const filterInput = document.getElementById('fg-filter-input');
    if (filterInput && !filterInput.dataset.fgBound) {
      filterInput.dataset.fgBound = '1';
      filterInput.addEventListener('input', () => {
        const q = filterInput.value.trim().toLowerCase();
        document.querySelectorAll('[data-filter-item]').forEach((el) => {
          const hay = (el.textContent || '').toLowerCase();
          el.hidden = Boolean(q && !hay.includes(q));
        });
      });
    }
  }
  bindPageWidgets();

  // 3. Global Ctrl+K Search Modal
  let searchIndex = null;
  function ensureSearchModal() {
    let modal = document.getElementById('fg-search-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'fg-search-modal';
    modal.className = 'fg-search-modal';
    modal.hidden = true;
    modal.innerHTML = `
      <div class="fg-search-box" role="dialog" aria-modal="true" aria-label="Search Nebius Field Guide">
        <div class="fg-search-input-wrap">
          <span class="mono" style="color:var(--lime); font-weight:700;">&gt;_</span>
          <input id="fg-search-input" type="text" placeholder="Search modules, appendices, CLI, vLLM, Soperator, Token Factory, F1-F8..." autocomplete="off">
          <span class="fg-kbd">ESC</span>
        </div>
        <div class="fg-search-results" id="fg-search-results"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
    const inp = modal.querySelector('#fg-search-input');
    inp.addEventListener('input', () => renderResults(inp.value));
    return modal;
  }

  function renderResults(query) {
    const box = document.getElementById('fg-search-results');
    if (!box || !searchIndex) return;
    const q = (query || '').trim().toLowerCase();
    const hits = searchIndex.filter((item) => {
      if (!q) return true;
      return (item.title + ' ' + item.desc + ' ' + item.tags + ' ' + item.kind).toLowerCase().includes(q);
    }).slice(0, 14);
    if (!hits.length) {
      box.innerHTML = '<div style="padding:18px; text-align:center; color:var(--muted); font-family:var(--font-mono); font-size:0.8rem;">No matching pages or terms.</div>';
      return;
    }
    box.innerHTML = hits.map((h) => `
      <a class="fg-sr-item" href="${h.url}">
        <div class="fg-sr-k">${h.kind}</div>
        <div class="fg-sr-t">${h.title}</div>
        <div class="fg-sr-d">${h.desc}</div>
      </a>
    `).join('');
  }

  async function openSearch() {
    const modal = ensureSearchModal();
    modal.hidden = false;
    const inp = document.getElementById('fg-search-input');
    if (inp) { inp.value = ''; inp.focus(); }
    if (!searchIndex) {
      try {
        const res = await fetch('/fg/search-index.json?v=20261214-1');
        searchIndex = await res.json();
      } catch (_) {
        searchIndex = [];
      }
    }
    renderResults('');
  }

  document.querySelectorAll('[data-fg-search]').forEach((btn) => {
    btn.addEventListener('click', openSearch);
  });

  window.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape') {
      const m = document.getElementById('fg-search-modal');
      if (m && !m.hidden) {
        e.preventDefault();
        m.hidden = true;
      }
      const cp = document.getElementById('fg-chat-panel');
      if (cp && !cp.hidden) {
        e.preventDefault();
        cp.hidden = true;
      }
    }
  });

  // 4. LGMS-LLM SA Field Guide Chat Dock (OpenAI-compatible endpoint + grounded corpus fallback)
  let corpusCache = null;
  async function loadCorpus() {
    if (corpusCache) return corpusCache;
    try {
      const r = await fetch('/fg/corpus.json?v=20261214-1');
      const d = await r.json();
      corpusCache = d.chunks || [];
    } catch (_) {
      corpusCache = [];
    }
    return corpusCache;
  }

  function rankChunks(chunks, query) {
    const terms = query.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter((t) => t.length > 2);
    if (!terms.length) return [];
    return chunks
      .map((c) => {
        const hay = `${c.title} ${c.section} ${c.tags} ${c.text}`.toLowerCase();
        let score = 0;
        for (const t of terms) {
          if (hay.includes(t)) score += (c.title.toLowerCase().includes(t) || c.tags.toLowerCase().includes(t)) ? 3 : 1;
        }
        return { c, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.c);
  }

  function mountChatDock() {
    if (document.getElementById('fg-chat-fab')) return;
    const fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'fg-chat-fab';
    fab.className = 'fg-chat-fab';
    fab.innerHTML = '<span class="fg-chat-dot" aria-hidden="true"></span>Ask SA Guide (Live H200 LLM)';

    const starters = [
      'How do we double vLLM decode speed from 350 to 700+ tok/s?',
      'Summarize Customer Zero Findings F1-F8',
      'When should an SA pick MK8s vs Soperator vs Serverless AI?',
      'What is Nebius Echo and what are its two modes?',
    ];

    const panel = document.createElement('div');
    panel.id = 'fg-chat-panel';
    panel.className = 'fg-chat-panel';
    panel.hidden = true;
    panel.innerHTML = `
      <div class="fg-chat-head">
        <div>
          <div class="fg-chat-title">Ask Nebius SA Field Guide</div>
          <div class="fg-chat-sub">Qwen3-14B Trained on Nebius H200 SXM &bull; Live FT+RAG (183 Chunks)</div>
        </div>
        <button type="button" class="fg-chat-close" id="fg-chat-close">ESC</button>
      </div>
      <div class="fg-chat-log" id="fg-chat-log">
        <div class="fg-msg bot">
          Live <strong>nebius-fg-sa</strong> (<code>Qwen3-14B</code> QLoRA trained on a Nebius <strong>NVIDIA H200 SXM 141 GB</strong> + 183-chunk Field Guide &amp; official <code>docs.nebius.com</code> RAG, anti-hallucination calibrated). Click a starter or ask anything:
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
            ${starters.map((s) => `<button type="button" class="fg-starter-chip" data-q="${s.replace(/"/g, '&quot;')}" style="text-align:left;background:rgba(163,230,53,0.08);border:1px solid rgba(163,230,53,0.35);color:var(--lime);border-radius:8px;padding:5px 8px;font-family:var(--font-mono);font-size:0.68rem;cursor:pointer;line-height:1.35;">${s}</button>`).join('')}
          </div>
        </div>
      </div>
      <form class="fg-chat-form" id="fg-chat-form">
        <input id="fg-chat-input" type="text" placeholder="e.g. How do we double vLLM decode speed?" autocomplete="off">
        <button type="submit">Ask</button>
      </form>
    `;
    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const CHAT_STORE_KEY = 'nebius_fg_chat_state_v1';
    const chatHistory = [];
    const savedMsgs = [];

    function saveChatState() {
      try {
        sessionStorage.setItem(CHAT_STORE_KEY, JSON.stringify({
          open: !panel.hidden,
          history: chatHistory.slice(-12),
          msgs: savedMsgs.slice(-24),
        }));
      } catch (_) {}
    }

    const toggle = () => {
      panel.hidden = !panel.hidden;
      saveChatState();
      if (!panel.hidden) panel.querySelector('#fg-chat-input')?.focus();
    };
    fab.addEventListener('click', toggle);
    panel.querySelector('#fg-chat-close').addEventListener('click', () => {
      panel.hidden = true;
      saveChatState();
    });

    // Restore persisted conversation & open state across reloads/portal hops
    try {
      const raw = sessionStorage.getItem(CHAT_STORE_KEY);
      if (raw) {
        const st = JSON.parse(raw);
        if (Array.isArray(st.history)) chatHistory.push(...st.history);
        if (Array.isArray(st.msgs) && st.msgs.length) {
          const log = panel.querySelector('#fg-chat-log');
          for (const m of st.msgs) {
            const el = document.createElement('div');
            el.className = 'fg-msg ' + (m.role === 'user' ? 'user' : 'bot');
            if (m.role === 'user') el.textContent = m.content || '';
            else el.innerHTML = m.html || '';
            log.appendChild(el);
            savedMsgs.push(m);
          }
          log.scrollTop = log.scrollHeight;
        }
        if (st.open) panel.hidden = false;
      }
    } catch (_) {}

    const escHtml = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const formatAnswer = (s) => escHtml(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');

    async function submitQuestion(rawQ) {
      const log = panel.querySelector('#fg-chat-log');
      const q = (rawQ || '').trim();
      if (!q) return;

      const uEl = document.createElement('div');
      uEl.className = 'fg-msg user';
      uEl.textContent = q;
      log.appendChild(uEl);
      savedMsgs.push({ role: 'user', content: q });
      saveChatState();
      log.scrollTop = log.scrollHeight;

      const apiUrl = window.NEBIUS_FG_CHAT_API || localStorage.getItem('nebius_fg_chat_api') || '/fg/api/chat';

      const bEl = document.createElement('div');
      bEl.className = 'fg-msg bot';
      log.appendChild(bEl);

      if (apiUrl) {
        bEl.innerHTML = '<span style="color:var(--muted);font-family:var(--font-mono);font-size:0.74rem;">Querying nebius-fg-sa (Qwen3-14B FT+RAG)... you can browse other pages while it answers.</span>';
        const t0 = performance.now();
        try {
          const payloadMessages = [...chatHistory.slice(-4), { role: 'user', content: q }];
          const res = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: 'nebius-fg-sa:latest',
              messages: payloadMessages,
            }),
          });
          const data = await res.json();
          const ans = data?.choices?.[0]?.message?.content;
          if (res.ok && ans && !data?.fallback) {
            chatHistory.push({ role: 'user', content: q }, { role: 'assistant', content: ans });
            const sec = ((performance.now() - t0) / 1000).toFixed(1);
            const cites = Array.isArray(data.citations) ? data.citations : [];
            const citeHtml = cites.length
              ? '<div style="margin-top:6px;">' + cites.map((c) => {
                  const ext = String(c.url || '').startsWith('http');
                  const attrs = ext ? ' target="_blank" rel="noopener"' : '';
                  return `<a class="fg-msg-cite" href="${escHtml(c.url || '/fg/')}"${attrs}>${escHtml(c.kind || 'Guide')}: ${escHtml(c.section || c.title || 'Ref')} &rarr;</a>`;
                }).join('') + '</div>'
              : '';
            const metaLine = `<div style="margin-top:6px;font-family:var(--font-mono);font-size:0.64rem;color:var(--muted);">nebius-fg-sa (H200 Qwen3-14B FT+RAG) &bull; ${sec}s${data.tok_s ? ` &bull; ${data.tok_s} tok/s` : ''}</div>`;
            bEl.innerHTML = formatAnswer(ans) + citeHtml + metaLine;
            savedMsgs.push({ role: 'bot', html: bEl.innerHTML });
            saveChatState();
            log.scrollTop = log.scrollHeight;
            return;
          }
        } catch (_) {
          // Fall back cleanly to local grounded corpus retrieval
        }
      }

      const chunks = await loadCorpus();
      const top = rankChunks(chunks, q);
      if (!top.length) {
        bEl.innerHTML = 'I do not have verified coverage for that exact topic in the Nebius SA Field Guide corpus yet. Try asking about <strong>H200 SXM</strong>, <strong>vLLM 2x tuning</strong>, <strong>Soperator</strong>, <strong>Token Factory</strong>, <strong>FinOps</strong>, or <strong>F1-F8</strong>.';
      } else {
        const lead = top[0];
        const snippet = lead.text.length > 320 ? lead.text.slice(0, 320).trim() + '...' : lead.text;
        bEl.innerHTML = `<strong>${escHtml(lead.kind)} (${escHtml(lead.section)}):</strong> ${escHtml(snippet)}` +
          '<div>' + top.map((c) => `<a class="fg-msg-cite" href="${escHtml(c.url)}">${escHtml(c.kind)}: ${escHtml(c.section)} &rarr;</a>`).join('') + '</div>';
      }
      savedMsgs.push({ role: 'bot', html: bEl.innerHTML });
      saveChatState();
      log.scrollTop = log.scrollHeight;
    }

    panel.querySelectorAll('.fg-starter-chip').forEach((btn) => {
      btn.addEventListener('click', () => submitQuestion(btn.getAttribute('data-q') || ''));
    });

    panel.querySelector('#fg-chat-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const inp = panel.querySelector('#fg-chat-input');
      const q = (inp.value || '').trim();
      if (!q) return;
      inp.value = '';
      await submitQuestion(q);
    });
  }
  mountChatDock();

  // 4b. Soft PJAX Navigation across /fg/* so in-flight Ask SA Guide requests & chat dock persist seamlessly
  async function softNavigate(urlStr, push = true) {
    try {
      const target = new URL(urlStr, window.location.origin);
      const res = await fetch(target.pathname + target.search, { headers: { 'X-FG-Soft-Nav': '1' } });
      if (!res.ok) { window.location.href = target.href; return; }
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const nextMain = doc.querySelector('main');
      const curMain = document.querySelector('main');
      if (!nextMain || !curMain) { window.location.href = target.href; return; }

      curMain.className = nextMain.className;
      curMain.innerHTML = nextMain.innerHTML;

      const nextNav = doc.querySelector('nav.fg-nav');
      const curNav = document.querySelector('nav.fg-nav');
      if (nextNav && curNav) curNav.innerHTML = nextNav.innerHTML;

      if (doc.title) document.title = doc.title;
      if (push) window.history.pushState({ fgPjax: true }, '', target.pathname + target.search + target.hash);

      // Close search modal if open
      const modal = document.getElementById('fg-search-modal');
      if (modal) modal.hidden = true;

      bindPageWidgets();

      // Re-run inline scripts (e.g. /fg/labs/ interactive calculators)
      doc.querySelectorAll('body script:not([src])').forEach((sc) => {
        try { new Function(sc.textContent || '')(); } catch (_) {}
      });

      if (target.hash) {
        const anchor = document.getElementById(target.hash.slice(1));
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    } catch (_) {
      window.location.href = urlStr;
    }
  }

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    let u;
    try { u = new URL(a.getAttribute('href'), window.location.href); } catch (_) { return; }
    if (u.origin !== window.location.origin) return;
    if (!u.pathname.startsWith('/fg/')) return;
    if (u.pathname === window.location.pathname && u.search === window.location.search && u.hash) return;
    e.preventDefault();
    softNavigate(u.href, true);
  });

  window.addEventListener('popstate', () => {
    if (window.location.pathname.startsWith('/fg/')) {
      softNavigate(window.location.href, false);
    }
  });

  // 5. Seamless Fred Walkthrough handoff outro when arriving at /fg/?tour=fg-outro
  const params = new URLSearchParams(window.location.search);
  if (params.get('tour') === 'fg-outro') {
    try {
      window.history.replaceState({}, '', window.location.pathname + window.location.hash);
    } catch (_) {}

    if (!document.getElementById('fg-outro-anim-style')) {
      const st = document.createElement('style');
      st.id = 'fg-outro-anim-style';
      st.textContent = `
        @keyframes fgFabPulse {
          0%, 100% { box-shadow: 0 0 0 2px #a3e635, 0 0 24px rgba(163,230,53,0.85), 0 0 54px rgba(163,230,53,0.45); transform: scale(1.04); }
          50% { box-shadow: 0 0 0 4px #bef264, 0 0 38px rgba(163,230,53,1), 0 0 76px rgba(94,242,192,0.6); transform: scale(1.09); }
        }
        @keyframes fgArrowFloat {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(5px, 5px); }
        }
        #fg-chat-fab.fg-spotlight-glow {
          border-color: #a3e635 !important;
          background: rgba(14, 34, 20, 0.98) !important;
          animation: fgFabPulse 1.3s ease-in-out infinite;
          z-index: 165 !important;
        }
      `;
      document.head.appendChild(st);
    }

    const bar = document.createElement('div');
    bar.id = 'fg-tour-outro-bar';
    bar.style.cssText = 'position:fixed;top:68px;left:50%;transform:translateX(-50%);z-index:160;display:inline-flex;align-items:center;gap:12px;padding:8px 16px;border-radius:999px;background:rgba(8,18,12,0.96);border:1px solid #a3e635;box-shadow:0 10px 28px rgba(0,0,0,0.65),0 0 18px rgba(163,230,53,0.35);font-family:var(--font-mono);font-size:0.76rem;color:#f1f5f9;';
    bar.innerHTML = '<span class="fg-chat-dot"></span><span><strong style="color:#a3e635;">FRED NIX:</strong> Welcome to the Nebius SA Field Guide</span><button type="button" id="fg-outro-stop" style="background:none;border:1px solid rgba(148,163,184,0.3);border-radius:6px;color:#94a3b8;font-family:inherit;font-size:0.68rem;padding:2px 7px;cursor:pointer;">ESC</button>';
    document.body.appendChild(bar);

    let pointerEl = null;
    let spotlightShown = false;
    let lingerTimer = null;

    const clearSpotlight = () => {
      if (lingerTimer) { clearTimeout(lingerTimer); lingerTimer = null; }
      const fab = document.getElementById('fg-chat-fab');
      if (fab) fab.classList.remove('fg-spotlight-glow');
      if (pointerEl) { pointerEl.remove(); pointerEl = null; }
    };

    const showAskSpotlight = () => {
      if (spotlightShown) return;
      spotlightShown = true;
      const fab = document.getElementById('fg-chat-fab');
      if (!fab) return;
      fab.classList.add('fg-spotlight-glow');

      pointerEl = document.createElement('div');
      pointerEl.id = 'fg-ask-arrow-callout';
      pointerEl.style.cssText = 'position:fixed;right:28px;bottom:76px;z-index:164;display:flex;flex-direction:column;align-items:flex-end;pointer-events:auto;cursor:pointer;animation:fgArrowFloat 1.5s ease-in-out infinite;';
      pointerEl.innerHTML = `
        <div style="background:rgba(8,22,14,0.96);border:1.5px solid #a3e635;border-radius:12px;padding:8px 14px;box-shadow:0 10px 28px rgba(0,0,0,0.65),0 0 22px rgba(163,230,53,0.45);font-family:var(--font-mono);font-size:0.76rem;color:#f8fafc;white-space:nowrap;">
          <span style="color:#a3e635;font-weight:700;">TRY IT:</span> Ask the H200-trained SA Guide a question!
        </div>
        <svg width="110" height="58" viewBox="0 0 110 58" style="margin-right:26px;margin-top:-2px;filter:drop-shadow(0 0 8px rgba(163,230,53,0.85));overflow:visible;">
          <defs>
            <marker id="fgLimeHead" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill="#a3e635"/>
            </marker>
          </defs>
          <path d="M 18 4 Q 68 8, 86 48" fill="none" stroke="#a3e635" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="round" marker-end="url(#fgLimeHead)"/>
        </svg>
      `;
      pointerEl.addEventListener('click', () => {
        clearSpotlight();
        fab.click();
      });
      fab.addEventListener('click', clearSpotlight, { once: true });
      document.body.appendChild(pointerEl);
    };

    const outroAudio = new Audio('/audio/tour-fg-outro.mp3?v=20261214-4');
    outroAudio.addEventListener('timeupdate', () => {
      if (!spotlightShown && outroAudio.currentTime >= 9.5) {
        showAskSpotlight();
      }
    });

    const stopAll = () => {
      try { outroAudio.pause(); } catch (_) {}
      bar.remove();
      clearSpotlight();
    };
    outroAudio.onended = () => {
      bar.remove();
      if (!spotlightShown) showAskSpotlight();
      lingerTimer = setTimeout(clearSpotlight, 9000);
    };
    outroAudio.onerror = stopAll;
    bar.querySelector('#fg-outro-stop').addEventListener('click', stopAll);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && (document.body.contains(bar) || pointerEl)) {
        e.preventDefault();
        stopAll();
      }
    });
    outroAudio.play().catch(() => {
      const lbl = bar.querySelector('span:nth-child(2)');
      if (lbl) lbl.innerHTML = '<strong style="color:#a3e635;cursor:pointer;">&#9654; Play Field Guide Intro</strong>';
      bar.style.cursor = 'pointer';
      bar.addEventListener('click', () => {
        outroAudio.play().catch(stopAll);
      }, { once: true });
      showAskSpotlight();
    });
  }
})();
