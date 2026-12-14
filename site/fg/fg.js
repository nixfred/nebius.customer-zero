/* ============================================================================
   nebius.nixfred.com/fg/ | Shared UI: Ctrl+K Global Search, Copy Code, Glossary Filter
   ============================================================================ */
(() => {
  'use strict';

  // 1. Copy-to-clipboard on every code block
  document.querySelectorAll('.fg-copy-btn').forEach((btn) => {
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

  // 2. Live Glossary / Table filter (Appendix A & C)
  const filterInput = document.getElementById('fg-filter-input');
  if (filterInput) {
    filterInput.addEventListener('input', () => {
      const q = filterInput.value.trim().toLowerCase();
      document.querySelectorAll('[data-filter-item]').forEach((el) => {
        const hay = (el.textContent || '').toLowerCase();
        el.hidden = Boolean(q && !hay.includes(q));
      });
    });
  }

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
    fab.innerHTML = '<span class="fg-chat-dot" aria-hidden="true"></span>Ask SA Guide (RAG Search)';

    const panel = document.createElement('div');
    panel.id = 'fg-chat-panel';
    panel.className = 'fg-chat-panel';
    panel.hidden = true;
    panel.innerHTML = `
      <div class="fg-chat-head">
        <div>
          <div class="fg-chat-title">Ask Nebius SA Field Guide</div>
          <div class="fg-chat-sub">Grounded Corpus Search (66 Chunks) &bull; LGMS-LLM Qwen3-14B v2 Ready</div>
        </div>
        <button type="button" class="fg-chat-close" id="fg-chat-close">ESC</button>
      </div>
      <div class="fg-chat-log" id="fg-chat-log">
        <div class="fg-msg bot">
          Instant grounded search over all 66 verified Field Guide chunks (pre-wired for our local <strong>LGMS-LLM Qwen3-14B v2</strong> model once training completes). Ask about H200/B200 silicon, vLLM 2x tuning, Soperator, Token Factory, FinOps, or Findings F1-F8.
        </div>
      </div>
      <form class="fg-chat-form" id="fg-chat-form">
        <input id="fg-chat-input" type="text" placeholder="e.g. How do we double vLLM decode speed?" autocomplete="off">
        <button type="submit">Ask</button>
      </form>
    `;
    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const toggle = () => {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) panel.querySelector('#fg-chat-input')?.focus();
    };
    fab.addEventListener('click', toggle);
    panel.querySelector('#fg-chat-close').addEventListener('click', () => { panel.hidden = true; });

    panel.querySelector('#fg-chat-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const inp = panel.querySelector('#fg-chat-input');
      const log = panel.querySelector('#fg-chat-log');
      const q = (inp.value || '').trim();
      if (!q) return;
      inp.value = '';

      const uEl = document.createElement('div');
      uEl.className = 'fg-msg user';
      uEl.textContent = q;
      log.appendChild(uEl);
      log.scrollTop = log.scrollHeight;

      const chunks = await loadCorpus();
      const top = rankChunks(chunks, q);
      const apiUrl = window.NEBIUS_FG_CHAT_API || localStorage.getItem('nebius_fg_chat_api') || '';

      const bEl = document.createElement('div');
      bEl.className = 'fg-msg bot';
      log.appendChild(bEl);

      if (apiUrl) {
        bEl.textContent = 'Querying LGMS-LLM (Qwen3-14B v2 FT+RAG)...';
        try {
          const ctxText = top.map((c) => `[${c.kind}: ${c.title} / ${c.section}] ${c.text}`).join('\n\n');
          const res = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: 'lgms-qwen3-14b-v2',
              messages: [
                { role: 'system', content: 'You are the Nebius Solutions Architect Field Guide assistant. Answer concisely using ONLY the provided Field Guide context. If not covered, say you do not have verified coverage in the guide.' },
                { role: 'user', content: `Context:\n${ctxText}\n\nQuestion: ${q}` },
              ],
              temperature: 0.2,
            }),
          });
          const data = await res.json();
          const ans = data?.choices?.[0]?.message?.content || 'No response from LGMS-LLM endpoint.';
          bEl.innerHTML = `${ans.replace(/</g, '&lt;').replace(/\n/g, '<br>')}` +
            (top.length ? '<div>' + top.map((c) => `<a class="fg-msg-cite" href="${c.url}">${c.kind}: ${c.section} &rarr;</a>`).join('') + '</div>' : '');
          log.scrollTop = log.scrollHeight;
          return;
        } catch (_) {
          // Fall back cleanly to grounded corpus retrieval
        }
      }

      if (!top.length) {
        bEl.innerHTML = 'I do not have verified coverage for that exact topic in the Nebius SA Field Guide corpus yet (abstained per Law 13). Try asking about <strong>H200 SXM</strong>, <strong>vLLM 2x tuning</strong>, <strong>Soperator</strong>, <strong>Token Factory</strong>, <strong>FinOps</strong>, or <strong>F1-F8</strong>.';
      } else {
        const lead = top[0];
        const snippet = lead.text.length > 320 ? lead.text.slice(0, 320).trim() + '...' : lead.text;
        bEl.innerHTML = `<strong>${lead.kind} (${lead.section}):</strong> ${snippet.replace(/</g, '&lt;')}` +
          '<div>' + top.map((c) => `<a class="fg-msg-cite" href="${c.url}">${c.kind}: ${c.section} &rarr;</a>`).join('') + '</div>';
      }
      log.scrollTop = log.scrollHeight;
    });
  }
  mountChatDock();

  // 5. Seamless 10-second Fred Walkthrough handoff outro when arriving at /fg/?tour=fg-outro
  const params = new URLSearchParams(window.location.search);
  if (params.get('tour') === 'fg-outro') {
    try {
      window.history.replaceState({}, '', window.location.pathname + window.location.hash);
    } catch (_) {}
    const bar = document.createElement('div');
    bar.id = 'fg-tour-outro-bar';
    bar.style.cssText = 'position:fixed;top:68px;left:50%;transform:translateX(-50%);z-index:160;display:inline-flex;align-items:center;gap:12px;padding:8px 16px;border-radius:999px;background:rgba(8,18,12,0.96);border:1px solid #a3e635;box-shadow:0 10px 28px rgba(0,0,0,0.65),0 0 18px rgba(163,230,53,0.35);font-family:var(--font-mono);font-size:0.76rem;color:#f1f5f9;';
    bar.innerHTML = '<span class="fg-chat-dot"></span><span><strong style="color:#a3e635;">FRED NIX:</strong> Welcome to the Nebius SA Field Guide</span><button type="button" id="fg-outro-stop" style="background:none;border:1px solid rgba(148,163,184,0.3);border-radius:6px;color:#94a3b8;font-family:inherit;font-size:0.68rem;padding:2px 7px;cursor:pointer;">ESC</button>';
    document.body.appendChild(bar);

    const outroAudio = new Audio('/audio/tour-fg-outro.mp3?v=20261214-3');
    const cleanup = () => {
      try { outroAudio.pause(); } catch (_) {}
      bar.remove();
    };
    outroAudio.onended = cleanup;
    outroAudio.onerror = cleanup;
    bar.querySelector('#fg-outro-stop').addEventListener('click', cleanup);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.contains(bar)) {
        e.preventDefault();
        cleanup();
      }
    });
    outroAudio.play().catch(() => {
      // If browser blocks autoplay after navigation, turn pill into a 1-click play button
      const lbl = bar.querySelector('span:nth-child(2)');
      if (lbl) lbl.innerHTML = '<strong style="color:#a3e635;cursor:pointer;">&#9654; Play 10s Field Guide Intro</strong>';
      bar.style.cursor = 'pointer';
      bar.addEventListener('click', () => {
        outroAudio.play().catch(cleanup);
      }, { once: true });
    });
  }
})();
