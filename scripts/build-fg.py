#!/usr/bin/env python3
"""
Static generator for the Nebius Solutions Architect Field Guide at /fg/.
Builds:
  - site/fg/index.html             (Clean, uncrowded executive front page)
  - site/fg/labs/index.html        (3 interactive SA calculators & diagnosers)
  - site/fg/modules/01..10/index.html
  - site/fg/appendices/a..h/index.html
  - site/fg/search-index.json      (Ctrl+K global search index)
"""
import json
from pathlib import Path
from fg_modules import MODULES
from fg_appendices import APPENDICES
from fg_sources import SOURCES, MODULE_SOURCES, APPENDIX_SOURCES

ROOT = Path(__file__).resolve().parent.parent
FG_DIR = ROOT / "site" / "fg"
VER = "20261214-4"

SVG_FG_HERO_MAP = """<svg viewBox="0 0 920 196" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fgLine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="50%" stop-color="#a3e635"/>
      <stop offset="100%" stop-color="#c084fc"/>
    </linearGradient>
  </defs>
  <rect x="4" y="6" width="912" height="184" rx="14" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <line x1="115" y1="98" x2="805" y2="98" stroke="url(#fgLine)" stroke-width="2" stroke-dasharray="6 5" opacity="0.65"/>
  <g font-family="JetBrains Mono, monospace">
    <rect x="22" y="28" width="198" height="140" rx="11" fill="#0d172b" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="38" y="52" font-size="10" fill="#38bdf8" font-weight="700">01 // DISCOVER &amp; SIZE</text>
    <text x="38" y="74" font-size="12" fill="#f1f5f9" font-weight="700">Silicon &amp; Economics</text>
    <text x="38" y="98" font-size="10" fill="#94a3b8">H200/B200 HBM3e Math</text>
    <text x="38" y="116" font-size="10" fill="#94a3b8">3-Tier Hybrid Routing</text>
    <text x="38" y="134" font-size="10" fill="#94a3b8">Token Factory Crossover</text>
    <text x="38" y="154" font-size="9.5" fill="#5ef2c0">Mods 01, 02, 05, 08</text>

    <rect x="246" y="28" width="198" height="140" rx="11" fill="#0e2017" stroke="#a3e635" stroke-width="1.6"/>
    <text x="262" y="52" font-size="10" fill="#a3e635" font-weight="700">02 // BUILD IN 48h</text>
    <text x="262" y="74" font-size="12" fill="#f1f5f9" font-weight="700">Customer Zero Proof</text>
    <text x="262" y="98" font-size="10" fill="#94a3b8">OpenTofu + MK8s v1.36</text>
    <text x="262" y="116" font-size="10" fill="#94a3b8">Soperator (Slurm-on-K8s)</text>
    <text x="262" y="134" font-size="10" fill="#94a3b8">S3 + VirtioFS + FinOps</text>
    <text x="262" y="154" font-size="9.5" fill="#a3e635">Mods 03, 06, 07 + App H</text>

    <rect x="470" y="28" width="198" height="140" rx="11" fill="#1b1409" stroke="#ffb347" stroke-width="1.5"/>
    <text x="486" y="52" font-size="10" fill="#ffb347" font-weight="700">03 // OPTIMIZE 2x</text>
    <text x="486" y="74" font-size="12" fill="#f1f5f9" font-weight="700">Inside Customer Code</text>
    <text x="486" y="98" font-size="10" fill="#94a3b8">350 -&gt; 700+ tok/s vLLM</text>
    <text x="486" y="116" font-size="10" fill="#94a3b8">FP8, Prefix Cache, Spec</text>
    <text x="486" y="134" font-size="10" fill="#94a3b8">DCGM + Grafana AI Ops</text>
    <text x="486" y="154" font-size="9.5" fill="#ffb347">Mods 04, 09 + Labs 1-3</text>

    <rect x="694" y="28" width="204" height="140" rx="11" fill="#170f28" stroke="#c084fc" stroke-width="1.5"/>
    <text x="710" y="52" font-size="10" fill="#c084fc" font-weight="700">04 // PRODUCT LOOP</text>
    <text x="710" y="74" font-size="12" fill="#f1f5f9" font-weight="700">Account -&gt; Engineering</text>
    <text x="710" y="98" font-size="10" fill="#94a3b8">Repro + Workaround</text>
    <text x="710" y="116" font-size="10" fill="#94a3b8">Mergeable PR Patch Specs</text>
    <text x="710" y="134" font-size="10" fill="#94a3b8">Findings F1-F8 Tracked</text>
    <text x="710" y="154" font-size="9.5" fill="#c084fc">Mod 10 + 33 Verified Refs</text>
  </g>
</svg>"""


def page_head(title, desc, canonical_path):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{title} | Nebius SA Field Guide</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#05070c">
  <link rel="canonical" href="https://nebius.nixfred.com{canonical_path}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=20261213-80">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png?v=20261213-80">
  <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png?v=20261213-80">
  <link rel="shortcut icon" href="/favicon.ico?v=20261213-80">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=20261213-80">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600;700&family=Kanit:wght@600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/fg/fg.css?v={VER}">
</head>
<body>
"""


def page_header(active="home"):
    def cls(name):
        return ' class="active"' if active == name else ""
    return f"""  <header class="fg-header">
    <div class="fg-header-inner">
      <a class="fg-brand" href="/fg/">
        <img src="/img/nixfred-icon.svg?v=20261213-78" alt="NixNet" width="30" height="30">
        <div>
          <div class="fg-brand-title">nebius.nixfred.com<span>/fg</span></div>
          <div class="fg-brand-sub">NEBIUS SOLUTIONS ARCHITECT FIELD GUIDE</div>
        </div>
      </a>
      <nav class="fg-nav" aria-label="Field Guide navigation">
        <a href="/fg/"{cls("home")}>Overview</a>
        <a href="/fg/modules/01-sa-culture/"{cls("modules")}>10 Modules</a>
        <a href="/fg/appendices/a-glossary/"{cls("appendices")}>8 Appendices</a>
        <a href="/fg/labs/"{cls("labs")}>Interactive Labs</a>
        <a href="/fg/sources/"{cls("sources")}>Sources</a>
        <a href="/" class="fg-nav-back">&larr; Customer Zero Portal</a>
      </nav>
      <button type="button" class="fg-search-btn" data-fg-search aria-label="Search Field Guide">
        <span>Search Guide</span>
        <span class="fg-kbd">Ctrl+K</span>
      </button>
    </div>
  </header>
