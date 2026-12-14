"""
Nebius Customer Zero - Architecture & Field Proof Deck (v2.0)
ALL-DARK Obsidian Infographic Edition.
Built with super-preso (10 x 5.625 in, 100% dark canvas, high-signal visuals).
- Visible slides: Executive-ready, minimal copy, infographic-first for Nebius
  Leadership and enterprise Customers.
- Companion notes: Clean, share-safe technical architecture details, live H200
  telemetry methodology, FinOps guardrails, and Day-2 production roadmap.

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
    "Nebius Customer Zero v2.2 - 3-Tier Hybrid AI Cloud on H200 SXM",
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
        "NEBIUS CUSTOMER ZERO v2.2  |  FRED NIX (@nixfred)  |  nebius.nixfred.com",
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
    "CUSTOMER ZERO v2.2  |  us-central1  |  NVIDIA H200 SXM",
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
    "Modular OpenTofu landing zone  |  Live H200 SXM benchmarks  |  Demo PII policy router  |  $100 FinOps guard  |  8 Product findings",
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
    "Fred Nix (@nixfred)  |  Portal: nebius.nixfred.com  |  Grafana: graf.nixnet.dev  |  nixfred.com  |  Dec 2026",
    0.65, 5.14, 8.7, 0.28,
    size=9.0, font=MONO, color=C["slate400"],
)

s1.notes(
    "EXECUTIVE SUMMARY — NEBIUS CUSTOMER ZERO (us-central1, Project NixNet): "
    "Built from scratch on a personal $100 prepaid balance on Nebius AI Cloud in us-central1 to validate how a regulated enterprise Customer "
    "transitions from a local sovereign AI box onto Managed Service for Kubernetes (MK8s) running NVIDIA H200 SXM silicon. "
    "Everything in this deck was provisioned via modular OpenTofu (v1.13.11 + registry.terraform.io/nebius/nebius v0.6.96), benchmarked live "
    "with 100 vLLM inference requests reaching 1,505.2 tokens/sec, protected by a live Patient ePHI / 42 CFR Part 2 egress firewall and 4-layer "
    "FinOps guardrails, streamed into Prometheus and Grafana, and cleanly torn back down to 0 active resources ($0 idle spend). "
    "Interactive portal: https://nebius.nixfred.com | Detailed F1-F8 Findings Sheet: https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit."
)


# =============================================================================
# SLIDE 2: 5-PILLAR EXECUTION SCORECARD (DARK INFOGRAPHIC MATRIX)
# =============================================================================
s2 = deck.add_slide(bg=C["bgDark"], anchor="jd")
chrome(s2, "Execution Scorecard", "Five enterprise SA pillars proven on live Nebius silicon", 2)

jd_rows = [
    ("01", "Hybrid AI Economics", C["neon"], "T0 Local PII ($0) -> T1 Token Factory -> T2 H200 ($0.997/1M)", f"S{deck.ref('story')}/S{deck.ref('bench')}"),
    ("02", "Hands-On MK8s + H200", C["cyan"], "OpenTofu v1.13 + CUDA 13.0 | 1m54s boot | 100 vLLM reqs + S3", f"S{deck.ref('arch')}/S{deck.ref('proof')}"),
    ("03", "Security & $100 FinOps", C["amber"], "Demo PII policy route | 4-layer budget cap | Infisical vault", f"S{deck.ref('spot')}/S{deck.ref('finops')}"),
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
    "CUSTOMER ZERO ARCHITECTURE OVERVIEW: "
    "This build is organized around five practical pillars for enterprise AI cloud adoption on Nebius: "
    "1) Hybrid AI Economics — keeping regulated patient and enterprise data on-prem (Tier 0), bursting spiky workloads to Nebius Token Factory "
    "(Tier 1), and landing sustained inference on dedicated MK8s H200 SXM (Tier 2). "
    "2) Hands-On AI Infrastructure — 4-module OpenTofu landing zone (VPC, MK8s v1.36.6, H200 SXM node group with Ubuntu 24.04 + CUDA 13.0, and S3 Object Storage). "
    "3) Enterprise FinOps & Sovereignty — mandatory runtime TTL guardrails, $100 prepaid hard cap, Infisical vault key hygiene, and 2ms inline ePHI firewall. "
    "4) Product Feedback Loop — 8 real, reproducible Day-1 onboarding findings (F1-F8) with engineered workarounds and constructive product proposals. "
    "5) Day-2 Production Roadmap — exact upgrades required to graduate this PoC into a Fortune 500 multi-node deployment."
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
     "Demo PII policy router (gemma4:26b) · prod uses audited DLP + BAA"),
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
    "3-TIER HYBRID AI ROUTING ARCHITECTURE: "
    "Regulated healthcare and enterprise Customers rarely move 100% of inference traffic to the cloud on Day 1. A single OpenAI-compatible router "
    "solves both data sovereignty and unit economics cleanly: "
    "Tier 0 (Local Sovereign AI): 128 GB unified-memory local box serving at 55 tok/s with $0 cloud egress. Any prompt containing Patient ePHI, "
    "MRN identifiers, 42 CFR Part 2 clinical data, or secret keys is intercepted in 2ms by the demo regex policy router and routed locally to Tier 0 (production pairs this pattern with audited DLP and a signed BAA) even if the "
    "caller explicitly requests H200. "
    "Tier 1 (Nebius Token Factory): Serverless burst layer ($0 idle, pay-per-token) for spiky, de-identified workloads cleared by data protection policy. "
    "Tier 2 (Nebius MK8s + NVIDIA H200 SXM): Dedicated GPU serving (141 GB HBM3e @ 4.8 TB/s) delivering 1,505.2 tok/s at c=32, with a 3-line "
    "Terraform upgrade path to 8x H200 HGX + Quantum-2 400 Gb/s InfiniBand GPUDirect RDMA."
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
    ("volume-high", "10-CH VOICE WALKTHROUGH", C["cyan"], "Self-driving Fred audio tour + Field Guide"),
]
for (x, w), (ic, head, col, desc) in zip(cols(3, 0.45, 9.1, gap=0.20), pillars):
    y, h = 4.06, 1.02
    s4.rect(x, y, w, h, fill=C["card"], line=C["borderHi"], line_w=1)
    s4.rect(x, y, 0.08, h, fill=col)
    s4.icon(ic, x + 0.20, y + 0.16, 0.22, color=col)
    s4.text(head, x + 0.48, y + 0.14, w - 0.58, 0.26, size=9.2, font=MONO, bold=True, color=C["white"], anchor="middle")
    s4.text(desc, x + 0.20, y + 0.50, w - 0.34, 0.40, size=9.2, font=BODY, color=C["slate200"], anchor="middle")

s4.notes(
    "INTERACTIVE LIVE PORTAL & OBSERVABILITY (https://nebius.nixfred.com): "
    "The live showcase binds real Nebius H200 telemetry and OpenTofu architecture directly to interactive WebGL2 and Canvas visualizations: "
    "1) Interactive Patient ePHI / 42 CFR Part 2 Firewall Sandbox (#pii-sandbox): Test clinical ePHI, HIPAA, secret-key, and clean de-identified "
    "prompts live to see 2ms interception and zero-egress routing to Tier 0 Local. "
    "2) 3D Celestial Sphere (#constellation): Real-time 3D topology around the rented H200 SXM core, with live 1x -> 8x H200 HGX + 400G Quantum-2 "
    "InfiniBand cluster expansion (7 sibling H200 cores + twin 400G IB rings igniting in 3D). "
    "3) 3D SYNAPSE Trace Engine (#trace-flight) & Self-Driving Audio Walkthrough: 9 skippable chapters with synchronized visual focus and live "
    "Prometheus/Grafana metrics at https://graf.nixnet.dev/."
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
    "Portal: nebius.nixfred.com   |   Grafana: graf.nixnet.dev (Prometheus/Loki/Tempo)   |   Vault: Infisical (0 secrets in Git)",
    0.96, 4.64, 8.45, 0.34, size=9.2, font=MONO, bold=True, color=C["white"], anchor="middle",
)

s5.notes(
    "MODULAR OPENTOFU LANDING ZONE (us-central1): "
    "Four isolated modules provision 5 core Nebius resources cleanly and repeatably: "
    "1) Provider Hierarchy: `nebius_mk8s_v1_node_group.parent_id` takes the MK8s Cluster ID, whereas VPC, MK8s cluster, GPU Cluster, "
    "PricingPolicy, and Object Storage Bucket all take the Nebius Project ID (`NixNet` in `us-central1`). "
    "2) Verified GPU Boot: Explicitly pinning `template.os = \"ubuntu24.04\"` + `gpu_settings.drivers_preset = \"cuda13.0\"` brought the "
    "1x H200 SXM node to `Ready` with `nvidia.com/gpu: 1` and NVIDIA Driver 580.196.07 in 1 minute 54 seconds. "
    "3) Observability & Secret Hygiene: Grafana Alloy scrapes the 3-tier router every 15s into Prometheus/Grafana (`graf.nixnet.dev`), "
    "and zero credentials are committed to git (all 12 keys vaulted in Infisical with strict `chmod 600` local key files)."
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
s6.text("126.8 / 140.4 GiB HBM3e (AWQ + KV pool)", 6.36, 3.58, 3.05, 0.34, size=8.8, font=BODY, color=C["slate200"])

s6.rect(6.18, 4.19, 3.37, 0.88, fill=C["card"], line=C["borderHi"], line_w=1)
s6.rect(6.18, 4.19, 0.08, 0.88, fill=C["amber"])
s6.text("TIER 0 vs TIER 2 SPEEDUP", 6.36, 4.26, 3.05, 0.26, size=10.2, font=TITLE, bold=True, color=C["white"])
s6.text("Local 55 tok/s ($0) vs H200 76 -> 1,505 tok/s", 6.36, 4.58, 3.05, 0.34, size=8.8, font=BODY, color=C["slate200"])

s6.notes(
    "LIVE H200 SXM BENCHMARK METHODOLOGY & ECONOMICS: "
    "All metrics were measured live on Nebius AI Cloud us-central1 on Dec 12, 2026 (`docs/proofs/h200-full-telemetry.json`) serving "
    "Qwen2.5-32B-AWQ on vLLM across 100 live requests (17,844 output tokens): "
    "Single-stream baseline (c=1) delivers 79.0 tok/s (~$18.99 / 1M output tokens). At 32 concurrent streams (c=32), aggregate throughput "
    "scales 19x to 1,505.2 tok/s (48.8 tok/s per user) while median latency stays under 4s and GPU power moves only 489W -> 587W of 700W TDP, "
    "backed by 141 GB HBM3e (4.8 TB/s bandwidth) holding 126.8 GB of AWQ weights + PagedAttention KV-cache. "
    "Methodology note: $0.997 / 1M output tokens reflects GPU compute ($5.40/hr) over a 4.1s closed-loop burst excluding MK8s control plane and "
    "storage; TTFT (195.2ms) and TPOT (14.71ms) are pod-lifetime averages across all 100 vLLM requests."
)


# =============================================================================
# SLIDE 7: LIVE NEBIUS CONSOLE & SILICON PROOF (ALL-DARK 2x2 EVIDENCE GRID)
# =============================================================================
s7 = deck.add_slide(bg=C["bgDark"], anchor="proof")
chrome(s7, "Verified Execution", "Live Nebius Console captures & H200 SXM pod telemetry", 7)

s7.rect(0.45, 1.14, 4.45, 1.90, fill=C["card"], line=C["neon"], line_w=1)
s7.text("MK8s CLUSTER (MID-PROVISION 12:53 ET)", 0.58, 1.20, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["neon"])
s7.image(str(PROOFS / "nebius-mk8s-provisioning.png"), 0.55, 1.45, w=4.25, h=1.22)
s7.text("Ready state (1m54s) verified in raw kubectl/nvidia-smi logs", 0.58, 2.74, 4.20, 0.22, size=8.4, font=BODY, color=C["slate400"])

s7.rect(5.10, 1.14, 4.45, 1.90, fill=C["card"], line=C["amber"], line_w=1)
s7.text("OBJECT STORAGE (500 GiB CAP · POST-CLEANUP)", 5.23, 1.20, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["amber"])
s7.image(str(PROOFS / "nebius-s3-bucket.png"), 5.20, 1.45, w=4.25, h=1.22)
s7.text("0 objects left after PUT 200 / GET 200 / DEL 204 cleanup", 5.23, 2.74, 4.20, 0.22, size=8.4, font=BODY, color=C["slate400"])

s7.rect(0.45, 3.18, 4.45, 1.92, fill=C["card"], line=C["cyan"], line_w=1)
s7.text("NEBIUS OBSERVABILITY + graf.nixnet.dev", 0.58, 3.24, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["cyan"])
s7.image(str(PROOFS / "nebius-observability-overview.png"), 0.55, 3.49, w=4.25, h=1.26)
s7.text("Project NixNet view + external Grafana at graf.nixnet.dev", 0.58, 4.82, 4.20, 0.22, size=8.4, font=BODY, color=C["slate400"])

s7.rect(5.10, 3.18, 4.45, 1.92, fill=C["cardAlt"], line=C["neon"], line_w=1.2)
s7.text("RAW POD PROOF: nebius.nixfred.com/proofs/", 5.25, 3.26, 4.15, 0.24, size=8.4, font=MONO, bold=True, color=C["neon"])
s7.text(
    "GPU  : NVIDIA H200 SXM (00000000:8D:00.0)\n"
    "DRV  : 580.196.07  |  CUDA 13.0  |  u24.04\n"
    "VRAM : 127,739 / 143,771 MiB (vLLM PID 80)\n"
    "LOAD : 91-94% Util | 489-587W / 700W | 46-54C\n"
    "PROM : 62 Tier-2 reqs + demo Tier-0 router\n"
    "STOP : tofu destroy -> 0 res | 0 timers | $0",
    5.25, 3.56, 4.18, 1.44, size=8.2, font=MONO, color=C["slate200"],
)

s7.notes(
    "LIVE NEBIUS CONSOLE & SILICON VERIFICATION: "
    "Direct captures from Project NixNet (`us-central1`) paired with raw public proof logs at https://nebius.nixfred.com/proofs/: "
    "1) Managed Service for Kubernetes: console screenshot captured mid-provision at 12:53 ET; Ready state (K8s v1.36.6, nvidia.com/gpu=1, 1m54s) "
    "is verified verbatim in https://nebius.nixfred.com/proofs/cluster-snapshot.txt. "
    "2) Object Storage: `nixnet-customer-zero-2026` (500 GiB quota) captured at 0 objects after automated PUT 200 / GET 200 / DELETE 204 cleanup "
    "of the 5,631-byte telemetry JSON (published at https://nebius.nixfred.com/proofs/h200-full-telemetry.json). "
    "3) Observability: Nebius native bucket and cluster telemetry paired with external Prometheus/Grafana (`graf.nixnet.dev`). "
    "4) GPU Telemetry & Teardown: `nvidia-smi` inside `vllm-h200` (https://nebius.nixfred.com/proofs/nvidia-smi-h200.txt) confirmed NVIDIA H200, "
    "Driver 580.196.07, CUDA 13.0, 127,739 / 143,771 MiB VRAM, followed by clean `tofu destroy` back to 0 resources and $0 idle spend."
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
    'gpu_preset = "8gpu-128vcpu-1600gb"\ngpu_node_count = 1\nenable_infiniband_gpu_cluster = true',
    5.53, 4.08, 3.70, 0.70, size=8.4, font=MONO, color=C["cyan"],
)

s8.notes(
    "ZERO RE-ARCHITECTURE SCALE PATH (1x H200 PoC -> 8x H200 HGX + 400G INFINIBAND): "
    "The same OpenTofu codebase scales from a $5.40/hr single-GPU validation node to a multi-node HGX H200 + Quantum-2 InfiniBand training "
    "cluster with a 3-line variable change in `terraform.tfvars` — preserving the exact same VPC, MK8s control plane, S3 Object Storage bucket, "
    "and observability stack. "
    "Plan-time safety: A Terraform lifecycle precondition in `modules/gpu-node-group/main.tf` blocks `enable_infiniband_gpu_cluster = true` on "
    "`1gpu-16vcpu-200gb` before touching the Nebius API. "
    "Interconnect architecture: Intra-node GPUs communicate over 4th-gen NVLink/NVSwitch at 900 GB/s per GPU; inter-node traffic runs over "
    "ConnectX-7 NICs at 400 Gb/s per GPU on Quantum-2 InfiniBand with GPUDirect RDMA for multi-node NCCL AllReduce."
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
    "PREEMPTIBLE SPOT PRICING & F2 MUTABILITY LOCK WORKFLOW: "
    "Nebius provider v0.6.96 separates `on_demand`, `follows_spot_price`, and `spot_pricing_policy` as mutually exclusive blocks on "
    "`nebius_mk8s_v1_node_group.template`. When a Customer provides a max price cap, the module provisions `nebius_billing_v1_pricing_policy` "
    "and wires its ID into the node group automatically. If market spot exceeds the cap, Nebius preempts cleanly instead of breaching budget — "
    "well-suited for checkpointed training with Kueue or torch-elastic, while keeping on-demand for interactive inference demos. "
    "Operational caveat (Finding F2): A PricingPolicy cannot be modified or deleted while `running_vm_count > 0` (`FAILED_PRECONDITION`). "
    "The documented runbook scales the node group to 0 first, rotates or removes the policy, and scales back up; the cost-guard enforces the "
    "configured max price cap as the ceiling in `make plan` and `make apply`."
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
    "4-LAYER FINOPS GUARDRAIL ARCHITECTURE ($100 PREPAID CAP): "
    "Unbounded GPU spend is a primary enterprise objection during AI cloud PoCs. This repository enforces four layers before dollar #1: "
    "1) Preflight checks verify 600 key permissions and zero git secret leaks. "
    "2) Anti-bypass estimator blocks `TF_VAR_gpu_*`, `-var`, `*.auto.tfvars`, and stale plans, refusing `make apply` without an explicit `HOURS=<n>` "
    "that fits inside `BUDGET_USD`. "
    "3) Failure-safe auto-destroy: During Run #2, when apply failed mid-flight on the `cuda12.8` OS-coupling error (Finding F8), the guardrail "
    "detected non-empty state via `tofu state list`, emitted a loud warning, automatically armed the 1-hour `systemd-run` auto-destroy timer, and "
    "exited non-zero. "
    f"4) Production evolution (Slide {deck.ref('diff')}): Replaces workstation-bound local timers (Finding F3) with a cloud-hosted TTL controller."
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

# Plot F1-F8 nodes inside quadrant (spaced cleanly with zero border touch)
dots = [
    ("F1", 0.26, 0.29, C["cyan"]),
    ("F5", 0.39, 0.36, C["red"]),
    ("F6", 0.16, 0.41, C["red"]),
    ("F7", 0.36, 0.17, C["neon"]),
    ("F8", 0.15, 0.17, C["neon"]),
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
    "PRODUCT FEEDBACK LOG (F1-F8) — CLOSING THE LOOP TO NEBIUS PRODUCT: "
    "Eight real, reproducible onboarding findings captured directly from live OpenTofu + H200 MK8s runs on us-central1, each paired with an "
    "engineered workaround and a constructive product proposal. Five are high-impact, low-effort Quick Wins (F1, F5, F6, F7, F8): "
    "F1 OpenTofu registry mirror | F2 Spot PricingPolicy mutability lock | F3 Cloud-side GPU node-group TTL | F4 Unified Token Factory billing & "
    "CLI packaging | F5 MK8s public_endpoint https:// scheme docs | F6 Single-node GPU taint guidance | F7 Unset `drivers_preset` DX default "
    "warning | F8 Implicit Ubuntu OS-to-CUDA matrix validation at plan time. "
    "Full detailed table with repro steps, workarounds, and product proposals: https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit."
)


# =============================================================================
# SLIDES 12-19: DEDICATED ENGINEERING DEEP-DIVE SLIDE PER FINDING (F1-F8)
# =============================================================================
FINDING_SPECS = [
    {
        "id": "F1", "col": C["cyan"], "quad": "QUICK WIN", "sev": "HIGH", "eff": "LOW",
        "resource": "OpenTofu v1.13.11 / registry.opentofu.org",
        "title": "OpenTofu Default Registry Resolution Gap",
        "symptom": "Running `tofu init` with `source = \"nebius/nebius\"` fails immediately because registry.opentofu.org does not mirror the Nebius provider.",
        "repro": "required_providers {\n  nebius = {\n    source  = \"nebius/nebius\"\n    version = \"~> 0.6\"\n  }\n}\n# Error: Failed to query available provider packages",
        "workaround": "Pinned `source = \"registry.terraform.io/nebius/nebius\"` in `versions.tf` (works identically in both OpenTofu and Terraform).",
        "fix": "// PR -> opentofu/registry: providers/n/nebius/nebius.json\n{ \"repository\": \"https://github.com/nebius/terraform-provider-nebius\" }\n// + docs/terraform-provider: document FQDN fallback\n// Test: tofu init with source=\"nebius/nebius\" -> 200 OK",
        "note": "Finding F1 technical handoff: OpenTofu adoption is growing rapidly across enterprise platform teams. During Customer Zero Day-1 init on OpenTofu v1.13.11, the short provider source `nebius/nebius` failed resolution against registry.opentofu.org. Pinning the fully qualified `registry.terraform.io/nebius/nebius` resolved cleanly and validated all 5 resources. Submitting `providers/n/nebius/nebius.json` to `opentofu/registry` is a 1-file PR that removes Day-1 friction for every OpenTofu shop. Full patch spec and test case are in the shared Google Sheet.",
    },
    {
        "id": "F2", "col": C["amber"], "quad": "STRATEGIC", "sev": "HIGH", "eff": "MED-HIGH",
        "resource": "nebius_billing_v1_pricing_policy",
        "title": "Spot PricingPolicy Mutability Lock While VMs Run",
        "symptom": "Editing or deleting `nebius_billing_v1_pricing_policy` while `running_vm_count > 0` throws `FAILED_PRECONDITION` at apply time with no plan-time warning.",
        "repro": "resource \"nebius_billing_v1_pricing_policy\" \"spot\" {\n  max_price = \"2.500\" # change -> 2.750 while active\n}\n# Error: FAILED_PRECONDITION (policy in use by active VMs)",
        "workaround": "Added 3-decimal USD regex validation in `modules/gpu-node-group` plus a scale-to-zero runbook before rotating or deleting a spot policy.",
        "fix": "// Proposed PR -> terraform-provider-nebius: billing/pricing_policy.go\nif state.RunningVMCount > 0 && plan.MaxPrice != state.MaxPrice {\n  resp.Diagnostics.AddWarning(\"Policy locked\", \"Scale node group to 0\")\n} // + backend: support atomic policy_id swap on node_group",
        "note": "Finding F2 technical handoff: Reproduced in Nebius provider v0.6.96 schema, which enforces a strict lock on `nebius_billing_v1_pricing_policy` whenever running VMs reference the policy ID. Attempting to adjust max_price or destroy the policy mid-run fails with `FAILED_PRECONDITION` during apply rather than flagging at plan time. Adding a `ModifyPlan` check in `billing/pricing_policy.go` (and atomic policy_id rotation on the backend) prevents mid-maintenance apply failures. Full patch spec and test case are in the shared Google Sheet.",
    },
    {
        "id": "F3", "col": C["amber"], "quad": "STRATEGIC", "sev": "CRITICAL", "eff": "HIGH",
        "resource": "nebius_mk8s_v1_node_group / Billing Alerts",
        "title": "No Native Cloud-Side Spend Cap or GPU Node TTL",
        "symptom": "Nebius Console budget alerts only send email; they do not stop runaway PoC GPU spend overnight. Local `systemd-run` timers vanish if the workstation reboots.",
        "repro": "# 1x H200 = $5.40/hr ($129.60/day) | 8x H200 = $43.20/hr\n# Budget alert hits $100 -> email only, nodes stay UP\n# Host reboot -> local systemd-run timer lost -> unbounded burn",
        "workaround": "Built 4-layer local guardrail: mandatory `HOURS`, `$100` cap, override block (`TF_VAR_*` / `-var`), and failure-safe `systemd-run` auto-destroy timer.",
        "fix": "// PR -> mk8s/v1/node_group.proto + terraform-provider-nebius\nmessage AutoTerminationPolicy {\n  google.protobuf.Duration max_lifetime = 1; // e.g. \"2h\"\n  bool scale_to_zero_on_expiry = 2;\n} // Test: node group scales to 0 after TTL even if client offline",
        "note": "Finding F3 technical handoff: Enterprise CFOs and platform leads hesitate to approve GPU PoCs when budget alerts only send email. While our local 4-layer guardrail protected our $100 prepaid balance (spending ~$2.50 across two live runs and even arming the destroy timer on a partial apply failure), any workstation-bound timer is lost on host reboot. Adding `AutoTerminationPolicy.max_lifetime` to `nebius_mk8s_v1_node_group` guarantees $0 idle burn across all PoC and dev accounts even when the engineer's laptop is offline. Full proto/HCL spec is in the shared Google Sheet.",
    },
    {
        "id": "F4", "col": C["cyan"], "quad": "STRATEGIC", "sev": "MEDIUM", "eff": "MEDIUM",
        "resource": "Token Factory + Nebius CLI",
        "title": "Fragmented Token Factory Ledger & CLI Packaging Gap",
        "symptom": "Token Factory uses a separate billing ledger from Nebius AI Cloud prepaid balance, and `nebius` CLI lacks native Debian/Arch apt/pacman packages.",
        "repro": "# AI Cloud prepaid balance ($100) != Token Factory balance\n# command -v nebius -> not found on Debian 13 / Arch Linux\n# Blocks automated `nebius billing cost-estimate` in CI",
        "workaround": "Built static `pricing.json` cost-guard (`$5.40/hr` 1x, `$43.20/hr` 8x) and modularized Tier 1 Token Factory as a clean router toggle.",
        "fix": "// PR 1 -> billing: tenant_ledger.shared_credit_pool = true\n// PR 2 -> nebius-cli/.goreleaser.yaml: add nfpms [deb, rpm]\n// + publish apt.nebius.cloud + AUR PKGBUILD\n// Test: apt install nebius-cli && nebius billing estimate --json",
        "note": "Finding F4 technical handoff: Customers adopting a hybrid serverless + dedicated GPU architecture expect one unified credit pool across Token Factory and MK8s GPU clusters. Separate billing ledgers add procurement friction during initial PoCs, and missing Linux apt/pacman packages prevent automated CLI cost estimation in hardened CI runners. Adding `nfpms` deb/rpm targets to `.goreleaser.yaml` and unifying tenant credits directly accelerates hybrid enterprise onboarding. Full spec is in the shared Google Sheet.",
    },
    {
        "id": "F5", "col": C["red"], "quad": "QUICK WIN", "sev": "LOW-MED", "eff": "LOW",
        "resource": "nebius_mk8s_v1_cluster.status.control_plane",
        "title": "MK8s Control Plane Endpoint Already Includes https:// Scheme",
        "symptom": "Provider schema describes `public_endpoint` as 'DNS name or IP', but live apply returned `https://pu.mk8scluster-...:443`, causing double-prefixing in kubeconfig templates.",
        "repro": "endpoint = nebius_mk8s_v1_cluster.main.status.control_plane.endpoints.public_endpoint\n# Returns: https://pu.mk8scluster-...:443 (already has https://)\n# Naive template: https://${endpoint} -> https://https://...",
        "workaround": "Patched `outputs.tf` with `startswith(..., \"https://\")` so kubeconfig generation never double-prefixes the scheme.",
        "fix": "// Proposed PR -> terraform-provider-nebius: mk8s/cluster_schema.go\n// Update public_endpoint description: 'Full HTTPS URL including\n// https:// scheme and port (e.g. https://pu.mk8scluster-...:443)'\n// Test: kubeconfig template parses cleanly with zero double-prefix",
        "note": "Finding F5 technical handoff: During live MK8s apply on `customer-zero-mk8s`, `public_endpoint` returned a full HTTPS URL (`https://pu.mk8scluster-...:443`) even though the provider schema describes it as a DNS name or IP. We patched `outputs.tf` with `startswith(..., \"https://\")` so kubeconfig templates never double-prefix. Updating the schema description in `mk8s/cluster_schema.go` is a fast, high-leverage DX win. Full diff spec is in the shared Google Sheet.",
    },
    {
        "id": "F6", "col": C["red"], "quad": "QUICK WIN", "sev": "HIGH", "eff": "LOW",
        "resource": "mk8s_v1_node_group (Cilium/CoreDNS)",
        "title": "Single-Node GPU Taint Deadlocks Cilium Operator & CoreDNS",
        "symptom": "Applying `nvidia.com/gpu=present:NoSchedule` on a 1-node GPU-only PoC cluster leaves `cilium-operator` and `coredns` Pending.",
        "repro": "# 1x GPU node + nvidia.com/gpu=present:NoSchedule taint\n# cilium-operator & coredns stay Pending (0 CPU system nodes)\n# Removing taint schedules pods cleanly on the single GPU node",
        "workaround": "Defaulted `taints = []` for single-node demos; keep the GPU taint whenever pairing with a dedicated CPU system pool in production.",
        "fix": "// PR -> nebius-solutions-library: mk8s/variables.tf\nvariable \"enable_system_cpu_pool\" { default = true }\n// + plan-time warning if GPU taint set with 0 CPU system pools\n// Test: single-node PoC boots Ready; prod keeps GPU pool tainted",
        "note": "Finding F6 technical handoff: Most enterprise evaluations start with a single GPU node before scaling to 8x H200 clusters. On `customer-zero-mk8s` v1.36.6, applying `nvidia.com/gpu=present:NoSchedule` with zero CPU nodes left `cilium-operator` and `coredns` Pending. Defaulting `taints = []` for single-node PoCs (and keeping the GPU taint when paired with a CPU system pool) resolves it cleanly. Adding a preflight warning or `enable_system_cpu_pool` toggle prevents first-time deadlocks. Full HCL patch is in the shared Google Sheet.",
    },
    {
        "id": "F7", "col": C["neon"], "quad": "QUICK WIN", "sev": "HIGH", "eff": "LOW",
        "resource": "nebius_mk8s_v1_node_group.gpu_settings",
        "title": "Unset drivers_preset DX Default Surprise (Implicit Opt-In)",
        "symptom": "Nebius intentionally allows omitting `drivers_preset` for custom GPU Operator installs, but first-time OpenTofu users boot 0 allocatable GPUs with zero plan warning.",
        "repro": "template {\n  resources { platform = \"gpu-h200-sxm\"; preset = \"1gpu-16vcpu-200gb\" }\n  # gpu_settings omitted -> boots cleanly with 0 allocatable GPUs\n}",
        "workaround": "Pinned `os = \"ubuntu24.04\"` + `drivers_preset = \"cuda13.0\"`; node booted Ready in 1m54s with `nvidia.com/gpu: 1`.",
        "fix": "// Proposed PR -> terraform-provider-nebius: mk8s/node_group_validate.go\nif strings.HasPrefix(platform, \"gpu-\") && driversPreset == \"\" {\n  resp.Diagnostics.AddWarning(\"No drivers_preset\", \"Set cuda13.0 or none\")\n} // Preserves custom GPU Operator opt-out without silent surprise",
        "note": "Finding F7 technical handoff: Nebius docs intentionally allow omitting `drivers_preset` when Customers install the NVIDIA GPU Operator themselves. However, during Run #1 on live us-central1, omitting it in OpenTofu gave zero plan-time warning and booted an H200 node with `Insufficient nvidia.com/gpu` (0 allocatable GPUs). Pinning `os = \"ubuntu24.04\"` + `drivers_preset = \"cuda13.0\"` brought Driver 580.196.07 and `nvidia.com/gpu: 1` online in 1m54s. Emitting a plan-time warning (or requiring explicit `drivers_preset = \"none\"`) keeps custom GPU Operator support intact while eliminating the first-time surprise. Full Go diff is in the shared Google Sheet.",
    },
    {
        "id": "F8", "col": C["neon"], "quad": "QUICK WIN", "sev": "HIGH", "eff": "LOW",
        "resource": "mk8s_v1_node_group (os + cuda)",
        "title": "drivers_preset Needs Explicit template.os & CUDA 13.0",
        "symptom": "Setting `drivers_preset = \"cuda12.8\"` without `template.os` failed with `INVALID_ARGUMENT`, and K8s 1.36 requires `ubuntu24.04` + `cuda13.0`.",
        "repro": "template {\n  gpu_settings { drivers_preset = \"cuda12.8\" } # template.os omitted\n}\n# Apply Error: INVALID_ARGUMENT (K8s 1.36 requires ubuntu24.04 + cuda13.0)",
        "workaround": "Exposed `gpu_node_os = \"ubuntu24.04\"` + `gpu_drivers_preset = \"cuda13.0\"` (Driver 580.196.07, CUDA 13.0, 1,505 tok/s proven).",
        "fix": "// Proposed PR -> terraform-provider-nebius: mk8s/node_group_validate.go\nvar validOsCuda = map[string][]string{\n  \"ubuntu24.04\": {\"cuda13.0\"}, \"ubuntu22.04\": {\"cuda12.8\"},\n} // ValidateConfig -> auto-select OS or fail fast at `tofu plan`",
        "note": "Finding F8 technical handoff: In Run #2, setting `drivers_preset = \"cuda12.8\"` without `template.os` passed `tofu plan` and failed mid-apply with `INVALID_ARGUMENT` (K8s 1.36 requires `ubuntu24.04` + `cuda13.0`) — proving our failure-safe auto-destroy guardrail works under real failure. Exposing `gpu_node_os = \"ubuntu24.04\"` + `gpu_drivers_preset = \"cuda13.0\"` booted Ready in 1m54s. Adding a `ValidateConfig` matrix check in `mk8s/node_group_validate.go` catches invalid OS+CUDA pairs at plan time before provisioning a single cloud resource. Full Go validator spec is in the shared Google Sheet.",
    },
]

for idx_f, f in enumerate(FINDING_SPECS):
    s_num = 12 + idx_f
    sf = deck.add_slide(bg=C["bgDark"], anchor=f"finding-{f['id'].lower()}")
    chrome(sf, f"Finding {f['id']} // Engineering Handoff", f"{f['id']}: {f['title']}", s_num)

    # Top Metadata Pill Bar
    pills = [
        (f"ID: {f['id']}", f["col"], 0.92),
        (f["quad"], f["col"], 1.32),
        (f"SEV: {f['sev']}", C["amber"] if f["sev"] != "CRITICAL" else C["red"], 1.32),
        (f"EFFORT: {f['eff']}", C["slate200"], 1.44),
        (f"TARGET: {f['resource']}", C["cyan"], 3.74),
    ]
    px = 0.45
    for label, pcol, pw in pills:
        sf.rect(px, 1.06, pw, 0.30, fill=C["cardAlt"], line=pcol, line_w=0.9)
        sf.text(label, px + 0.08, 1.08, pw - 0.16, 0.26, size=8.0, font=MONO, bold=True, color=pcol, align="center", anchor="middle")
        px += pw + 0.09

    # Left Column: Symptom + Exact Repro Code Well
    lx, lw = 0.45, 4.45
    sf.rect(lx, 1.48, lw, 1.38, fill=C["card"], line=C["borderHi"], line_w=1)
    sf.rect(lx, 1.48, 0.08, 1.38, fill=C["red"])
    sf.text("LIVE SYMPTOM & ROOT CAUSE", lx + 0.18, 1.56, lw - 0.28, 0.24, size=8.4, font=MONO, bold=True, color=C["red"])
    sf.text(f["symptom"], lx + 0.18, 1.84, lw - 0.28, 0.94, size=9.4, font=BODY, color=C["slate200"])

    sf.rect(lx, 2.98, lw, 1.54, fill=C["cardAlt"], line=C["borderHi"], line_w=1)
    sf.text("MINIMAL REPRO / OBSERVED ERROR", lx + 0.16, 3.05, lw - 0.28, 0.22, size=8.2, font=MONO, bold=True, color=C["amber"])
    sf.text(f["repro"], lx + 0.16, 3.30, lw - 0.28, 1.16, size=8.2, font=MONO, color=C["slate200"])

    # Right Column: Proven Workaround + Recommended Nebius Dev Fix
    rx, rw = 5.08, 4.47
    sf.rect(rx, 1.48, rw, 1.38, fill=C["card"], line=C["borderHi"], line_w=1)
    sf.rect(rx, 1.48, 0.08, 1.38, fill=C["cyan"])
    sf.text("PROVEN WORKAROUND (CUSTOMER ZERO)", rx + 0.18, 1.56, rw - 0.28, 0.24, size=8.4, font=MONO, bold=True, color=C["cyan"])
    sf.text(f["workaround"], rx + 0.18, 1.84, rw - 0.28, 0.94, size=9.4, font=BODY, color=C["slate200"])

    sf.rect(rx, 2.98, rw, 1.54, fill=C["cardLime"], line=C["neon"], line_w=1.1)
    sf.rect(rx, 2.98, 0.08, 1.54, fill=C["neon"])
    sf.text("PROPOSED NEBIUS DEV PATCH / PR SPEC", rx + 0.18, 3.05, rw - 0.28, 0.22, size=8.2, font=MONO, bold=True, color=C["neon"])
    sf.text(f["fix"], rx + 0.18, 3.30, rw - 0.28, 1.18, size=8.0, font=MONO, color=C["white"])

    # Bottom Dev Handoff Tracker Banner
    sf.rect(0.45, 4.64, 9.10, 0.48, fill=C["cardAlt"], line=f["col"], line_w=1.0)
    sf.text(
        "DEV HANDOFF TRACKER: Full repro, workaround & proposed patch spec are in the shared Google Sheet (view-only) for Nebius engineering review.",
        0.58, 4.72, 8.84, 0.32, size=8.6, font=MONO, bold=True, color=f["col"], align="center", anchor="middle",
    )
    sf.notes(
        f"{f['note']} "
        f"VERIFICATION CONTEXT: Reproduced live on Nebius AI Cloud us-central1 (Project NixNet, OpenTofu v1.13.11, provider registry.terraform.io/nebius/nebius v0.6.96). "
        f"Severity: {f['sev']} | Engineering Effort: {f['eff']} | Quadrant: {f['quad']} | Target: {f['resource']}. "
        f"Dev Handoff Sheet (for Nebius engineering to update and merge): https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit | "
        f"Live Interactive Portal: https://nebius.nixfred.com."
    )


# =============================================================================
# SLIDE 20: DAY-2 PRODUCTION ROADMAP (DARK VISUAL UPGRADE PIPELINE)
# =============================================================================
s12 = deck.add_slide(bg=C["bgDark"], anchor="diff")
chrome(s12, "Day-2 Architecture Critique", "PoC -> Fortune 500 Production: 5 deliberate upgrades", 20)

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
    "DAY-2 FORTUNE 500 PRODUCTION ROADMAP (PoC -> ENTERPRISE): "
    "Five concrete architectural upgrades to graduate this single-node Customer Zero PoC into multi-tenant Fortune 500 production: "
    "1) Cluster Topology: Separate a dedicated CPU system node pool (for Cilium, CoreDNS, ingress, and Prometheus) from tainted GPU pools "
    "(`nvidia.com/gpu:NoSchedule`) with 3-node HA etcd and Dynamic Resource Allocation (DRA), eliminating the single-node PDB drain stall seen in PoC. "
    "2) FinOps & State: Migrate OpenTofu state to an encrypted Nebius S3 backend with state locking, and replace local `systemd-run` timers (F3) "
    "with a cloud-hosted TTL controller. "
    "3) Benchmarking: Graduate from a 4.1s closed-loop burst to a 1-hour steady-state `vllm bench` with full TCO accounting and a 2-node 8x H200 "
    "Quantum-2 InfiniBand `all_reduce_perf` NCCL validation. "
    "4) Security: Private MK8s API endpoint, bastion/Tailscale access, OIDC gateway auth, and native DCGM GPU telemetry."
)


# =============================================================================
# SLIDE 21: ENTERPRISE Q&A & LIVE ARTIFACTS (ALL-DARK EXECUTIVE CLOSE)
# =============================================================================
s13 = deck.add_slide(bg=C["bgDark"], anchor="qa")
chrome(s13, "Enterprise Readiness", "Hard Customer questions answered + live artifacts", 21)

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
    "nebius.nixfred.com  |  graf.nixnet.dev  |  nixfred.com  |  nixfred.cloud  |  radio.nixfred.com",
    0.55, 4.66, 8.90, 0.32, size=8.8, font=MONO, bold=True, color=C["neon"], align="center", anchor="middle",
)

s13.notes(
    "NEXT STEPS & TECHNICAL APPENDIX: "
    "All resources from this Customer Zero deployment are repeatable via OpenTofu and verified torn down to $0 idle spend. "
    "InfiniBand Fabric Note: In `us-central1`, `us-central1-a` serves the H200 NVLink fabric (`us-central1-b` serves B200); always confirm active "
    "project fabric quota before provisioning multi-node 8x H200 clusters. "
    "Security & Compliance Summary: Zero credentials in git, `chmod 600` local key files, Infisical vault backup (12 keys SHA-256 verified), "
    "`make preflight` automated secret-leak checks, and a demo 2ms Tier 0 local-first policy router illustrating a reference segmentation pattern "
    "(production regulated workloads pair this pattern with audited DLP and signed BAAs). "
    "Live Portal: https://nebius.nixfred.com | Findings Sheet: https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit?usp=sharing | Contact: frednix@gmail.com."
)

# =============================================================================
# SLIDE 22: THANK YOU & LIVE SITES ECOSYSTEM (ALL-DARK FINALE)
# =============================================================================
s22 = deck.add_slide(bg=C["bgDark"], anchor="last")
chrome(s22, "Thank You & Connect", "Fred Nix (@nixfred everywhere) | Live Sites & Raw Proofs", 22)

# Top Hero Connect Banner
s22.rect(0.45, 1.12, 9.10, 0.84, fill=C["cardLime"], line=C["neon"], line_w=1.4)
s22.text("Thank You.", 0.65, 1.18, 2.50, 0.44, size=24, font=TITLE, bold=True, color=C["neon"])
s22.text(
    "Provisioned, benchmarked on live NVIDIA H200 SXM silicon, documented for engineering handoff, and torn down to $0 idle.",
    0.65, 1.62, 8.70, 0.26, size=9.2, font=BODY, color=C["slate200"],
)
s22.text(
    "frednix@gmail.com | in/nixfred | github.com/nixfred/nebius.customer-zero",
    3.25, 1.24, 6.10, 0.30, size=9.0, font=MONO, bold=True, color=C["white"], align="right", anchor="middle",
)

# 4 Ecosystem Site Cards (2x2 Grid)
sites = [
    ("01 // PERSONAL HUB", "nixfred.com", C["neon"],
     "Flagship home base: sovereign AI infrastructure, bare-metal GPU builds, engineering essays, and live projects."),
    ("02 // LIVE OBSERVABILITY", "graf.nixnet.dev", C["cyan"],
     "Real-time Prometheus, Loki, Tempo & Pyroscope telemetry with hardware-accelerated 3D WebGL2 fleet visuals."),
    ("03 // SOVEREIGN AI ADVISORY", "nixfred.cloud", C["violet"],
     "Enterprise AI architecture, hybrid on-prem to cloud GPU landing zones, and hands-on executive advisory."),
    ("04 // 24/7 LIVE AI RADIO", "radio.nixfred.com", C["amber"],
     "NIX/FM: live 24/7 AI-powered talk radio running on local bare-metal GPU silicon with multi-host broadcasts."),
]

for (x, y, w, h), (kicker, url, col, desc) in zip(grid(2, 2, 0.45, 2.12, 9.10, 2.28, gap_x=0.24, gap_y=0.18), sites):
    s22.rect(x, y, w, h, fill=C["card"], line=col, line_w=1.1)
    s22.rect(x, y, 0.08, h, fill=col)
    s22.text(kicker, x + 0.20, y + 0.10, w - 0.32, 0.20, size=8.0, font=MONO, bold=True, color=C["slate400"])
    s22.text(url, x + 0.20, y + 0.30, w - 0.32, 0.30, size=13.5, font=TITLE, bold=True, color=col)
    s22.text(desc, x + 0.20, y + 0.62, w - 0.32, h - 0.68, size=8.8, font=BODY, color=C["slate200"])

# Bottom Live Portal + Raw Proofs Strip
s22.rect(0.45, 4.54, 9.10, 0.56, fill=C["cardAlt"], line=C["cyan"], line_w=1.1)
s22.text(
    "PORTAL: nebius.nixfred.com  |  RAW PROOFS: /proofs/nvidia-smi-h200.txt · cluster-snapshot.txt · h200-full-telemetry.json",
    0.55, 4.66, 8.90, 0.32, size=8.0, font=MONO, bold=True, color=C["cyan"], align="center", anchor="middle",
)

s22.notes(
    "THANK YOU & LIVE ECOSYSTEM (FRED NIX / @nixfred EVERYWHERE): "
    "Everything demonstrated in this Customer Zero deck was built, provisioned via OpenTofu, benchmarked on live NVIDIA H200 SXM silicon "
    "in Nebius us-central1, documented for engineering handoff, and torn back down to $0 idle spend. Explore the live sites and verbatim "
    "proof artifacts directly: "
    "1) Interactive Customer Zero Portal: https://nebius.nixfred.com (10-chapter voice walkthrough, interactive CFO/CEO/CRO ROI workbench, "
    "3x WebGL2 mission control engines, demo PII policy router, $100 FinOps guardrail simulator, and raw silicon proofs under /proofs/). "
    "2) Personal Hub: https://nixfred.com (sovereign AI infrastructure, bare-metal GPU builds, engineering essays, and active projects). "
    "3) Live Observability Stack: https://graf.nixnet.dev/ (real-time Prometheus, Loki, Tempo, and Pyroscope telemetry). "
    "4) Sovereign AI Advisory: https://nixfred.cloud (enterprise AI architecture and hybrid on-prem to cloud GPU landing zones). "
    "5) NIX/FM 24/7 Live AI Radio: https://radio.nixfred.com (multi-host AI talk radio running on local bare-metal GPU silicon). "
    "6) Direct Connect & Source Repo: https://github.com/nixfred/nebius.customer-zero | https://www.linkedin.com/in/nixfred/ | frednix@gmail.com."
)

out_path = ROOT / "nebius-customer-zero-demo-playbook.pptx"
out = deck.save(str(out_path))
print(f"Wrote {out}")
