"""
Nebius Customer Zero - Dual-Audience Executive Deck & Presenter Playbook (v2.0)
ALL-DARK Obsidian Infographic Edition.
Built with super-preso (10 x 5.625 in, 100% dark canvas, high-signal visuals).
- Visible slides: Executive-ready, minimal copy, infographic-first for Nebius
  Leadership, Hiring Manager, and enterprise Customers.
- Speaker notes: Full presenter talk tracks, Nebius vocabulary cues, call pacing,
  and Hiring Manager Q&A defense for Fred Nix.

v2.0 Overhaul:
- 100% dark obsidian-navy canvas (#090E1A) across all 13 slides (zero light slides)
- Cut on-slide word count ~50% while adding custom visual infographics on every slide:
  * Slide 3: 3-Tier Router -> Traffic Flow diagram + speed/cost meters
  * Slide 8: Side-by-side 1x vs 8x H200 horizontal spec-comparison bars
  * Slide 9: Spot pricing spectrum + F2 PricingPolicy lock state machine
  * Slide 10: 4-Gate FinOps shield pipeline + $100 prepaid budget gauge
  * Slide 11: Visual 2x2 Impact vs Effort quadrant plotting F1-F8 (5 Quick Wins)

Build & QA:
    PY=~/.claude/skills/super-preso/.venv/bin/python
    $PY docs/demo_playbook_deck.py
    $PY -m superpreso.render_qa docs/nebius-customer-zero-demo-playbook.pptx docs/qa_playbook --sheet
"""
import sys
from pathlib import Path

SP = Path.home() / ".claude/skills/super-preso"
sys.path.insert(0, str(SP))

from superpreso import Deck
from superpreso.layout import cols, grid, rows

ROOT = Path(__file__).resolve().parent
PROOFS = ROOT / "proofs"

# ── 100% Dark Obsidian-Nebius Palette ────────────────────────────────────────
C = dict(
    bgDark="090E1A",       # Deep obsidian canvas (ALL 13 slides)
    card="111827",         # Primary dark card
    cardAlt="0F172A",      # Inset / code / chart well
    cardLime="0F1F18",     # Subtle lime-tinted highlight card
    cardAmber="24170B",    # Subtle amber-tinted warning card
    cardCyan="0C1E2E",     # Subtle cyan-tinted card
    border="1E293B",       # Crisp subtle border
    borderHi="334155",     # Elevated border
    neon="A3E635",         # Nebius electric lime
    green="22C55E",        # Emerald positive
    cyan="38BDF8",         # Bright cyan
    amber="F59E0B",        # Warning / FinOps amber
    violet="A78BFA",       # Scale / IB accent
    red="F87171",          # Hard-lock / danger
    white="F8FAFC",        # High-contrast primary ink
    slate200="E2E8F0",     # Secondary body ink
    slate400="94A3B8",     # Muted label ink
    slate500="64748B",     # Dim axis ink
)

TITLE = "Liberation Sans"
BODY = "Carlito"
MONO = "DejaVu Sans Mono"

deck = Deck(
    "Nebius Customer Zero v2.0 - 3-Tier Hybrid AI Cloud on H200 SXM",
    palette="midnight_exec",
    icon_family="fa-solid",
)


def chrome(s, kicker, title, slide_num):
    """Consistent all-dark top accent bar, kicker, title, and footer."""
    s.rect(0, 0, 10, 0.07, fill=C["neon"])
    s.rect(0.45, 0.26, 0.09, 0.62, fill=C["neon"])
    s.text(
        kicker.upper(),
        0.64, 0.23, 8.8, 0.22,
        size=9.2, font=MONO, bold=True, char_spacing=2.2, color=C["cyan"], anchor="top",
    )
    s.text(
        title,
        0.64, 0.48, 8.9, 0.42,
        size=19.0, font=TITLE, bold=True, color=C["white"], anchor="top",
    )
    s.text(
        "NEBIUS CUSTOMER ZERO v2.0  |  FRED NIX (@nixfred)  |  nebius.nixfred.com",
        0.45, 5.29, 7.6, 0.24,
        size=8.0, font=MONO, bold=True, char_spacing=1.0, color=C["slate500"],
    )
    s.text(
        f"{slide_num} / {deck.ref('last')}",
        8.45, 5.29, 1.10, 0.24,
        size=8.2, font=MONO, color=C["slate400"], align="right",
    )


def bar_meter(s, x, y, w, h, frac, fill_col):
    """Draws a crisp dark progress/spec bar."""
    s.rect(x, y, w, h, fill=C["bgDark"], line=C["border"], line_w=0.6)
    fw = max(0.10, min(w, w * frac))
    s.rect(x, y, fw, h, fill=fill_col)


# =============================================================================
# SLIDE 1: COVER (DARK HERO)
# =============================================================================
s1 = deck.add_slide(bg=C["bgDark"], anchor="cover")
s1.rect(0, 0, 10, 0.09, fill=C["neon"])
s1.rect(0, 0.09, 0.14, 5.535, fill=C["cyan"])

s1.rect(0.65, 0.72, 5.55, 0.34, fill=C["card"], line=C["neon"], line_w=1)
s1.text(
    "CUSTOMER ZERO v2.0  |  us-central1  |  NVIDIA H200 SXM",
    0.75, 0.74, 5.35, 0.30,
    size=8.8, font=MONO, bold=True, char_spacing=1.2, color=C["neon"], anchor="middle",
)

s1.text(
    "Nebius Customer Zero",
    0.65, 1.30, 8.7, 0.72,
    size=40, font=TITLE, bold=True, color=C["white"], anchor="middle",
)
s1.text(
    "3-Tier Hybrid AI Cloud on Managed Service for Kubernetes (MK8s)",
    0.65, 2.08, 8.7, 0.44,
    size=17.0, font=BODY, color=C["cyan"], anchor="middle",
)
s1.text(
    "Modular OpenTofu landing zone  |  Live H200 SXM benchmarks  |  PII egress firewall  |  $100 FinOps guard  |  8 Product findings",
    0.65, 2.60, 8.7, 0.34,
    size=10.8, font=BODY, color=C["slate400"], anchor="middle",
)