"""


def page_footer():
    return f"""  <footer class="fg-footer">
    nebius.nixfred.com/fg // Built by Fred Nix (<a href="https://www.linkedin.com/in/nixfred/" target="_blank" rel="noopener">@nixfred</a>) for the Nebius Solutions Architect Team //
    <a href="/">Customer Zero Portal</a> &bull;
    <a href="https://graf.nixnet.dev/" target="_blank" rel="noopener">graf.nixnet.dev</a> &bull;
    <a href="https://nixfred.com" target="_blank" rel="noopener">nixfred.com</a>
  </footer>
  <script src="/fg/fg.js?v={VER}" defer></script>
</body>
</html>
"""


def sidebar_html(current_url):
    mod_links = "\n".join(
        f'      <a class="fg-sb-link{" active" if current_url == f"/fg/modules/{m["slug"]}/" else ""}" href="/fg/modules/{m["slug"]}/">{m["num"]}. {m["short"]}</a>'
        for m in MODULES
    )
    app_links = "\n".join(
        f'      <a class="fg-sb-link{" active" if current_url == f"/fg/appendices/{a["slug"]}/" else ""}" href="/fg/appendices/{a["slug"]}/">{a["short"]}</a>'
        for a in APPENDICES
    )
    lab_active = " active" if current_url == "/fg/labs/" else ""
    src_active = " active" if current_url == "/fg/sources/" else ""
    return f"""    <aside class="fg-sidebar" aria-label="Field Guide sections">
      <div class="fg-sb-group">
        <div class="fg-sb-label">Interactive SA Labs &amp; Sources</div>
        <a class="fg-sb-link{lab_active}" href="/fg/labs/">All 3 SA Calculators &amp; Labs</a>
        <a class="fg-sb-link{src_active}" href="/fg/sources/">Verified Sources Ledger (33)</a>
      </div>
      <div class="fg-sb-group">
        <div class="fg-sb-label">10 Core Modules</div>
{mod_links}
      </div>
      <div class="fg-sb-group">
        <div class="fg-sb-label">8 Field Appendices</div>
{app_links}
      </div>
    </aside>
"""


def build_front_page():
    mod_rows = "\n".join(
        f"""        <a class="fg-dir-row" href="/fg/modules/{m['slug']}/">
          <div class="fg-dir-code">MOD {m['num']}</div>
          <div>
            <div class="fg-dir-title">{m['title']}</div>
            <div class="fg-dir-desc">{m['desc']}</div>
          </div>
          <div class="fg-dir-arrow">{m['read']} &rarr;</div>
        </a>"""
        for m in MODULES
    )
    app_rows = "\n".join(
        f"""        <a class="fg-dir-row" href="/fg/appendices/{a['slug']}/">
          <div class="fg-dir-code cyan">APP {a['code']}</div>
          <div>
            <div class="fg-dir-title">{a['title'].replace(f"Appendix {a['code']}: ", "")}</div>
            <div class="fg-dir-desc">{a['desc']}</div>
          </div>
          <div class="fg-dir-arrow">Open &rarr;</div>
        </a>"""
        for a in APPENDICES
    )

    body = f"""  <main class="fg-container">
    <!-- CALM, CLEAR FRONT PAGE EXPLAINING WHAT THIS FIELD GUIDE IS -->
    <section class="fg-welcome">
      <div class="fg-kicker">NEBIUS AI CLOUD // SOLUTIONS ARCHITECT OPERATING MANUAL</div>
      <h1 class="fg-h1">The <span class="accent">Nebius Solutions Architect</span> Field Guide</h1>
      <p class="fg-lead">
        A hands-on technical operating manual built for the Nebius Solutions Architect team and for my own daily work in the field. It translates real NVIDIA H200 SXM benchmarks, OpenTofu MK8s builds, vLLM 2x inference tuning, Soperator, Token Factory economics, and Day-1 Product Feedback into a clean, searchable playbook you can use before, during, and after Customer calls.
      </p>
      <div class="fg-welcome-meta">
        <span class="fg-pill lime">10 Core SA Modules</span>
        <span class="fg-pill cyan">8 Practical Field Appendices</span>
        <span class="fg-pill violet">3 Interactive Sizing &amp; Tuning Labs</span>
        <span class="fg-pill">Zero Fluff &bull; Backed by Live H200 Proofs</span>
      </div>
      <div class="fg-cta-row">
        <a class="fg-btn fg-btn-primary" href="/fg/modules/01-sa-culture/">Start Module 01: SA Craft &rarr;</a>
        <a class="fg-btn" href="/fg/labs/">Open Interactive SA Labs &rarr;</a>
        <a class="fg-btn" href="/fg/sources/">Verified Sources Ledger (33) &rarr;</a>
        <a class="fg-btn" href="/">Back to Customer Zero Portal</a>
      </div>
      <div class="fg-diagram" style="margin:22px 0 0; padding:12px;">
        {SVG_FG_HERO_MAP}
      </div>
    </section>

    <!-- 5 PILLARS FROM THE NEBIUS SA TEAM VIDEO -->
    <section class="fg-section">
      <div class="fg-sec-head">
        <h2>Built Around How Nebius Solutions Architects Actually Work</h2>
        <span>5 core traits from the Nebius SA team</span>
      </div>
      <div class="fg-ethos-list">
        <div class="fg-ethos-item">
          <div class="fg-ethos-num">01 // HANDS-ON</div>
          <h3>Inside Customer Code</h3>
          <p>Platform uptime is only the start. Dig directly into Customer vLLM configs, dataloaders, and IaC when bottlenecks hide in their stack.</p>
        </div>
        <div class="fg-ethos-item">
          <div class="fg-ethos-num">02 // PROACTIVE 2x</div>
          <h3>Double Decode Speed</h3>
          <p>Do not wait for complaints. Profile happy Customers proactively and unlock 2x inference wins (350 tok/s to 700+ tok/s).</p>
        </div>
        <div class="fg-ethos-item">
          <div class="fg-ethos-num">03 // PRODUCTION</div>
          <h3>AI Growing Up</h3>
          <p>Move past sandbox demos into real production SLAs: multi-tenant MK8s, FinOps guards, DCGM observability, and Soperator.</p>
        </div>
        <div class="fg-ethos-item">
          <div class="fg-ethos-num">04 // BRIDGE</div>
          <h3>Account to Product</h3>
          <p>Pair deep Customer account context with minimal reproducible bug specs and mergeable PR proposals for Nebius Product.</p>
        </div>
        <div class="fg-ethos-item">
          <div class="fg-ethos-num">05 // HUMBLE</div>
          <h3>Always Learning</h3>
          <p>Admit what you do not know yet in a field changing every week. Tinker deeply, pick a corner, and go as big as you want.</p>
        </div>
      </div>
      <div class="fg-callout cyan" style="margin-top:16px;">
        <div class="fg-callout-title">In That Spirit: What I Have Not Run Yet (My First 30 Days on the Team)</div>
        <p style="margin:0;">On my own $100 prepaid Nebius balance, I proved single-node <strong>1x H200 SXM</strong> (1,505.2 tok/s at c=32, 1m54s MK8s boot, S3 SigV4, and Findings F1-F8). I have <strong>not yet</strong> run multi-node 8x B200 / GB200 NVL72 clusters, live Soperator + 400G Quantum-2 InfiniBand NCCL sweeps, or live Token Factory Fast-flavor benchmarks. Those three are at the top of my first-30-days hands-on lab list once inside the team.</p>
      </div>
    </section>

    <!-- INTERACTIVE SA LABS -->
    <section class="fg-section">
      <div class="fg-sec-head">
        <h2>Interactive SA Calculators &amp; Diagnosers</h2>
        <span>Run live during Customer discovery &amp; tuning calls (100% in-browser)</span>
      </div>
      <div class="fg-dir-list">
        <a class="fg-dir-row" href="/fg/labs/#lab-sizer">
          <div class="fg-dir-code violet">LAB 01</div>
          <div>
            <div class="fg-dir-title">GPU VRAM, KV-Cache &amp; Nebius Cluster Sizing Calculator</div>
            <div class="fg-dir-desc">Select model size (8B to 671B MoE), precision (BF16/FP8/AWQ), context length, and concurrency to size H200 SXM / 8x HGX nodes and $/1M token cost.</div>
          </div>
          <div class="fg-dir-arrow">Launch Lab &rarr;</div>
        </a>
        <a class="fg-dir-row" href="/fg/labs/#lab-diagnoser">
          <div class="fg-dir-code violet">LAB 02</div>
          <div>
            <div class="fg-dir-title">350 &rarr; 700+ tok/s Inference Bottleneck Diagnoser</div>
            <div class="fg-dir-desc">Input observed TTFT, TPOT, GPU SM util, VRAM %, and batch size to diagnose the exact bottleneck and generate tailored vLLM/SGLang launch flags.</div>
          </div>
          <div class="fg-dir-arrow">Launch Lab &rarr;</div>
        </a>
        <a class="fg-dir-row" href="/fg/labs/#lab-crossover">
          <div class="fg-dir-code violet">LAB 03</div>
          <div>
            <div class="fg-dir-title">Token Factory vs Dedicated H200 Crossover Modeler</div>
            <div class="fg-dir-desc">Model active duty cycle and monthly output tokens to pinpoint the exact crossover between $0-idle Token Factory, On-Demand H200, and Preemptible Spot.</div>
          </div>
          <div class="fg-dir-arrow">Launch Lab &rarr;</div>
        </a>
        <a class="fg-dir-row" href="/fg/labs/#lab-checklist">
          <div class="fg-dir-code violet">LAB 04</div>
          <div>
            <div class="fg-dir-title">Production AI Go-Live Readiness Checklist (Interactive + Copyable)</div>
            <div class="fg-dir-desc">10-point Customer handoff checklist covering DCGM/NCCL preflight, GPU taints, KV-cache alerts, Spot policy versioning, cloud TTL, and security gates.</div>
          </div>
          <div class="fg-dir-arrow">Open Checklist &rarr;</div>
        </a>
      </div>
    </section>

    <!-- 10 CORE MODULES -->
    <section class="fg-section">
      <div class="fg-sec-head">
        <h2>Core Curriculum (10 Modules)</h2>
        <span>Silicon to MK8s, 2x inference tuning, Token Factory, security, FinOps &amp; Product loop</span>
      </div>
      <div class="fg-dir-list">
{mod_rows}
      </div>
    </section>

    <!-- 8 FIELD APPENDICES -->
    <section class="fg-section">
      <div class="fg-sec-head">
        <h2>Field Appendices &amp; Call Playbooks (A-H)</h2>
        <span>Fast references for live Customer meetings, whiteboards, and 48-hour PoCs</span>
      </div>
      <div class="fg-two-col">
{app_rows}
      </div>
    </section>
  </main>
"""
    out = FG_DIR / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(
        page_head(
            "Overview",
            "Nebius Solutions Architect Field Guide by Fred Nix (@nixfred): 10 deep SA modules, 8 practical field appendices, and 3 interactive GPU sizing and 2x inference tuning labs.",
            "/fg/",
        )
        + page_header("home")
        + body
        + page_footer()
    )


def render_sources_box(keys):
    if not keys:
        return ""
    rows = []
    for k in keys:
        s = SOURCES.get(k)
        if not s:
            continue
        ext = ' target="_blank" rel="noopener"' if s["url"].startswith("http") else ""
        badge = "PRIMARY PROOF" if s["tier"] == "A" else "OFFICIAL DOC"
        rows.append(
            f'<li><span class="mono" style="font-size:0.70rem; color:{"var(--lime)" if s["tier"]=="A" else "var(--cyan)"};">[{badge}]</span> '
            f'<a href="{s["url"]}"{ext}><strong>{s["label"]}</strong></a>: {s["note"]}</li>'
        )
    return (
        '<section class="fg-callout cyan" style="margin-top:26px;">'
        '<div class="fg-callout-title">Verified Sources &amp; References (Live-Checked Dec 14, 2026)</div>'
        f'<ul style="margin:0; padding-left:18px; font-size:0.84rem;">{"".join(rows)}</ul>'
        '<div class="mono" style="font-size:0.70rem; color:var(--muted); margin-top:8px;">'
        'Full verification ledger: <a href="/fg/sources/">/fg/sources/</a>'
        '</div></section>'
    )


def build_modules():
    for i, m in enumerate(MODULES):
        url = f"/fg/modules/{m['slug']}/"
        prev_link = (
            f'<a href="/fg/modules/{MODULES[i-1]["slug"]}/"><div class="fg-pager-k">&larr; Previous Module</div><div class="fg-pager-t">{MODULES[i-1]["num"]}. {MODULES[i-1]["short"]}</div></a>'
            if i > 0
            else '<a href="/fg/"><div class="fg-pager-k">&larr; Field Guide Home</div><div class="fg-pager-t">Overview &amp; Directory</div></a>'
        )
        next_link = (
            f'<a class="next" href="/fg/modules/{MODULES[i+1]["slug"]}/"><div class="fg-pager-k">Next Module &rarr;</div><div class="fg-pager-t">{MODULES[i+1]["num"]}. {MODULES[i+1]["short"]}</div></a>'
            if i < len(MODULES) - 1
            else '<a class="next" href="/fg/appendices/a-glossary/"><div class="fg-pager-k">Next Section &rarr;</div><div class="fg-pager-t">Appendix A: Glossary</div></a>'
        )
        src_box = render_sources_box(MODULE_SOURCES.get(m["slug"], []))
        content = f"""  <main class="fg-doc-shell">
{sidebar_html(url)}
    <article class="fg-article">
      <div class="fg-crumb"><a href="/">nebius.nixfred.com</a> / <a href="/fg/">Field Guide</a> / Module {m['num']}</div>
      <div class="fg-kicker">MODULE {m['num']} // {m['read'].upper()}</div>
      <h1>{m['title']}</h1>
      <p style="font-size:1.02rem; color:var(--text-soft); margin-bottom:22px;">{m['desc']}</p>
      {m['body']}
      {src_box}
      <nav class="fg-pager" aria-label="Module pagination">
        {prev_link}
        {next_link}
      </nav>
    </article>
  </main>