# 3 bold infographic KPI tiles
cover_tiles = [
    ("gauge-high", "PEAK H200 BURST (c=32)", "1,505 tok/s", "$0.997 / 1M out (GPU-only)", C["neon"]),
    ("microchip", "VERIFIED LIVE SILICON", "141 GB HBM3e", "Ubuntu 24.04 + CUDA 13.0 | 1m54s", C["cyan"]),
    ("circle-check", "PRODUCT + DAY-2 RIGOR", "8 Findings", "5 Quick Wins (F1-F8) + F500 Plan", C["amber"]),
]
for (x, w), (ic, lbl, big, sub, col) in zip(cols(3, 0.65, 8.7, gap=0.25), cover_tiles):
    y, h = 3.24, 1.56
    s1.rect(x, y, w, h, fill=C["card"], line=C["borderHi"], line_w=1)
    s1.rect(x, y, w, 0.06, fill=col)
    s1.icon(ic, x + 0.18, y + 0.22, 0.24, color=col)
    s1.text(lbl, x + 0.50, y + 0.20, w - 0.62, 0.24, size=8.2, font=MONO, bold=True, color=C["slate400"], anchor="middle")
    s1.text(big, x + 0.18, y + 0.54, w - 0.36, 0.52, size=20.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s1.text(sub, x + 0.18, y + 1.14, w - 0.36, 0.28, size=8.8, font=BODY, color=col, anchor="middle")

s1.text(
    "Fred Nix (@nixfred)  |  Live Portal: nebius.nixfred.com  |  Observability: grafana.nixfred.com  |  Dec 2026",
    0.65, 5.14, 8.7, 0.28,
    size=9.0, font=MONO, color=C["slate400"],
)

s1.notes(
    "PRESENTER COACHING (FOR FRED - CALL OPENER, 30 SECONDS): "
    "This v2.0 all-dark deck is built for both audiences: crisp visual slides you can hand straight to Jerrod Bogert and the Nebius Hiring Manager, "
    "paired with presenter talk tracks and Q&A defense in these Speaker Notes. "
    "OPENER: 'I wanted to show up to our conversation as Customer Zero. Instead of just reading Nebius docs, I put my own $100 prepaid balance "
    "on Nebius AI Cloud in us-central1, built a modular OpenTofu landing zone for Managed Service for Kubernetes on NVIDIA H200 SXM, pushed 100 "
    "live inference requests through vLLM to 1,505 tokens/sec, enforced a live PII egress firewall, wired Prometheus/Grafana observability, tore "
    "it back down to $0, logged 8 concrete product findings, and mapped out exactly what I would change for a Fortune 500 Day-2 production rollout.' "
    "VOCABULARY CUE: Always lead with 'AI-native, full-stack AI cloud' and 'Managed Service for Kubernetes (MK8s)'."
)


# =============================================================================
# SLIDE 2: 5-PILLAR EXECUTION SCORECARD (DARK INFOGRAPHIC MATRIX)
# =============================================================================
s2 = deck.add_slide(bg=C["bgDark"], anchor="jd")
chrome(s2, "Execution Scorecard", "Five enterprise SA pillars proven on live Nebius silicon", 2)

jd_rows = [
    ("01", "Hybrid AI Economics", C["neon"], "T0 Local PII ($0) -> T1 Token Factory -> T2 H200 ($0.997/1M)", f"S{deck.ref('story')}/S{deck.ref('bench')}"),
    ("02", "Hands-On MK8s + H200", C["cyan"], "OpenTofu v1.13 + CUDA 13.0 | 1m54s boot | 100 vLLM reqs + S3", f"S{deck.ref('arch')}/S{deck.ref('proof')}"),
    ("03", "Security & $100 FinOps", C["amber"], "Live PII egress block | 4-layer budget cap | Infisical vault", f"S{deck.ref('spot')}/S{deck.ref('finops')}"),
    ("04", "Product Feedback Loop", C["violet"], "8 reproducible Day-1 findings (F1-F8) | 5 Quick Wins proposed", f"Slide {deck.ref('feedback')}"),
    ("05", "Day-2 Production Rigor", C["red"], "Honest PoC -> Fortune 500 gap map (HA, S3 state, cloud TTL)", f"Slide {deck.ref('diff')}"),
]

for (y, h), (num, pillar, col, proof, ref_txt) in zip(rows(5, 1.14, 3.92, gap=0.11), jd_rows):
    x, w = 0.45, 9.1
    s2.rect(x, y, w, h, fill=C["card"], line=C["borderHi"], line_w=1)
    s2.rect(x, y, 0.58, h, fill=col)
    s2.text(num, x, y + 0.12, 0.58, 0.44, size=14, font=MONO, bold=True, color=C["bgDark"], align="center", anchor="middle")
    s2.text(pillar, x + 0.72, y + 0.12, 2.35, 0.44, size=11.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s2.text(proof, x + 3.15, y + 0.12, 4.75, 0.44, size=10.0, font=BODY, color=C["slate200"], anchor="middle")
    s2.rect(x + 7.98, y + 0.16, 0.98, 0.36, fill=C["cardAlt"], line=col, line_w=0.9)
    s2.text(ref_txt, x + 8.00, y + 0.18, 0.94, 0.32, size=8.2, font=MONO, bold=True, color=col, align="center", anchor="middle")

s2.notes(
    "HOW TO USE THIS AGENDA SLIDE IN THE FIRST 2 MINUTES (GROK-VALIDATED PACING): "
    "Use this slide as your exact agenda with Jerrod and the Hiring Manager. Every single row maps directly to the Remote US Solutions "
    "Architect Job Description — zero fluff, zero generic resume claims. "
    "TALK TRACK: 'I structured this entire Customer Zero build around the five things a Nebius US Solutions Architect actually does in the field: "
    "1) framing hybrid AI economics for regulated Customers, 2) standing up real MK8s + H200 + vLLM + S3 infrastructure with IaC, 3) locking down "
    "PII and GPU spend before dollar one, 4) feeding crisp reproducible friction back to Product, and 5) knowing exactly what we would architect "
    "differently when taking a PoC to Fortune 500 production.' "
    "PAUSE AND ASK: 'Which of these five areas do you want to spend the most time on today?'"
)


# =============================================================================
# SLIDE 3: 3-TIER HYBRID AI ECONOMICS (DARK ROUTING FLOW INFOGRAPHIC)
# =============================================================================
s3 = deck.add_slide(bg=C["bgDark"], anchor="story")
chrome(s3, "Customer Zero Thesis", "3-Tier Hybrid AI Fabric: keep PII local, burst & scale on Nebius", 3)

# Left Ingress Router Node
s3.rect(0.45, 1.62, 2.25, 2.86, fill=C["cardCyan"], line=C["cyan"], line_w=1.4)
s3.icon("shield-halved", 1.38, 1.82, 0.38, color=C["cyan"])
s3.text("NIXNET AI ROUTER", 0.58, 2.30, 2.00, 0.30, size=11.0, font=MONO, bold=True, color=C["white"], align="center", anchor="middle")
s3.text("Single OpenAI API", 0.58, 2.62, 2.00, 0.26, size=9.8, font=BODY, color=C["cyan"], align="center", anchor="middle")
s3.rect(0.65, 3.00, 1.85, 0.54, fill=C["bgDark"], line=C["red"], line_w=0.9)
s3.text("2ms PII Firewall\nSSN / HIPAA / Keys", 0.70, 3.04, 1.75, 0.46, size=8.4, font=MONO, bold=True, color=C["red"], align="center", anchor="middle")
s3.text("Policy-driven routing\nper prompt", 0.58, 3.72, 2.00, 0.50, size=9.0, font=BODY, color=C["slate400"], align="center", anchor="middle")

# Three Horizontal Tier Lanes on Right with visual throughput meters
tier_lanes = [
    ("T0", "LOCAL SOVEREIGN AI", C["amber"], "55 tok/s", "$0 egress", 0.14,
     "PII hard-locked on-prem (gemma4:26b) · zero bytes leave site"),
    ("T1", "NEBIUS TOKEN FACTORY", C["cyan"], "Serverless", "$0 idle", 0.42,
     "Spiky non-sensitive burst · pay/token · wired (parked per F4)"),
    ("T2", "DEDICATED MK8s H200 SXM", C["neon"], "1,505 tok/s", "$0.997 / 1M", 1.00,
     "Sustained volume & KV cache · 1x -> 8x H200 + 400G IB in 3 lines"),
]

for (y, h), (badge, name, col, speed, cost, meter_frac, desc) in zip(rows(3, 1.18, 3.82, gap=0.18), tier_lanes):
    # Connector arrow
    s3.icon("arrow-right", 2.82, y + (h - 0.22) / 2, 0.22, color=col)
    x, w = 3.16, 6.39
    s3.rect(x, y, w, h, fill=C["card"], line=col, line_w=1.2)
    s3.rect(x, y, 0.64, h, fill=col)
    s3.text(badge, x, y + 0.30, 0.64, 0.50, size=18, font=MONO, bold=True, color=C["bgDark"], align="center", anchor="middle")

    s3.text(name, x + 0.78, y + 0.14, 3.25, 0.28, size=11.2, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s3.text(desc, x + 0.78, y + 0.46, 5.45, 0.30, size=9.2, font=BODY, color=C["slate200"], anchor="middle")

    # Right KPI pill
    s3.rect(x + 4.18, y + 0.12, 2.06, 0.30, fill=C["cardAlt"], line=C["borderHi"], line_w=0.8)
    s3.text(f"{speed}  |  {cost}", x + 4.22, y + 0.14, 1.98, 0.26, size=8.4, font=MONO, bold=True, color=col, align="center", anchor="middle")

    # Visual throughput bar
    bar_meter(s3, x + 0.78, y + 0.84, 5.45, 0.16, meter_frac, col)

s3.notes(
    "WHY THIS 3-TIER THESIS WINS SA INTERVIEWS: "
    "Nebius hires Solutions Architects who can land GPU deals AND keep the Customer's regulated data inside the deal. "
    "TALK TRACK: 'Regulated Customers never move 100% of prompts to cloud on Day 1. Our single OpenAI-compatible router enforces PII sovereignty "
    "locally on Tier 0 (55 tok/s, $0 egress — we proved an SSN request forced Tier 0 even when the caller explicitly requested H200). Spiky "
    "non-sensitive traffic belongs on Nebius Token Factory ($0 idle). Once sustained concurrency or large KV-cache wins on unit economics, "
    "Tier 2 dedicated MK8s on H200 SXM hits 1,505 tok/s.' "
    "NEBIUS VOCABULARY CUES TO DROP NATURALLY: 'Managed Service for Kubernetes (MK8s)', 'NVIDIA H200 NVLink (141 GB HBM3e, 4.8 TB/s)', "
    "'Quantum-2 400 Gb/s InfiniBand GPUDirect RDMA', 'Nebius Solutions Library', and 'Soperator (Slurm on K8s)'."
)


# =============================================================================
# SLIDE 4: LIVE INTERACTIVE MISSION CONTROL (DUAL WEBGL2 PROOF)
# =============================================================================
s4 = deck.add_slide(bg=C["bgDark"], anchor="portal")
chrome(s4, "Interactive Mission Control", "nebius.nixfred.com: 3x WebGL2 engines + live PII sandbox", 4)

s4.rect(0.45, 1.12, 4.45, 2.80, fill=C["card"], line=C["neon"], line_w=1.2)
s4.image(str(PROOFS / "nebius-3d-constellation.png"), 0.53, 1.20, w=4.29, h=2.36)
s4.text("3D Celestial Sphere · H200 Core (587W) + Nebius Gate", 0.55, 3.60, 4.25, 0.24, size=8.2, font=MONO, color=C["neon"], anchor="middle")

s4.rect(5.10, 1.12, 4.45, 2.80, fill=C["card"], line=C["cyan"], line_w=1.2)
s4.image(str(PROOFS / "nebius-synapse-trace.png"), 5.18, 1.20, w=4.29, h=2.36)
s4.text("3D SYNAPSE Trace · App -> Router -> PII -> H200 -> S3", 5.20, 3.60, 4.25, 0.24, size=8.2, font=MONO, color=C["cyan"], anchor="middle")

pillars = [
    ("shield-halved", "PII FIREWALL SANDBOX", C["amber"], "Live SSN / HIPAA / API-key Tier 0 block"),
    ("chart-line", "H200 + FINOPS STUDIO", C["neon"], "Live tok/s, $/1M, VRAM & burn curves"),
    ("volume-high", "9-CH VOICE WALKTHROUGH", C["cyan"], "Self-driving Fred audio tour + Grafana"),
]
for (x, w), (ic, head, col, desc) in zip(cols(3, 0.45, 9.1, gap=0.20), pillars):
    y, h = 4.06, 1.02
    s4.rect(x, y, w, h, fill=C["card"], line=C["borderHi"], line_w=1)
    s4.rect(x, y, 0.08, h, fill=col)
    s4.icon(ic, x + 0.20, y + 0.16, 0.22, color=col)
    s4.text(head, x + 0.48, y + 0.14, w - 0.58, 0.26, size=9.2, font=MONO, bold=True, color=C["white"], anchor="middle")
    s4.text(desc, x + 0.20, y + 0.50, w - 0.34, 0.40, size=9.2, font=BODY, color=C["slate200"], anchor="middle")

s4.notes(
    "LIVE SCREEN-SHARE MOMENT (GROK-VALIDATED FRAMING): "
    "Before anyone comments on the WebGL visuals, say this line verbatim: "
    "'This is the live map of the exact same stack in the next slides. I will show one service, the metric it is bound to, and flip the control "
    "that changes that metric.' "
    "DEMO SEQUENCE (2 MINUTES): "
    "1) On `https://nebius.nixfred.com/#trace-flight`, let Jerrod pick the HIPAA or API-key preset in the PII Firewall Sandbox and watch the "
    "router block cloud egress while firing a live 3D packet to Tier 0 Local. "
    "2) Click `Scale: 1x -> 8x H200 + IB` to watch the H200 core surge from 587W to 4,696W in the 3D Celestial Sphere. "
    "3) Point out the 9-chapter voice-narrated walkthrough so the Hiring Manager can tour the site asynchronously in 3.5 minutes, and leave the 3D Celestial Sphere running on Director Tour behind you during live Q&A."
)


# =============================================================================
# SLIDE 5: OPENTOFU LANDING ZONE (DARK 4-STAGE PIPELINE INFOGRAPHIC)
# =============================================================================
s5 = deck.add_slide(bg=C["bgDark"], anchor="arch")
chrome(s5, "Infrastructure Blueprint", "Modular OpenTofu landing zone: 4 modules, 5 live resources", 5)

s5.rect(0.45, 1.12, 9.1, 3.24, fill=C["card"], line=C["borderHi"], line_w=1.2)
s5.text(
    "NEBIUS PROJECT: NixNet (us-central1)   |   nebius/nebius v0.6.96   |   tofu apply -> 1m54s Ready -> $0 destroy",
    0.62, 1.22, 8.75, 0.26, size=8.8, font=MONO, bold=True, color=C["neon"],
)

mods = [
    ("network-wired", "modules/vpc", C["cyan"], ["vpc_v1_network", "vpc_v1_subnet", "Private IPv4 CIDR"]),
    ("dharmachakra", "modules/mk8s", C["neon"], ["K8s v1.36.6", "Cilium CNI", "Auto kubeconfig"]),
    ("microchip", "gpu-node-group", C["violet"], ["1x or 8x H200", "u24.04 + CUDA 13", "Spot + IB Ready"]),
    ("database", "object-storage", C["amber"], ["S3-compatible", "500 GiB Cap", "SHA-256 Verified"]),
]

xs = [0.65, 2.92, 5.19, 7.46]
mw = 1.92
for idx, (ic, name, col, tags) in enumerate(mods):
    mx = xs[idx]
    s5.rect(mx, 1.62, mw, 2.54, fill=C["cardAlt"], line=col, line_w=1.2)
    s5.rect(mx, 1.62, mw, 0.06, fill=col)
    s5.icon(ic, mx + 0.14, 1.80, 0.22, color=col)
    s5.text(name, mx + 0.42, 1.78, mw - 0.50, 0.26, size=9.5, font=MONO, bold=True, color=C["white"], anchor="middle")
    for ti, tag in enumerate(tags):
        ty = 2.22 + ti * 0.58
        s5.rect(mx + 0.14, ty, mw - 0.28, 0.44, fill=C["card"], line=C["border"], line_w=0.8)
        s5.text(tag, mx + 0.20, ty + 0.06, mw - 0.40, 0.32, size=8.8, font=MONO, color=C["slate200"], align="center", anchor="middle")
    if idx < 3:
        s5.icon("arrow-right", mx + mw + 0.08, 2.80, 0.18, color=C["neon"])

s5.rect(0.45, 4.52, 9.1, 0.58, fill=C["cardAlt"], line=C["cyan"], line_w=1)
s5.icon("chart-line", 0.64, 4.70, 0.22, color=C["cyan"])
s5.text(
    "Portal: nebius.nixfred.com   |   Grafana: grafana.nixfred.com (Prometheus/Loki/Tempo)   |   Vault: Infisical (0 secrets in Git)",
    0.96, 4.64, 8.45, 0.34, size=9.2, font=MONO, bold=True, color=C["white"], anchor="middle",
)

s5.notes(
    "ARCHITECTURE WALKTHROUGH (60 SECONDS): Walk left-to-right across the 4 OpenTofu modules. "
    "Drop two concrete Nebius provider details that prove hands-on depth: "
    "1) `nebius_mk8s_v1_node_group.parent_id` takes the MK8s Cluster ID, whereas VPC, MK8s cluster, GPU Cluster, PricingPolicy, and Bucket "
    "all take the Nebius Project ID (`NixNet` in `us-central1`). "
    "2) Setting `template.os = \"ubuntu24.04\"` + `gpu_settings.drivers_preset = \"cuda13.0\"` brought our 1x H200 SXM node to `Ready` with "
    "`nvidia.com/gpu: 1` and NVIDIA Driver 580.196.07 in 1 minute 54 seconds. "
    "3) Point out that `nebius.nixfred.com` also has an animated OpenTofu Apply -> Destroy DAG, Grafana Alloy scrapes the 3-tier router every 15s into Prometheus/Grafana (`grafana.nixfred.com`), and zero secrets are committed to git (all 12 keys backed up in Infisical vault)."
)


# =============================================================================
# SLIDE 6: LIVE H200 SXM BENCHMARK & ECONOMICS (EDITORIAL HERO NUMBER BEAT)
# =============================================================================
s6 = deck.add_slide(bg=C["bgDark"], anchor="bench")
chrome(s6, "Live H200 SXM Telemetry", "19x concurrency scaling on 1x H200 SXM (Qwen2.5-32B-AWQ)", 6)

# Left: Concurrency scaling bar chart
s6.rect(0.45, 1.15, 5.55, 3.92, fill=C["card"], line=C["borderHi"], line_w=1.2)
s6.text(
    "vLLM + CUDA 13.0 CONCURRENCY SWEEP (Driver 580.196.07)",
    0.65, 1.26, 5.15, 0.28, size=8.8, font=MONO, bold=True, color=C["cyan"],
)

sweep_rows = [
    ("c = 1",  79.0,   "2.20s p50 · 489W", 0.08, C["cyan"]),
    ("c = 4",  226.0,  "3.34s p50 · 510W", 0.19, C["cyan"]),
    ("c = 8",  530.9,  "2.78s p50 · 527W", 0.39, C["neon"]),
    ("c = 16", 984.0,  "3.04s p50 · 546W", 0.68, C["neon"]),
    ("c = 32", 1505.2, "3.99s p50 · 587W", 1.00, C["neon"]),
]
for idx, (lbl, tps, meta, frac, col) in enumerate(sweep_rows):
    ry = 1.66 + idx * 0.62
    s6.text(lbl, 0.65, ry + 0.04, 0.62, 0.34, size=10.2, font=MONO, bold=True, color=C["white"], anchor="middle")
    bar_meter(s6, 1.32, ry + 0.08, 2.75, 0.28, frac, col)
    s6.text(f"{tps:,.1f} tok/s", 4.15, ry + 0.02, 1.72, 0.22, size=10.2, font=MONO, bold=True, color=C["white"])
    s6.text(meta, 4.15, ry + 0.24, 1.72, 0.20, size=8.0, font=BODY, color=C["slate400"])

s6.text(
    "100 live reqs  |  17,844 out toks  |  6.6k-tok prompt: 2.75s  |  35C idle",
    0.65, 4.74, 5.15, 0.24, size=8.0, font=MONO, color=C["slate400"],
)

# Right: EDITORIAL HERO NUMBER BEAT + 2 compact telemetry chips
s6.rect(6.18, 1.15, 3.37, 1.92, fill=C["cardLime"], line=C["neon"], line_w=1.5)
s6.text("PEAK BURST THROUGHPUT (c=32)", 6.36, 1.24, 3.00, 0.22, size=8.2, font=MONO, bold=True, color=C["neon"])
s6.text("1,505", 6.32, 1.48, 2.08, 0.80, size=44, font=TITLE, bold=True, color=C["white"], anchor="middle")
s6.text("tok/s", 8.42, 1.80, 0.96, 0.36, size=16, font=BODY, bold=True, color=C["neon"], anchor="middle")
s6.text(
    "$0.997 / 1M out (GPU $5.40/hr · 4.1s burst; c=1 ~$19/1M)",
    6.36, 2.38, 3.04, 0.56, size=8.8, font=BODY, color=C["slate200"],
)

s6.rect(6.18, 3.19, 3.37, 0.88, fill=C["card"], line=C["borderHi"], line_w=1)
s6.rect(6.18, 3.19, 0.08, 0.88, fill=C["cyan"])
s6.text("195.2 ms TTFT  |  14.7 ms TPOT", 6.36, 3.26, 3.05, 0.26, size=10.2, font=TITLE, bold=True, color=C["white"])
s6.text("129.8 / 143.8 GiB HBM3e (AWQ + KV pool)", 6.36, 3.58, 3.05, 0.34, size=8.8, font=BODY, color=C["slate200"])

s6.rect(6.18, 4.19, 3.37, 0.88, fill=C["card"], line=C["borderHi"], line_w=1)
s6.rect(6.18, 4.19, 0.08, 0.88, fill=C["amber"])
s6.text("TIER 0 vs TIER 2 SPEEDUP", 6.36, 4.26, 3.05, 0.26, size=10.2, font=TITLE, bold=True, color=C["white"])
s6.text("Local 55 tok/s ($0) vs H200 76 -> 1,505 tok/s", 6.36, 4.58, 3.05, 0.34, size=8.8, font=BODY, color=C["slate200"])

s6.notes(
    "THE MONEY SLIDE (SELF-DEFENDING NUMBERS): "
    "Every number is measured live on Nebius AI Cloud us-central1 on Dec 12, 2026 (`docs/proofs/h200-full-telemetry.json`). "
    "TALK TRACK: 'Why does 141 GB HBM3e (143,771 MiB nvidia-smi, 4.8 TB/s) matter in real enterprise serving? Look at the batch curve on 1x H200 SXM "
    "running Qwen2.5-32B-AWQ on vLLM: single-user speed is 79 tok/s (~$19/1M), and at 32 concurrent users aggregate throughput jumps 19x to "
    "1,505.2 tok/s (48.8 tok/s per user) while p50 latency stays under 4s and power moves only 489W -> 587W of 700W TDP.' "
    "PROACTIVE DEFENSE: State upfront that $0.997/1M is GPU $/hr only (excluding MK8s control plane & storage) over a 4.1s closed-loop burst, "
    "not a 1-hour steady-state `vllm bench`; TTFT (195.2ms) and TPOT (14.71ms) are pod-lifetime means over 100 vLLM requests."
)


# =============================================================================
# SLIDE 7: LIVE NEBIUS CONSOLE & SILICON PROOF (ALL-DARK 2x2 EVIDENCE GRID)
# =============================================================================
s7 = deck.add_slide(bg=C["bgDark"], anchor="proof")
chrome(s7, "Verified Execution", "Live Nebius Console captures & H200 SXM pod telemetry", 7)

s7.rect(0.45, 1.14, 4.45, 1.90, fill=C["card"], line=C["neon"], line_w=1)
s7.text("MK8s CLUSTER (K8s v1.36.6 · 1m54s READY)", 0.58, 1.20, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["neon"])
s7.image(str(PROOFS / "nebius-mk8s-provisioning.png"), 0.55, 1.45, w=4.25, h=1.22)
s7.text("customer-zero-mk8s live in Project NixNet (us-central1)", 0.58, 2.74, 4.20, 0.22, size=8.4, font=BODY, color=C["slate400"])

s7.rect(5.10, 1.14, 4.45, 1.90, fill=C["card"], line=C["amber"], line_w=1)
s7.text("OBJECT STORAGE (500 GiB CAP · SHA-256)", 5.23, 1.20, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["amber"])
s7.image(str(PROOFS / "nebius-s3-bucket.png"), 5.20, 1.45, w=4.25, h=1.22)
s7.text("nixnet-customer-zero-2026: PUT 200 / GET 200 / DEL 204", 5.23, 2.74, 4.20, 0.22, size=8.4, font=BODY, color=C["slate400"])

s7.rect(0.45, 3.18, 4.45, 1.92, fill=C["card"], line=C["cyan"], line_w=1)
s7.text("NEBIUS OBSERVABILITY + GRAFANA STACK", 0.58, 3.24, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["cyan"])
s7.image(str(PROOFS / "nebius-observability-overview.png"), 0.55, 3.49, w=4.25, h=1.26)
s7.text("Live bucket & cluster metrics + external Prometheus/Grafana", 0.58, 4.82, 4.20, 0.22, size=8.4, font=BODY, color=C["slate400"])

s7.rect(5.10, 3.18, 4.45, 1.92, fill=C["cardAlt"], line=C["neon"], line_w=1.2)
s7.text("LIVE POD PROOF: nvidia-smi + $0 TEARDOWN", 5.25, 3.26, 4.15, 0.24, size=8.4, font=MONO, bold=True, color=C["neon"])
s7.text(
    "GPU  : NVIDIA H200 SXM (00000000:8D:00.0)\n"
    "DRV  : 580.196.07  |  CUDA 13.0  |  u24.04\n"
    "VRAM : 129,811 / 143,771 MiB (90.3% KV+AWQ)\n"
    "LOAD : 91-95% Util | 489-587W / 700W | 35C\n"
    "PROM : 62 Tier-2 reqs + PII Tier-0 hard-lock\n"
    "STOP : tofu destroy -> 0 res | 0 timers | $0",
    5.25, 3.56, 4.18, 1.44, size=8.2, font=MONO, color=C["slate200"],
)

s7.notes(
    "HOW TO WALK THIS PROOF SLIDE (45 SECONDS): "
    "This slide removes all doubt that Customer Zero is a real deployment and not slideware. "
    "Point to the three real Nebius Console captures from Project NixNet (`us-central1`): "
    "1) Top-left: `customer-zero-mk8s` provisioned via OpenTofu, with the H200 node joining on K8s v1.36.6 in 1m54s. "
    "2) Top-right: `nixnet-customer-zero-2026` S3 bucket enforcing our 500 GiB quota cap, verified with an end-to-end SigV4 PUT/GET/DELETE of "
    "the live telemetry JSON (5,631 bytes, SHA-256 verified). "
    "3) Bottom-left: Nebius Observability tracking the live bucket and cluster alongside our external Prometheus/Grafana stack (`grafana.nixfred.com`). "
    "4) Bottom-right: The exact `nvidia-smi` telemetry from inside the `vllm-h200` pod — plus clean teardown back to 0 resources and $0 idle spend."
)


# =============================================================================
# SLIDE 8: 1x -> 8x H200 + INFINIBAND (DARK SIDE-BY-SIDE SPEC METER INFOGRAPHIC)
# =============================================================================
s8 = deck.add_slide(bg=C["bgDark"], anchor="scale")
chrome(s8, "Hardware Presets", "Scale from 1x H200 PoC to 8x H200 + 400G IB in 3 lines", 8)

# Left card: 1x H200
s8.rect(0.45, 1.14, 4.35, 3.92, fill=C["card"], line=C["neon"], line_w=1.3)
s8.rect(0.45, 1.14, 4.35, 0.50, fill=C["cardLime"])
s8.icon("play", 0.62, 1.27, 0.22, color=C["neon"])
s8.text("1x H200 SXM  ·  PoC & Serving", 0.94, 1.20, 3.70, 0.38, size=12.0, font=TITLE, bold=True, color=C["neon"], anchor="middle")

poc_specs = [
    ("GPUs / HBM3e", "1 GPU · 141 GB", 0.14),
    ("Fabric", "PCIe / VPC (No IB)", 0.22),
    ("Est. Rate", "~$5.40 / hr", 0.15),
    ("Live Proof", "1,505 tok/s @ c=32", 0.72),
]
for i, (k, v, f) in enumerate(poc_specs):
    sy = 1.78 + i * 0.52
    s8.text(k, 0.65, sy, 1.45, 0.22, size=8.6, font=MONO, color=C["slate400"])
    s8.text(v, 2.15, sy, 2.45, 0.22, size=9.2, font=MONO, bold=True, color=C["white"], align="right")
    bar_meter(s8, 0.65, sy + 0.25, 3.95, 0.12, f, C["neon"])

s8.rect(0.65, 3.98, 3.95, 0.88, fill=C["cardAlt"], line=C["borderHi"], line_w=0.8)
s8.text(
    'gpu_preset = "1gpu-16vcpu-200gb"\ngpu_node_count = 1\nenable_infiniband_gpu_cluster = false',
    0.78, 4.08, 3.70, 0.70, size=8.4, font=MONO, color=C["neon"],
)

# Center Arrow
s8.icon("arrow-right", 4.89, 2.86, 0.24, color=C["cyan"])

# Right card: 8x H200 + IB
s8.rect(5.20, 1.14, 4.35, 3.92, fill=C["card"], line=C["cyan"], line_w=1.3)
s8.rect(5.20, 1.14, 4.35, 0.50, fill=C["cardCyan"])
s8.icon("rocket", 5.37, 1.27, 0.22, color=C["cyan"])
s8.text("8x H200 HGX  ·  400G InfiniBand", 5.69, 1.20, 3.70, 0.38, size=12.0, font=TITLE, bold=True, color=C["cyan"], anchor="middle")

hgx_specs = [
    ("GPUs / HBM3e", "8 GPUs · 1.1 TB", 1.00),
    ("Fabric", "900G NVLink + 400G IB", 1.00),
    ("Est. Rate", "~$43.20 / hr", 1.00),
    ("Workload", "Multi-Node NCCL / RDMA", 1.00),
]
for i, (k, v, f) in enumerate(hgx_specs):
    sy = 1.78 + i * 0.52
    s8.text(k, 5.40, sy, 1.45, 0.22, size=8.6, font=MONO, color=C["slate400"])
    s8.text(v, 6.90, sy, 2.45, 0.22, size=9.2, font=MONO, bold=True, color=C["white"], align="right")
    bar_meter(s8, 5.40, sy + 0.25, 3.95, 0.12, f, C["cyan"])

s8.rect(5.40, 3.98, 3.95, 0.88, fill=C["cardAlt"], line=C["borderHi"], line_w=0.8)
s8.text(
    'gpu_preset = "8gpu-128vcpu-1600gb"\ngpu_node_count = 2\nenable_infiniband_gpu_cluster = true',
    5.53, 4.08, 3.70, 0.70, size=8.4, font=MONO, color=C["cyan"],
)

s8.notes(
    "HOW TO PRESENT THE SCALE SWITCH: Emphasize zero re-architecture. "
    "The exact same OpenTofu repo scales from a $5.40/hr single-GPU validation node to a multi-node HGX H200 + Quantum-2 InfiniBand "
    "training cluster with a 3-line edit in `terraform.tfvars` — keeping the exact same VPC, MK8s control plane, S3 Object Storage bucket, "
    "and observability stack untouched. "
    "Mention the Terraform lifecycle precondition in `modules/gpu-node-group/main.tf`: turning on `enable_infiniband_gpu_cluster = true` "
    "on `1gpu-16vcpu-200gb` fails fast at plan time before touching the Nebius API. "
    "TECHNICAL DETAIL TO DROP: Inside an 8x H200 node, GPUs communicate over 4th-gen NVLink/NVSwitch at 900 GB/s per GPU; across nodes, "
    "ConnectX-7 NICs deliver 400 Gb/s per GPU over Quantum-2 InfiniBand with GPUDirect RDMA (zero CPU bounce) for multi-node NCCL AllReduce."
)


# =============================================================================
# SLIDE 9: PREEMPTIBLE SPOT + F2 LOCK STATE DIAGRAM (DARK INFOGRAPHIC)
# =============================================================================
s9 = deck.add_slide(bg=C["bgDark"], anchor="spot")
chrome(s9, "Pricing Controls", "Preemptible H200 modes & the PricingPolicy mutability lock", 9)

modes = [
    ("lock", "ON-DEMAND", C["slate200"], "$5.40 / hr", 1.00, "on_demand = {}\nGuaranteed capacity for live demos"),
    ("wave-square", "LIVE SPOT", C["cyan"], "Market Rate", 0.55, "follows_spot_price = {}\nTracks live Nebius spot market"),
    ("sliders", "SPOT + MAX CAP", C["neon"], 'Cap "2.500"', 0.42, "spot_pricing_policy (3-dec USD)\nPreempts cleanly above ceiling"),
]
for (x, w), (ic, title, col, tag, frac, desc) in zip(cols(3, 0.45, 9.1, gap=0.22), modes):
    y, h = 1.16, 2.08
    s9.rect(x, y, w, h, fill=C["card"], line=col, line_w=1.2)
    s9.icon(ic, x + 0.18, y + 0.20, 0.24, color=col)
    s9.text(title, x + 0.52, y + 0.18, w - 0.66, 0.28, size=10.5, font=MONO, bold=True, color=C["white"], anchor="middle")
    s9.text(tag, x + 0.18, y + 0.56, w - 0.36, 0.36, size=16, font=TITLE, bold=True, color=col, anchor="middle")
    bar_meter(s9, x + 0.18, y + 1.00, w - 0.36, 0.12, frac, col)
    s9.text(desc, x + 0.18, y + 1.24, w - 0.36, 0.70, size=9.2, font=BODY, color=C["slate200"])

# Visual F2 State-Machine Diagram
s9.rect(0.45, 3.44, 9.1, 1.62, fill=C["cardAmber"], line=C["amber"], line_w=1.4)
s9.icon("triangle-exclamation", 0.64, 3.60, 0.28, color=C["amber"])
s9.text("FINDING F2: PRICING POLICY MUTABILITY LOCK (WORKFLOW)", 1.04, 3.58, 8.3, 0.30, size=11.0, font=MONO, bold=True, color=C["amber"], anchor="middle")

steps_f2 = [
    ("1. NODES RUNNING", "running_vm_count > 0", C["red"]),
    ("2. POLICY LOCKED", "FAILED_PRECONDITION", C["amber"]),
    ("3. SCALE TO ZERO", "gpu_node_count = 0", C["cyan"]),
    ("4. EDIT / DELETE", "Clean tofu apply", C["neon"]),
]
for idx, (st, sub, col) in enumerate(steps_f2):
    sx = 0.65 + idx * 2.26
    s9.rect(sx, 4.02, 1.94, 0.84, fill=C["cardAlt"], line=col, line_w=1.1)
    s9.text(st, sx + 0.08, 4.10, 1.78, 0.28, size=8.8, font=MONO, bold=True, color=col, align="center", anchor="middle")
    s9.text(sub, sx + 0.08, 4.44, 1.78, 0.30, size=8.6, font=BODY, color=C["white"], align="center", anchor="middle")
    if idx < 3:
        s9.icon("arrow-right", sx + 2.02, 4.34, 0.16, color=C["amber"])

s9.notes(
    "WHY THIS SLIDE EARNS INSTANT RESPECT: Knowing the `nebius_billing_v1_pricing_policy` mutability lock before hitting it in front of a "
    "Customer proves deep familiarity with Nebius's v1 Billing API and prevents a mid-demo `FAILED_PRECONDITION` surprise. "
    "EXPLAINING SPOT TO CUSTOMERS: Nebius provider v0.6.96 cleanly separates `on_demand`, `follows_spot_price`, and `spot_pricing_policy` "
    "(mutually exclusive blocks on `nebius_mk8s_v1_node_group.template`). When a Customer supplies a max price cap, our module creates "
    "`nebius_billing_v1_pricing_policy` and wires its ID into the node group automatically. If market spot exceeds the cap, Nebius preempts "
    "cleanly instead of blowing the budget — ideal for checkpointed training with Kueue or torch-elastic, while keeping on-demand for live demos. "
    "Our cost-guard automatically uses your max price cap as the worst-case ceiling in `make plan` and `make apply`."
)


# =============================================================================
# SLIDE 10: 4-GATE FINOPS SHIELD (DARK PIPELINE + $100 BUDGET GAUGE)
# =============================================================================
s10 = deck.add_slide(bg=C["bgDark"], anchor="finops")
chrome(s10, "FinOps Engineering", "4-gate cost shield: $2.50 actual spend inside $100 cap", 10)

# Top Budget Gauge Infographic
s10.rect(0.45, 1.12, 9.1, 0.94, fill=C["card"], line=C["neon"], line_w=1.1)
s10.text("PREPAID BALANCE UTILIZATION ($100 CAP)", 0.65, 1.20, 4.5, 0.24, size=8.8, font=MONO, bold=True, color=C["neon"])
s10.text("~$2.50 SPENT (2 LIVE RUNS)  |  ~$97.50 INTACT  |  $0 IDLE", 4.80, 1.20, 4.55, 0.24, size=8.6, font=MONO, bold=True, color=C["white"], align="right")
bar_meter(s10, 0.65, 1.54, 8.70, 0.32, 0.03, C["neon"])

# 4 Sequential Gates
gates = [
    ("calculator", "GATE 1", "Anti-Bypass Est.", C["neon"], "Blocks TF_VAR_gpu_*,\n-var & auto.tfvars"),
    ("clipboard-check", "GATE 2", "Preflight + Vault", C["cyan"], "600 perms, git check,\nInfisical vault backup"),
    ("hand", "GATE 3", "HOURS x $ Cap", C["amber"], "Refuses missing HOURS\nor spend > BUDGET_USD"),
    ("clock", "GATE 4", "Fail-Safe TTL", C["violet"], "Auto-destroy arms even\non partial apply fail"),
]
for idx, (ic, num, title, col, desc) in enumerate(gates):
    gx = 0.45 + idx * 2.33
    gw = 2.11
    s10.rect(gx, 2.24, gw, 2.26, fill=C["card"], line=col, line_w=1.2)
    s10.rect(gx, 2.24, gw, 0.06, fill=col)
    s10.icon(ic, gx + 0.16, 2.44, 0.24, color=col)
    s10.text(num, gx + 0.48, 2.42, 1.48, 0.26, size=8.8, font=MONO, bold=True, color=col, anchor="middle")
    s10.text(title, gx + 0.16, 2.80, gw - 0.32, 0.34, size=11.2, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s10.text(desc, gx + 0.16, 3.24, gw - 0.32, 1.04, size=9.4, font=BODY, color=C["slate200"])
    if idx < 3:
        s10.icon("arrow-right", gx + gw + 0.04, 3.26, 0.15, color=C["slate400"])

s10.rect(0.45, 4.64, 9.1, 0.46, fill=C["cardAmber"], line=C["amber"], line_w=1)
s10.icon("circle-info", 0.62, 4.76, 0.22, color=C["amber"])
s10.text(
    "Honest caveat (F3): Local systemd-run timers reset on host reboot; enterprise Day-2 moves TTL to cloud.",
    0.94, 4.70, 8.45, 0.34, size=9.4, font=BODY, bold=True, color=C["slate200"], anchor="middle",
)

s10.notes(
    "WHY CFOs & PLATFORM LEADS LOVE THIS SLIDE: GPU sprawl is the #1 blocker to approving AI cloud PoCs. "
    "Walk through how we engineered FinOps protection before spending dollar #1: nobody can sneak an 8x H200 past the estimator via "
    "`TF_VAR_gpu_preset`, `-var`, `*.auto.tfvars`, or a stale `tfplan.out`, and `make apply` refuses outright without an explicit `HOURS=<n>` "
    "that fits inside `BUDGET_USD`. "
    "REAL PROOF POINT FROM OUR OWN RUN: When our Run #2 apply failed halfway through on the `cuda12.8` OS-coupling error (Finding F8), "
    "our failure-safe guard actually fired in production — detected non-empty state via `tofu state list`, printed a loud warning, armed "
    "the 1-hour auto-destroy timer automatically, and exited non-zero! "
    f"Pair this with Slide {deck.ref('diff')} where we show how we replace local systemd-run with a cloud-hosted TTL controller in production."
)


# =============================================================================
# SLIDE 11: PRODUCT FEEDBACK LOG F1-F8 (DARK 2x2 QUADRANT INFOGRAPHIC + CHIPS)
# =============================================================================
s11 = deck.add_slide(bg=C["bgDark"], anchor="feedback")
chrome(s11, "Closing the Loop to Product", "8 reproducible findings (F1-F8) · 5 Quick Wins ready now", 11)

# Left: Visual 2x2 Impact vs Effort Quadrant Chart
qx, qy, qw, qh = 0.45, 1.14, 4.30, 3.92
s11.rect(qx, qy, qw, qh, fill=C["card"], line=C["borderHi"], line_w=1.2)
# Top-left Quick Win shaded quadrant
s11.rect(qx + 0.04, qy + 0.04, qw / 2 - 0.04, qh / 2 - 0.04, fill=C["cardLime"])
# Crosshair axes
s11.rect(qx + qw / 2, qy + 0.08, 0.02, qh - 0.16, fill=C["borderHi"])
s11.rect(qx + 0.08, qy + qh / 2, qw - 0.16, 0.02, fill=C["borderHi"])

s11.text("QUICK WINS (HIGH IMPACT)", qx + 0.14, qy + 0.12, 1.95, 0.24, size=8.0, font=MONO, bold=True, color=C["neon"])
s11.text("STRATEGIC PLATFORM", qx + qw / 2 + 0.12, qy + 0.12, 1.95, 0.24, size=8.0, font=MONO, bold=True, color=C["amber"])
s11.text("LOW EFFORT ->", qx + 0.14, qy + qh - 0.28, 1.60, 0.22, size=8.0, font=MONO, color=C["slate500"])
s11.text("HIGH EFFORT ->", qx + qw - 1.50, qy + qh - 0.28, 1.40, 0.22, size=8.0, font=MONO, color=C["slate500"], align="right")

# Plot F1-F8 nodes inside quadrant
dots = [
    ("F1", 0.22, 0.26, C["cyan"]),
    ("F5", 0.36, 0.34, C["red"]),
    ("F6", 0.18, 0.40, C["red"]),
    ("F7", 0.34, 0.18, C["neon"]),
    ("F8", 0.16, 0.18, C["neon"]),
    ("F2", 0.68, 0.28, C["amber"]),
    ("F3", 0.80, 0.20, C["amber"]),
    ("F4", 0.72, 0.42, C["cyan"]),
]
for fid, fx, fy, col in dots:
    px = qx + fx * qw - 0.24
    py = qy + fy * qh
    s11.rect(px, py, 0.48, 0.32, fill=C["bgDark"], line=col, line_w=1.3)
    s11.text(fid, px, py + 0.02, 0.48, 0.28, size=8.8, font=MONO, bold=True, color=col, align="center", anchor="middle")

# Right: 4 tight, scannable finding cards
findings = [
    ("F7 / F8", "Driverless Boot & OS/CUDA 13", C["neon"], "Explicit u24.04 + cuda13.0 -> 1m54s H200 Ready."),
    ("F5 / F6", "Endpoint https:// & GPU Taint", C["red"], "public_endpoint has scheme; 1-node taint blocks Cilium."),
    ("F2 / F3", "Spot Lock & Cloud GPU TTL", C["amber"], "Policy locked while VMs run; add cloud-side node TTL."),
    ("F1 / F4", "OpenTofu FQDN & Token Factory", C["cyan"], "Mirror to opentofu.org; unify Token Factory billing."),
]
for (y, h), (fid, title, col, desc) in zip(rows(4, 1.14, 3.92, gap=0.14), findings):
    x, w = 4.95, 4.60
    s11.rect(x, y, w, h, fill=C["card"], line=C["borderHi"], line_w=1)
    s11.rect(x, y, 0.08, h, fill=col)
    s11.rect(x + 0.18, y + 0.14, 0.72, 0.28, fill=C["cardAlt"], line=col, line_w=0.9)
    s11.text(fid, x + 0.18, y + 0.15, 0.72, 0.26, size=8.4, font=MONO, bold=True, color=col, align="center", anchor="middle")
    s11.text(title, x + 0.98, y + 0.12, w - 1.12, 0.30, size=10.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s11.text(desc, x + 0.18, y + 0.48, w - 0.30, 0.34, size=9.2, font=BODY, color=C["slate200"], anchor="middle")

s11.notes(
    "YOUR SECRET WEAPON WITH JERROD & PRODUCT LEADERSHIP: "
    "Jerrod specifically highlighted closing the feedback loop from Customers back to Nebius Product. Every candidate says 'I love giving "
    "product feedback.' You brought 8 reproducible, real-world findings (F1-F8) from actual OpenTofu + live H200 MK8s runs — each with a "
    "clear symptom, clean engineered workaround, and constructive product proposal. "
    "HIGHLIGHT F7 & F8 SPECIFICALLY: Both came straight from our live H200 SXM deployment — discovering that omitting `drivers_preset` boots "
    "a driverless node and that setting `drivers_preset` requires explicit `template.os = \"ubuntu24.04\"` + `cuda13.0` on K8s 1.36. "
    "TONE COACHING: Keep it 100% partner-like and constructive, NEVER complainy. Say: 'None of these stopped us — we engineered clean fixes for all 8 and hit 1,505 tok/s on H200 SXM — and every single one is a high-leverage friction point I would feed straight to Product.'"
)


# =============================================================================
# SLIDE 12: DAY-2 PRODUCTION ROADMAP (DARK VISUAL UPGRADE PIPELINE)
# =============================================================================
s12 = deck.add_slide(bg=C["bgDark"], anchor="diff")
chrome(s12, "Day-2 Architecture Critique", "PoC -> Fortune 500 Production: 5 deliberate upgrades", 12)

s12.rect(0.45, 1.12, 1.85, 0.36, fill=C["cardAlt"], line=C["borderHi"], line_w=0.8)
s12.text("DOMAIN", 0.55, 1.14, 1.65, 0.32, size=8.6, font=MONO, bold=True, color=C["slate400"], anchor="middle")
s12.rect(2.40, 1.12, 3.00, 0.36, fill=C["cardAmber"], line=C["amber"], line_w=0.9)
s12.text("$100 POC REALITY", 2.50, 1.14, 2.80, 0.32, size=8.6, font=MONO, bold=True, color=C["amber"], anchor="middle")
s12.rect(5.68, 1.12, 3.87, 0.36, fill=C["cardLime"], line=C["neon"], line_w=0.9)
s12.text("ENTERPRISE PRODUCTION", 5.78, 1.14, 3.67, 0.32, size=8.6, font=MONO, bold=True, color=C["neon"], anchor="middle")

diffs = [
    ("Topology", "1x GPU node (taints=[]); PDBs stalled drain", "2-node CPU pool + tainted GPU pool + HA etcd"),
    ("FinOps / TTL", "Local systemd-run timer (F3) + local state", "Cloud-hosted TTL controller + S3 locked state"),
    ("Benchmarks", "4.1s burst ($0.997/1M GPU-only) on 1x PCIe", "1h steady vllm bench + 2x 8-GPU 400G IB NCCL"),
    ("Security", "Public MK8s API + kubectl port-forward", "Private MK8s API + Tailscale/VPN + Envoy OIDC"),
    ("Telemetry", "External Alloy scrape; Token Factory parked", "Managed Prometheus/DCGM + unified Token Factory"),
]

for (y, h), (dom, poc, prod) in zip(rows(5, 1.58, 3.48, gap=0.09), diffs):
    s12.rect(0.45, y, 1.85, h, fill=C["card"], line=C["borderHi"], line_w=0.8)
    s12.text(dom, 0.55, y + 0.08, 1.65, h - 0.16, size=10.2, font=TITLE, bold=True, color=C["cyan"], anchor="middle")

    s12.rect(2.40, y, 3.00, h, fill=C["card"], line=C["border"], line_w=0.8)
    s12.text(poc, 2.50, y + 0.08, 2.80, h - 0.16, size=9.2, font=BODY, color=C["slate200"], anchor="middle")

    s12.icon("arrow-right", 5.47, y + (h - 0.16) / 2, 0.15, color=C["neon"])

    s12.rect(5.68, y, 3.87, h, fill=C["cardLime"], line=C["neon"], line_w=0.9)
    s12.text(prod, 5.78, y + 0.08, 3.67, h - 0.16, size=9.4, font=BODY, bold=True, color=C["white"], anchor="middle")

s12.notes(
    "THE PRINCIPAL SOLUTIONS ARCHITECT DIFFERENTIATOR (USE THIS WHEN ASKED 'WHAT WOULD YOU CHANGE?'): "
    "Junior engineers defend their PoC; Principal SAs proactively call out every PoC shortcut and explain the exact Day-2 production architecture. "
    "Walk through the 5 concrete upgrades: "
    "1) TOPOLOGY: Our single-node PoC ran `taints=[]` so Cilium/CoreDNS could schedule, which also caused 6 `kube-system` PDBs to stall node drain "
    "during destroy until we cleared them. Production ALWAYS separates a small CPU system pool from tainted GPU pools + 3-node HA etcd + DRA. "
    "2) FINOPS & STATE: Move OpenTofu state to an encrypted Nebius S3 backend with locking, and replace laptop-bound `systemd-run` timers (F3) "
    "with a cloud-side TTL sweeper. "
    "3) BENCHMARKS: Graduate from a 4.1s closed-loop burst to a 1-hour steady-state `vllm bench` with full TCO (control plane + disk + S3) "
    "and a 2-node 8x H200 Quantum-2 InfiniBand `all_reduce_perf` NCCL validation. "
    "4) SECURITY: Lock MK8s to private endpoint + VPN/Tailscale bastion + in-cluster gateway with OIDC + DCGM GPU metrics."
)


# =============================================================================
# SLIDE 13: ENTERPRISE Q&A & LIVE ARTIFACTS (ALL-DARK EXECUTIVE CLOSE)
# =============================================================================
s13 = deck.add_slide(bg=C["bgDark"], anchor="last")
chrome(s13, "Enterprise Readiness", "Hard Customer questions answered + live artifacts", 13)

qas = [
    ("Why Nebius over hyperscalers?", C["neon"],
     "AI-native H200/B200 clusters, non-blocking 400G Quantum-2 IB, 1m54s MK8s GPU boot, and $0.997/1M burst economics."),
    ("How do you stop $50K GPU sprawl?", C["amber"],
     "4-gate FinOps shield: mandatory HOURS x BUDGET_USD cap, anti-bypass estimator, 500 GiB S3 cap, failure-safe TTL."),
    ("What if ML teams want Slurm or Ray?", C["cyan"],
     "MK8s is the common substrate: Nebius Solutions Library ships Soperator (Slurm on K8s), Ray, SkyPilot & Kueue."),
    ("Where can we inspect the live proof?", C["violet"],
     "Interactive 3x WebGL2 portal + voice tour at nebius.nixfred.com, live Grafana stack, OpenTofu IaC & F1-F8 log."),
]

for (x, y, w, h), (q, col, a) in zip(grid(2, 2, 0.45, 1.14, 9.1, 3.24, gap_x=0.24, gap_y=0.18), qas):
    s13.rect(x, y, w, h, fill=C["card"], line=C["borderHi"], line_w=1)
    s13.rect(x, y, w, 0.46, fill=C["cardAlt"])
    s13.rect(x, y, 0.08, h, fill=col)
    s13.icon("circle-question", x + 0.18, y + 0.12, 0.22, color=col)
    s13.text(q, x + 0.48, y + 0.08, w - 0.58, 0.32, size=10.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s13.text(a, x + 0.20, y + 0.58, w - 0.34, h - 0.68, size=9.6, font=BODY, color=C["slate200"])

# Bottom CTA / Contact Strip
s13.rect(0.45, 4.54, 9.1, 0.56, fill=C["cardLime"], line=C["neon"], line_w=1.2)
s13.text(
    "LIVE PORTAL: nebius.nixfred.com   |   GRAFANA: grafana.nixfred.com   |   WEB: nixfred.com   |   frednix@gmail.com",
    0.60, 4.66, 8.80, 0.32, size=9.4, font=MONO, bold=True, color=C["neon"], align="center", anchor="middle",
)

s13.notes(
    "CLOSING & Q&A COACHING (FOR FRED): "
    "End strong, calm, and crisp: 'Everything in this deck is real, repeatable, and torn down to $0 idle. I built it the way I would onboard "
    "a Fortune 500 Customer onto Nebius AI Cloud on Day 1: sovereign PII boundaries, proven H200 SXM economics, hard FinOps controls, a "
    "constructive feedback loop back to Product, and a clear Day-2 production roadmap. Where would you like to dive deepest next?' "
    "IF ASKED ABOUT INFINIBAND FABRICS: `us-central1-a` is the H200 NVLink fabric (`us-central1-b` is B200) — always confirm active project "
    "fabric quota before provisioning multi-node 8x H200 clusters. "
    "IF ASKED ABOUT SECURITY & COMPLIANCE: Point to zero secrets in git, `chmod 600` local key files, Infisical vault backup (12 keys SHA-256 "
    "verified), `make preflight` automated secret-leak checks, and our live Tier 0 PII regex hard-lock preventing sensitive data egress."
)

out_path = ROOT / "nebius-customer-zero-demo-playbook.pptx"
out = deck.save(str(out_path))
print(f"Wrote {out}")