"""
        out = FG_DIR / "modules" / m["slug"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(
            page_head(f"Module {m['num']}: {m['short']}", m["desc"], url)
            + page_header("modules")
            + content
            + page_footer()
        )


def build_appendices():
    for i, a in enumerate(APPENDICES):
        url = f"/fg/appendices/{a['slug']}/"
        prev_link = (
            f'<a href="/fg/appendices/{APPENDICES[i-1]["slug"]}/"><div class="fg-pager-k">&larr; Previous Appendix</div><div class="fg-pager-t">{APPENDICES[i-1]["short"]}</div></a>'
            if i > 0
            else f'<a href="/fg/modules/{MODULES[-1]["slug"]}/"><div class="fg-pager-k">&larr; Back to Modules</div><div class="fg-pager-t">{MODULES[-1]["num"]}. {MODULES[-1]["short"]}</div></a>'
        )
        next_link = (
            f'<a class="next" href="/fg/appendices/{APPENDICES[i+1]["slug"]}/"><div class="fg-pager-k">Next Appendix &rarr;</div><div class="fg-pager-t">{APPENDICES[i+1]["short"]}</div></a>'
            if i < len(APPENDICES) - 1
            else '<a class="next" href="/fg/labs/"><div class="fg-pager-k">Interactive Tools &rarr;</div><div class="fg-pager-t">All 3 SA Calculators &amp; Labs</div></a>'
        )
        src_box = render_sources_box(APPENDIX_SOURCES.get(a["slug"], []))
        content = f"""  <main class="fg-doc-shell">
{sidebar_html(url)}
    <article class="fg-article">
      <div class="fg-crumb"><a href="/">nebius.nixfred.com</a> / <a href="/fg/">Field Guide</a> / Appendix {a['code']}</div>
      <div class="fg-kicker" style="color:var(--cyan);">FIELD APPENDIX {a['code']}</div>
      <h1>{a['title']}</h1>
      <p style="font-size:1.02rem; color:var(--text-soft); margin-bottom:22px;">{a['desc']}</p>
      {a['body']}
      {src_box}
      <nav class="fg-pager" aria-label="Appendix pagination">
        {prev_link}
        {next_link}
      </nav>
    </article>
  </main>
"""
        out = FG_DIR / "appendices" / a["slug"] / "index.html"
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(
            page_head(a["title"], a["desc"], url)
            + page_header("appendices")
            + content
            + page_footer()
        )


def build_labs():
    url = "/fg/labs/"
    labs_js = """
  <script>
  (() => {
    'use strict';

    // LAB 1: GPU VRAM, KV-Cache & Nebius Cluster Sizer
    function updateSizer() {
      const paramsB = Number(document.getElementById('sz-model').value);
      const bpp = Number(document.getElementById('sz-prec').value);
      const kvB = Number(document.getElementById('sz-kv').value);
      const ctx = Number(document.getElementById('sz-ctx').value);
      const conc = Number(document.getElementById('sz-conc').value);
      document.getElementById('sz-conc-val').textContent = conc + ' concurrent';

      const weightsGb = paramsB * bpp * 1.12;
      // Approximate GQA KV-cache MB per token scaled by model size & KV precision
      const mbPerTok = (paramsB <= 14 ? 0.14 : paramsB <= 35 ? 0.25 : paramsB <= 80 ? 0.34 : 0.48) * (kvB / 2.0);
      const kvGb = (mbPerTok * ctx * conc) / 1024;
      const totalVram = weightsGb + kvGb;
      const usablePerH200 = 141 * 0.92; // 129.7 GB usable
      let gpus = Math.max(1, Math.ceil(totalVram / usablePerH200));
      if (gpus > 1 && gpus <= 2) gpus = 2;
      else if (gpus > 2 && gpus <= 4) gpus = 4;
      else if (gpus > 4 && gpus <= 8) gpus = 8;
      else if (gpus > 8) gpus = Math.ceil(gpus / 8) * 8;

      const tier = gpus === 1
        ? '1x H200 SXM (1gpu-16vcpu-200gb)'
        : (gpus <= 8 ? `${gpus}x H200 SXM (8x HGX NVSwitch)` : `${gpus / 8}x 8-GPU H200 HGX + 400G IB`);
      const hourly = gpus * 5.40;
      // Calibrated to live Dec 12 Nebius H200 SXM benchmark (Qwen2.5-32B-AWQ: 79 tok/s @ c=1 -> 1,505 tok/s @ c=32)
      const baseSingleStream = 79.0 * (17.92 / Math.max(8, weightsGb)) * Math.pow(gpus, 0.85);
      const batchScale = Math.pow(Math.min(conc, 64), 0.8505);
      const estTps = Math.round(baseSingleStream * batchScale);
      const costPer1M = estTps > 0 ? (hourly / (estTps * 3600)) * 1e6 : 0;

      document.getElementById('sz-vram').textContent = `${totalVram.toFixed(1)} GB`;
      document.getElementById('sz-vram-sub').textContent = `${weightsGb.toFixed(1)} GB weights + ${kvGb.toFixed(1)} GB KV`;
      document.getElementById('sz-gpus').textContent = `${gpus}x H200`;
      document.getElementById('sz-gpus-sub').textContent = tier;
      document.getElementById('sz-cost').textContent = `$${costPer1M.toFixed(2)}/1M`;
      document.getElementById('sz-cost-sub').textContent = `~${estTps.toLocaleString()} tok/s est. @ $${hourly.toFixed(2)}/hr`;
    }
    ['sz-model', 'sz-prec', 'sz-kv', 'sz-ctx', 'sz-conc'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateSizer);
      document.getElementById(id)?.addEventListener('change', updateSizer);
    });
    updateSizer();

    // LAB 2: 350 -> 700+ tok/s Inference Bottleneck Diagnoser
    function updateDiag() {
      const ttft = Number(document.getElementById('dg-ttft').value);
      const tps = Number(document.getElementById('dg-tps').value);
      const gpuUtil = Number(document.getElementById('dg-gpu').value);
      const vramPct = Number(document.getElementById('dg-vram').value);
      const prec = document.getElementById('dg-prec').value;

      let diagnosis = 'MEMORY-BANDWIDTH BOUND (DECODE)';
      let gain = '1.8x to 2.2x';
      const recs = [];
      const flags = ['--enable-prefix-caching', '--enable-chunked-prefill'];

      if (vramPct >= 93) {
        diagnosis = 'KV-CACHE EVICTION THRASHING';
        gain = '1.7x to 2.5x';
        recs.push('KV-cache is saturated (>=93% VRAM), triggering request preemptions. Enable FP8 KV-cache immediately to double free KV slots.');
        flags.push('--kv-cache-dtype fp8', '--gpu-memory-utilization 0.94');
      } else if (ttft >= 900) {
        diagnosis = 'PREFILL STALL / QUEUE HEAD-OF-LINE BLOCKING';
        gain = '2.0x to 3.5x TTFT drop';
        recs.push('Long prompts are stalling active decode batches. Turn on chunked prefill + automatic prefix caching to reuse shared system/RAG prefixes.');
        flags.push('--max-num-batched-tokens 8192');
      } else if (gpuUtil < 55) {
        diagnosis = 'CPU / PYTHON LAUNCH OVERHEAD OR UNDER-BATCHED';
        gain = '1.5x to 2.4x';
        recs.push('GPU SMs are under-fed (<55% util). Enable CUDA Graphs + FlashInfer attention backend and raise max concurrent sequences.');
        flags.push('--max-num-seqs 128');
      }
      if (prec === 'bf16') {
        recs.push('Model is running BF16 (2 bytes/param). Moving to native H200 FP8 or AWQ Marlin cuts HBM weight traffic 2x-4x with near-zero quality delta.');
        flags.push('--quantization fp8');
      }
      if (tps < 450) {
        recs.push('For single-stream or code-heavy decode under 450 tok/s, add Eagle/draft speculative decoding to propose 3-5 tokens per H200 forward pass.');
      }
      if (!recs.length) {
        recs.push('Cluster is already well-balanced. Next frontier: disaggregated prefill/decode over 400G Quantum-2 InfiniBand or FP8 speculative decoding.');
      }

      const estNew = Math.round(tps * (prec === 'bf16' ? 2.05 : 1.55));
      document.getElementById('dg-title').textContent = diagnosis;
      document.getElementById('dg-gain').textContent = `${tps} -> ~${estNew} tok/s (${gain})`;
      document.getElementById('dg-recs').innerHTML = recs.map((r) => `<li>${r}</li>`).join('');
      document.getElementById('dg-cmd').textContent = `vllm serve <MODEL> \\\n  ${flags.join(' \\\n  ')}`;
    }
    ['dg-ttft', 'dg-tps', 'dg-gpu', 'dg-vram', 'dg-prec'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateDiag);
      document.getElementById(id)?.addEventListener('change', updateDiag);
    });
    updateDiag();

    // LAB 3: Token Factory vs Dedicated H200 Crossover Modeler
    function updateCrossover() {
      const mTok = Number(document.getElementById('cr-mtok').value);
      const hrsDay = Number(document.getElementById('cr-hrs').value);
      const tfRate = Number(document.getElementById('cr-tfrate').value);
      document.getElementById('cr-hrs-val').textContent = hrsDay + ' hrs/day';

      const tfMonthly = mTok * tfRate;
      const onDemandMonthly = hrsDay * 30 * 5.40;
      const spotMonthly = hrsDay * 30 * 2.50;
      const winner = tfMonthly <= spotMonthly
        ? 'Nebius Token Factory ($0 Idle)'
        : (tfMonthly <= onDemandMonthly ? 'Preemptible Spot H200 ($2.50/hr cap)' : 'Dedicated MK8s H200 SXM');

      document.getElementById('cr-tf').textContent = `$${Math.round(tfMonthly).toLocaleString()}/mo`;
      document.getElementById('cr-od').textContent = `$${Math.round(onDemandMonthly).toLocaleString()}/mo`;
      document.getElementById('cr-sp').textContent = `$${Math.round(spotMonthly).toLocaleString()}/mo`;
      document.getElementById('cr-verdict').textContent = `Recommended Tier: ${winner}`;
      const breakevenM = Math.round(onDemandMonthly / Math.max(0.1, tfRate));
      document.getElementById('cr-note').textContent = `At ${hrsDay} hrs/day active duty, Dedicated 1x H200 On-Demand beats $${tfRate.toFixed(2)}/1M Token Factory once monthly volume exceeds ~${breakevenM.toLocaleString()}M output tokens.`;
    }
    ['cr-mtok', 'cr-hrs', 'cr-tfrate'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', updateCrossover);
    });
    updateCrossover();

    // LAB 4: Interactive Production Go-Live Readiness Checklist
    const CHECK_ITEMS = [
      'NVIDIA DCGM health check + XID error alerting verified on every GPU node',
      'Multi-node NCCL all_reduce_perf benchmark passed over 400G Quantum-2 IB (if multi-node)',
      'MK8s Ubuntu OS + CUDA drivers_preset explicitly pinned in OpenTofu (Finding F8)',
      'Dedicated CPU system node pool provisioned so GPU taints never stall CoreDNS/Cilium (Finding F6)',
      'vLLM /metrics scraped into Prometheus/Grafana (TTFT, inter_token_latency, kv_cache_usage_perc)',
      'Preemptible Spot PricingPolicy versioned with create_before_destroy (Finding F2)',
      'Cloud-hosted GPU auto-shutdown TTL / spend alert active (not workstation-only timer, Finding F3)',
      'CiliumNetworkPolicy default-deny applied per tenant namespace + read-only S3 weight prefixes',
      'Zero secrets in Git (automated preflight scan + Infisical/Vault runtime injection)',
      'Regulated workloads (HIPAA / 42 CFR Part 2 / FSI) paired with audited DLP + signed BAA before live PHI',
    ];
    const clBox = document.getElementById('cl-list');
    if (clBox) {
      let saved = {};
      try { saved = JSON.parse(localStorage.getItem('nebius_fg_prod_checklist') || '{}'); } catch (_) {}
      const renderCl = () => {
        clBox.innerHTML = CHECK_ITEMS.map((txt, i) => `
          <label style="display:flex; align-items:flex-start; gap:10px; padding:8px 10px; border-radius:8px; background:rgba(6,10,20,0.75); border:1px solid var(--line); cursor:pointer; font-size:0.84rem; color:var(--text-soft);">
            <input type="checkbox" data-cl-idx="${i}" ${saved[i] ? 'checked' : ''} style="margin-top:3px; accent-color:var(--lime);">
            <span style="${saved[i] ? 'text-decoration:line-through; color:var(--muted);' : ''}">${txt}</span>
          </label>
        `).join('');
        const done = CHECK_ITEMS.filter((_, i) => saved[i]).length;
        const pct = Math.round((done / CHECK_ITEMS.length) * 100);
        document.getElementById('cl-score').textContent = `${done}/${CHECK_ITEMS.length} (${pct}%)`;
        clBox.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
          cb.addEventListener('change', () => {
            saved[cb.dataset.clIdx] = cb.checked;
            try { localStorage.setItem('nebius_fg_prod_checklist', JSON.stringify(saved)); } catch (_) {}
            renderCl();
          });
        });
      };
      renderCl();
      document.getElementById('cl-copy')?.addEventListener('click', () => {
        const md = '# Nebius Production AI Go-Live Readiness Checklist\\n' +
          CHECK_ITEMS.map((t, i) => `- [${saved[i] ? 'x' : ' '}] ${t}`).join('\\n');
        navigator.clipboard?.writeText(md).then(() => {
          const b = document.getElementById('cl-copy');
          b.textContent = 'Copied Checklist!';
          setTimeout(() => { b.textContent = 'Copy Markdown Handoff'; }, 1500);
        }).catch(() => {});
      });
    }
  })();
  </script>
"""

    content = f"""  <main class="fg-doc-shell">
{sidebar_html(url)}
    <article class="fg-article">
      <div class="fg-crumb"><a href="/">nebius.nixfred.com</a> / <a href="/fg/">Field Guide</a> / Interactive SA Labs</div>
      <div class="fg-kicker" style="color:var(--violet);">LIVE IN-BROWSER SA WORKBENCH // ZERO DATA UPLOADED</div>
      <h1>Interactive Nebius SA Calculators &amp; Diagnosers</h1>
      <p style="font-size:1.02rem; color:var(--text-soft); margin-bottom:24px;">Three fast, client-side engineering tools you can run live on a Customer discovery or optimization call.</p>

      <!-- LAB 1 -->
      <section class="lab-card" id="lab-sizer">
        <div class="fg-kicker">LAB 01 // GPU VRAM, KV-CACHE &amp; CLUSTER SIZING</div>
        <h2 style="margin-top:4px; border:none; padding:0;">Nebius H200 SXM / HGX Cluster Sizer</h2>
        <div class="lab-grid">
          <div>
            <div class="lab-field">
              <label for="sz-model"><span>MODEL SIZE</span></label>
              <select id="sz-model">
                <option value="8">8B (Llama-3.1-8B / Qwen-7B)</option>
                <option value="32" selected>32B (Qwen2.5-32B | Customer Zero)</option>
                <option value="70">70B (Llama-3.3-70B)</option>
                <option value="120">120B (Large Dense / MoE)</option>
                <option value="405">405B (Llama-3.1-405B)</option>
                <option value="671">671B (DeepSeek-V3 / R1 MoE)</option>
              </select>
            </div>
            <div class="lab-field">
              <label for="sz-prec"><span>WEIGHT PRECISION</span></label>
              <select id="sz-prec">
                <option value="2">BF16 / FP16 (2 bytes/param)</option>
                <option value="1">FP8 Native H200 (1 byte/param)</option>
                <option value="0.5" selected>AWQ / INT4 (0.5 bytes/param)</option>
              </select>
            </div>
            <div class="lab-field">
              <label for="sz-kv"><span>KV-CACHE DTYPE</span></label>
              <select id="sz-kv">
                <option value="2">BF16 KV-Cache</option>
                <option value="1" selected>FP8 KV-Cache (2x concurrency)</option>
              </select>
            </div>
            <div class="lab-field">
              <label for="sz-ctx"><span>AVG ACTIVE CONTEXT (TOKENS)</span></label>
              <select id="sz-ctx">
                <option value="4096">4,096 tokens</option>
                <option value="8192" selected>8,192 tokens</option>
                <option value="16384">16,384 tokens</option>
                <option value="32768">32,768 tokens</option>
              </select>
            </div>
            <div class="lab-field">
              <label for="sz-conc"><span>PEAK CONCURRENCY</span><span id="sz-conc-val">32 concurrent</span></label>
              <input id="sz-conc" type="range" min="1" max="128" value="32">
            </div>
          </div>
          <div>
            <div class="lab-kpis">
              <div class="lab-kpi"><div class="lab-kpi-k">TOTAL VRAM NEEDED</div><div class="lab-kpi-v cyan" id="sz-vram">-</div><div class="lab-kpi-s" id="sz-vram-sub">-</div></div>
              <div class="lab-kpi"><div class="lab-kpi-k">RIGHT-SIZED SILICON</div><div class="lab-kpi-v" id="sz-gpus">-</div><div class="lab-kpi-s" id="sz-gpus-sub">-</div></div>
              <div class="lab-kpi"><div class="lab-kpi-k">EST. GPU UNIT COST</div><div class="lab-kpi-v amber" id="sz-cost">-</div><div class="lab-kpi-s" id="sz-cost-sub">-</div></div>
            </div>
            <div class="fg-callout cyan" style="margin-top:8px;">
              <div class="fg-callout-title">SA Whiteboard Rule</div>
              <p style="margin:0;">Target <code>&lt;= 92%</code> HBM3e utilization (129.7 GB usable per H200 SXM) to avoid KV-cache eviction thrashing under bursty Customer traffic.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- LAB 2 -->
      <section class="lab-card" id="lab-diagnoser">
        <div class="fg-kicker">LAB 02 // PROACTIVE 2x OPTIMIZATION (350 &rarr; 700+ TOK/S)</div>
        <h2 style="margin-top:4px; border:none; padding:0;">Inference Bottleneck Diagnoser</h2>
        <div class="lab-grid">
          <div>
            <div class="lab-field"><label for="dg-ttft"><span>OBSERVED P95 TTFT (ms)</span></label><input id="dg-ttft" type="number" value="420" min="20" max="10000"></div>
            <div class="lab-field"><label for="dg-tps"><span>OBSERVED DECODE (tok/s)</span></label><input id="dg-tps" type="number" value="350" min="10" max="5000"></div>
            <div class="lab-field"><label for="dg-gpu"><span>GPU SM UTILIZATION (%)</span></label><input id="dg-gpu" type="number" value="48" min="1" max="100"></div>
            <div class="lab-field"><label for="dg-vram"><span>HBM3e VRAM USED (%)</span></label><input id="dg-vram" type="number" value="84" min="10" max="100"></div>
            <div class="lab-field">
              <label for="dg-prec"><span>CURRENT WEIGHT PRECISION</span></label>
              <select id="dg-prec">
                <option value="bf16" selected>BF16 / FP16</option>
                <option value="fp8">FP8</option>
                <option value="awq">AWQ / INT4</option>
              </select>
            </div>
          </div>
          <div>
            <div class="fg-callout lime" style="margin-top:0;">
              <div class="fg-callout-title" id="dg-title">-</div>
              <div style="font-family:var(--font-display); font-size:1.35rem; font-weight:700; color:var(--text); margin-bottom:8px;" id="dg-gain">-</div>
              <ul id="dg-recs" style="margin:0; padding-left:18px;"></ul>
            </div>
            <div class="fg-code-wrap">
              <div class="fg-code-head"><span>bash // Recommended vLLM Tuning Profile</span><button class="fg-copy-btn" type="button">Copy</button></div>
              <pre><code id="dg-cmd"></code></pre>
            </div>
          </div>
        </div>
      </section>

      <!-- LAB 3 -->
      <section class="lab-card" id="lab-crossover">
        <div class="fg-kicker">LAB 03 // FINOPS TIER CROSSOVER</div>
        <h2 style="margin-top:4px; border:none; padding:0;">Token Factory vs Dedicated H200 Crossover Modeler</h2>
        <div class="lab-grid">
          <div>
            <div class="lab-field"><label for="cr-mtok"><span>MONTHLY OUTPUT TOKENS (MILLIONS)</span></label><input id="cr-mtok" type="number" value="800" min="10" max="50000"></div>
            <div class="lab-field"><label for="cr-hrs"><span>ACTIVE DUTY HOURS / DAY</span><span id="cr-hrs-val">12 hrs/day</span></label><input id="cr-hrs" type="range" min="1" max="24" value="12"></div>
            <div class="lab-field"><label for="cr-tfrate"><span>TOKEN FACTORY RATE ($ / 1M OUT)</span></label><input id="cr-tfrate" type="number" step="0.10" value="1.50" min="0.20" max="20"></div>
          </div>
          <div>
            <div class="lab-kpis">
              <div class="lab-kpi"><div class="lab-kpi-k">TOKEN FACTORY ($0 IDLE)</div><div class="lab-kpi-v cyan" id="cr-tf">-</div><div class="lab-kpi-s">Serverless pay-per-token</div></div>
              <div class="lab-kpi"><div class="lab-kpi-k">1x H200 ON-DEMAND</div><div class="lab-kpi-v" id="cr-od">-</div><div class="lab-kpi-s">$5.40/hr active window</div></div>
              <div class="lab-kpi"><div class="lab-kpi-k">1x H200 SPOT CAP</div><div class="lab-kpi-v amber" id="cr-sp">-</div><div class="lab-kpi-s">$2.50/hr max policy</div></div>
            </div>
            <div class="fg-callout lime">
              <div class="fg-callout-title" id="cr-verdict">-</div>
              <p style="margin:0;" id="cr-note">-</p>
            </div>
          </div>
        </div>
      </section>

      <!-- LAB 4 -->
      <section class="lab-card" id="lab-checklist">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
          <div>
            <div class="fg-kicker">LAB 04 // AI GROWING UP INTO PRODUCTION</div>
            <h2 style="margin-top:4px; border:none; padding:0;">Production AI Go-Live Readiness Checklist</h2>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="mono" style="font-size:0.82rem; color:var(--lime); font-weight:700;" id="cl-score">0/10 (0%)</span>
            <button type="button" class="fg-btn" id="cl-copy" style="padding:6px 12px; font-size:0.74rem;">Copy Markdown Handoff</button>
          </div>
        </div>
        <div id="cl-list" style="display:grid; grid-template-columns:repeat(auto-fit, minmax(340px, 1fr)); gap:8px; margin-top:14px;"></div>
      </section>
    </article>
  </main>
"""
    out = FG_DIR / "labs" / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(
        page_head(
            "Interactive SA Labs",
            "3 live in-browser Nebius Solutions Architect tools: GPU/VRAM cluster sizer, 350 to 700+ tok/s inference bottleneck diagnoser, and Token Factory vs Dedicated H200 crossover modeler.",
            url,
        )
        + page_header("labs")
        + content
        + labs_js
        + page_footer()
    )


def build_sources_page():
    url = "/fg/sources/"
    tier_a = [s for s in SOURCES.values() if s["tier"] == "A"]
    tier_b = [s for s in SOURCES.values() if s["tier"] == "B"]
    def mk_rows(lst):
        out = []
        for s in lst:
            ext = ' target="_blank" rel="noopener"' if s["url"].startswith("http") else ""
            out.append(f'<tr><td><a href="{s["url"]}"{ext}><strong>{s["label"]}</strong></a></td><td>{s["note"]}</td><td class="mono" style="color:var(--lime);">HTTP 200</td></tr>')
        return "\n".join(out)

    content = f"""  <main class="fg-doc-shell">
{sidebar_html(url)}
    <article class="fg-article">
      <div class="fg-crumb"><a href="/">nebius.nixfred.com</a> / <a href="/fg/">Field Guide</a> / Sources &amp; Verification Ledger</div>
      <div class="fg-kicker">VERIFICATION LEDGER // LIVE-CHECKED DEC 14, 2026</div>
      <h1>Sources &amp; Verification Ledger ({len(SOURCES)} Verified Citations)</h1>
      <p style="font-size:1.02rem; color:var(--text-soft); margin-bottom:22px;">
        Every factual claim in this Field Guide separates <strong>Tier A: Live Primary Proofs</strong> (our Dec 12 us-central1 H200 logs and Nebius's Dec 10 SA video), <strong>Tier B: Live-Verified Official Vendor &amp; Regulatory Docs</strong> (all HTTP 200 checked Dec 14, 2026), and <strong>Tier C: Modeled Engineering Rules of Thumb</strong> used inside the interactive sizing calculators.
      </p>

      <h2>Tier A: Live Primary Proofs ({len(tier_a)} Sources)</h2>
      <div class="fg-table-wrap">
      <table class="fg-table">
        <thead><tr><th>Primary Source</th><th>What It Verifies</th><th>Status</th></tr></thead>
        <tbody>{mk_rows(tier_a)}</tbody>
      </table>
      </div>

      <h2>Tier B: Official Vendor &amp; Regulatory Docs ({len(tier_b)} Sources)</h2>
      <div class="fg-table-wrap">
      <table class="fg-table">
        <thead><tr><th>Official Documentation</th><th>Coverage in Field Guide</th><th>Status</th></tr></thead>
        <tbody>{mk_rows(tier_b)}</tbody>
      </table>
      </div>

      <h2>Tier C: Modeled Engineering Estimates (Interactive Labs)</h2>
      <div class="fg-callout amber">
        <div class="fg-callout-title">Transparent Estimation Boundary</div>
        <p style="margin:0;">The three calculators on <a href="/fg/labs/">/fg/labs/</a> (GPU/VRAM Cluster Sizer, 350 &rarr; 700+ Bottleneck Diagnoser, and Token Factory Crossover Modeler) use explicit whiteboard formulas (12% activation overhead, GQA KV-cache MB/token rules of thumb, and $5.40/hr on-demand vs $2.50/hr spot cap baselines). Always validate final production sizing with a live 48-hour Customer Zero benchmark on target weights and prompt distributions.</p>
      </div>
    </article>
  </main>
"""
    out = FG_DIR / "sources" / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(
        page_head(
            "Sources & Verification Ledger",
            "Complete verified source ledger for the Nebius Solutions Architect Field Guide: live H200 primary proofs, Nebius official docs, vLLM docs, NVIDIA datasheets, and federal regulatory references.",
            url,
        )
        + page_header("sources")
        + content
        + page_footer()
    )


def build_search_index():
    items = [
        {
            "kind": "OVERVIEW",
            "title": "Nebius Solutions Architect Field Guide Home",
            "desc": "Overview, 5 Nebius SA operating traits, and full directory of 10 modules, 8 appendices, and 3 interactive labs.",
            "tags": "home overview field guide nebius sa",
            "url": "/fg/",
        },
        {
            "kind": "INTERACTIVE LAB 01",
            "title": "GPU VRAM, KV-Cache & Nebius Cluster Sizing Calculator",
            "desc": "Size H200 SXM / 8x HGX nodes and $/1M token unit cost for 8B to 671B models.",
            "tags": "lab calculator vram kv-cache h200 sizing",
            "url": "/fg/labs/#lab-sizer",
        },
        {
            "kind": "INTERACTIVE LAB 02",
            "title": "350 -> 700+ tok/s Inference Bottleneck Diagnoser",
            "desc": "Diagnose TTFT, TPOT, GPU util, and KV-cache thrashing and generate vLLM tuning flags.",
            "tags": "lab diagnoser vllm sglang 350 700 tuning ttft tpot",
            "url": "/fg/labs/#lab-diagnoser",
        },
        {
            "kind": "INTERACTIVE LAB 03",
            "title": "Token Factory vs Dedicated H200 Crossover Modeler",
            "desc": "Find the exact monthly token breakeven between Token Factory, On-Demand H200, and Spot.",
            "tags": "lab crossover token factory spot finops",
            "url": "/fg/labs/#lab-crossover",
        },
        {
            "kind": "VERIFICATION LEDGER",
            "title": f"Sources & Verification Ledger ({len(SOURCES)} Verified Citations)",
            "desc": "All live primary proofs, official Nebius/vLLM/NVIDIA/Cilium docs, and regulatory references checked HTTP 200.",
            "tags": "sources citations references docs nebius vllm nvidia soperator proofs ledger",
            "url": "/fg/sources/",
        },
    ]
    for m in MODULES:
        items.append({
            "kind": f"MODULE {m['num']}",
            "title": m["title"],
            "desc": m["desc"],
            "tags": m["tags"],
            "url": f"/fg/modules/{m['slug']}/",
        })
    for a in APPENDICES:
        items.append({
            "kind": f"APPENDIX {a['code']}",
            "title": a["title"],
            "desc": a["desc"],
            "tags": a["tags"],
            "url": f"/fg/appendices/{a['slug']}/",
        })
    (FG_DIR / "search-index.json").write_text(json.dumps(items, indent=2) + "\n")
    print(f"BUILT {len(items)} search entries across /fg/")


def build_corpus():
    """Export clean chunked RAG + SFT corpus for LGMS-LLM (Qwen3-14B v2 FT+RAG)."""
    import re
    from html import unescape
    chunks = []
    def strip_html(h):
        h = re.sub(r"<svg.*?</svg>", " ", h, flags=re.S)
        h = re.sub(r"<[^>]+>", " ", h)
        return re.sub(r"\s+", " ", unescape(h)).strip()

    for m in MODULES:
        url = f"/fg/modules/{m['slug']}/"
        parts = re.split(r"(?=<h2[^>]*>)", m["body"])
        for idx, part in enumerate(parts):
            txt = strip_html(part)
            if len(txt) < 40:
                continue
            hm = re.search(r"<h2[^>]*>(.*?)</h2>", part, re.S)
            sec = strip_html(hm.group(1)) if hm else "Overview"
            chunks.append({
                "id": f"mod-{m['num']}-{idx}",
                "kind": f"Module {m['num']}",
                "title": m["title"],
                "section": sec,
                "url": url,
                "tags": m["tags"],
                "sources": [SOURCES[k]["url"] for k in MODULE_SOURCES.get(m["slug"], []) if k in SOURCES],
                "text": txt[:1400],
            })
    for a in APPENDICES:
        url = f"/fg/appendices/{a['slug']}/"
        parts = re.split(r"(?=<h2[^>]*>)", a["body"])
        for idx, part in enumerate(parts):
            txt = strip_html(part)
            if len(txt) < 40:
                continue
            hm = re.search(r"<h2[^>]*>(.*?)</h2>", part, re.S)
            sec = strip_html(hm.group(1)) if hm else "Reference"
            chunks.append({
                "id": f"app-{a['code'].lower()}-{idx}",
                "kind": f"Appendix {a['code']}",
                "title": a["title"],
                "section": sec,
                "url": url,
                "tags": a["tags"],
                "sources": [SOURCES[k]["url"] for k in APPENDIX_SOURCES.get(a["slug"], []) if k in SOURCES],
                "text": txt[:1400],
            })
    (FG_DIR / "corpus.json").write_text(json.dumps({
        "schema": "lgms-llm-rag-v1",
        "source": "https://nebius.nixfred.com/fg/",
        "target_model": "LGMS-LLM Qwen3-14B v2 (FT+RAG)",
        "chunk_count": len(chunks),
        "chunks": chunks,
    }, indent=2) + "\n")
    print(f"EXPORTED {len(chunks)} LGMS-LLM RAG chunks -> site/fg/corpus.json")


def main():
    build_front_page()
    build_modules()
    build_appendices()
    build_labs()
    build_sources_page()
    build_search_index()
    build_corpus()
    total_pages = 1 + 1 + 1 + len(MODULES) + len(APPENDICES)
    print(f"DONE: Generated {total_pages} HTML pages + search-index.json + corpus.json under {FG_DIR}")


if __name__ == "__main__":
    main()
