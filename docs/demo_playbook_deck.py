"""
Nebius Customer Zero - Dual-Audience Executive Deck & Presenter Playbook (v1.4)
Built with super-preso (10 x 5.625 in, brief register + 2 editorial hero beats).
- Visible slides: Executive-ready for Nebius recruiter (Jerrod Bogert), Hiring Manager,
  and enterprise Customers. Zero internal agent/host chatter.
- Speaker notes: Full presenter talk tracks, Nebius vocabulary cues, call pacing,
  and Hiring Manager Q&A defense for Fred Nix.

v1.0 Upgrade ("What I Would Do Differently"):
- Promoted SA Job Description -> Live Proof Matrix to Slide 2 (hooks Hiring Manager in 30s)
- Added dual WebGL2 live captures (Celestial Sphere + SYNAPSE Trace Flight) on Slide 4
- Added editorial hero-number beat (1,505 tok/s / $0.997/1M) on Slide 6
- Added dedicated Slide 12: "What I Would Do Differently for Production" (PoC -> Enterprise)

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

# ── Nebius-inspired palette (deep obsidian + slate + electric lime + cyan + amber) ──
C = dict(
    bgDark="0B1120",
    bgDarkCard="131C31",
    bgLight="F8FAFC",
    bgWhite="FFFFFF",
    primary="16A34A",      # Nebius-inspired emerald/lime accent (WCAG AA on light)
    neon="84CC16",         # Electric lime for dark slides
    cyan="0284C7",         # Technical blue accent
    cyanBright="38BDF8",   # Bright cyan for dark slides
    amber="D97706",        # Warning / budget guard amber
    amberBg="FEF3C7",
    amberBorder="FCD34D",
    greenBg="ECFDF5",
    greenBorder="86EFAC",
    blueBg="EFF6FF",
    blueBorder="BFDBFE",
    red="DC2626",
    redBg="FEF2F2",
    redBorder="FECACA",
    ink="0F172A",
    slate700="334155",
    slate600="475569",
    slate400="94A3B8",
    slate200="E2E8F0",
    white="FFFFFF",
)

TITLE = "Liberation Sans"
BODY = "Carlito"
MONO = "DejaVu Sans Mono"
SHADOW = {"blur_pt": 6, "dist_pt": 2, "dir_deg": 135, "alpha": 0.10}

deck = Deck(
    "Nebius Customer Zero - 3-Tier Hybrid AI Cloud on H200 SXM",
    palette="midnight_exec",
    icon_family="fa-solid",
)


def chrome(s, kicker, title, slide_num, dark=False):
    """Standard brief-register top bar, kicker, title, and footer."""
    bar_c = C["neon"] if dark else C["primary"]
    kicker_c = C["cyanBright"] if dark else C["cyan"]
    title_c = C["white"] if dark else C["ink"]
    foot_c = C["slate400"] if dark else C["slate600"]

    s.rect(0, 0, 10, 0.08, fill=bar_c)
    s.rect(0.45, 0.28, 0.10, 0.64, fill=bar_c)
    s.text(
        kicker.upper(),
        0.66, 0.25, 8.8, 0.22,
        size=9.5, font=BODY, bold=True, char_spacing=2.5, color=kicker_c, anchor="top",
    )
    s.text(
        title,
        0.66, 0.50, 8.9, 0.44,
        size=19.5, font=TITLE, bold=True, color=title_c, anchor="top",
    )
    s.text(
        "NEBIUS CUSTOMER ZERO  |  FRED NIX (@nixfred)  |  nebius.nixfred.com",
        0.45, 5.28, 7.6, 0.25,
        size=8, font=BODY, bold=True, char_spacing=1.3, color=foot_c,
    )
    s.text(
        f"{slide_num} / {deck.ref('last')}",
        8.4, 5.28, 1.15, 0.25,
        size=8.5, font=BODY, color=foot_c, align="right",
    )


# =============================================================================
# SLIDE 1: COVER (DARK HERO)
# =============================================================================
s1 = deck.add_slide(bg=C["bgDark"], anchor="cover")
s1.rect(0, 0, 10, 0.10, fill=C["neon"])
s1.rect(0, 0.10, 0.16, 5.525, fill=C["cyanBright"])

s1.rect(0.65, 0.78, 5.45, 0.34, fill=C["bgDarkCard"], line=C["neon"], line_w=1)
s1.text(
    "US SOLUTIONS ARCHITECT SHOWPIECE  |  us-central1  |  H200 SXM",
    0.75, 0.80, 5.25, 0.30,
    size=8.8, font=BODY, bold=True, char_spacing=1.3, color=C["neon"], anchor="middle",
)

s1.text(
    "Nebius Customer Zero",
    0.65, 1.34, 8.7, 0.72,
    size=38, font=TITLE, bold=True, color=C["white"], anchor="middle",
)
s1.text(
    "3-Tier Hybrid AI Cloud on Managed Service for Kubernetes (MK8s) + H200 SXM",
    0.65, 2.10, 8.7, 0.48,
    size=17.5, font=BODY, color=C["cyanBright"], anchor="middle",
)
s1.text(
    "End-to-end enterprise onboarding proof: modular OpenTofu landing zone, live NVIDIA H200 SXM vLLM benchmarks, PII egress firewall, 4-layer FinOps guardrails, 8 Product findings, and Day-2 production roadmap.",
    0.65, 2.64, 8.5, 0.58,
    size=12.0, font=BODY, color=C["slate400"],
)

cover_tiles = [
    ("gauge-high", "PEAK H200 BURST (c=32)", "1,505.2 tok/s @ $0.997 / 1M"),
    ("microchip", "VERIFIED LIVE SILICON", "141 GB HBM3e | 1m54s Boot"),
    ("circle-check", "FEEDBACK + ROADMAP", "8 Findings (F1-F8) + Day-2 Plan"),
]
for (x, w), (ic, lbl, val) in zip(cols(3, 0.65, 8.7, gap=0.25), cover_tiles):
    y, h = 3.58, 1.15
    s1.rect(x, y, w, h, fill=C["bgDarkCard"], line="1E293B", line_w=1)
    s1.icon(ic, x + 0.18, y + 0.22, 0.28, color=C["neon"])
    s1.text(lbl, x + 0.56, y + 0.18, w - 0.70, 0.24, size=8.8, font=BODY, bold=True, char_spacing=1.2, color=C["slate400"])
    s1.text(val, x + 0.56, y + 0.48, w - 0.70, 0.48, size=11.2, font=TITLE, bold=True, color=C["white"])

s1.text(
    "Fred Nix (@nixfred)  |  Live Portal: nebius.nixfred.com  |  Live Telemetry: grafana.nixfred.com  |  Dec 2026",
    0.65, 5.16, 8.7, 0.28,
    size=9.2, font=BODY, color=C["slate400"],
)

s1.notes(
    "PRESENTER COACHING (FOR FRED - CALL OPENER, 30 SECONDS): "
    "This v1.0 deck is built for both audiences: executive-clean slides you can hand straight to Jerrod Bogert and the Nebius Hiring Manager, "
    "paired with presenter talk tracks and Q&A defense in these Speaker Notes. "
    "OPENER: 'I wanted to show up to our conversation as Customer Zero. Instead of just reading Nebius docs, I put my own $100 prepaid balance "
    "on Nebius AI Cloud in us-central1, built a modular OpenTofu landing zone for Managed Service for Kubernetes on NVIDIA H200 SXM, pushed 100 "
    "live inference requests through vLLM to 1,505 tokens/sec, enforced a live PII egress firewall, wired Prometheus/Grafana observability, tore "
    "it back down to $0, logged 8 concrete product findings, and mapped out exactly what I would change for a Fortune 500 Day-2 production rollout.' "
    "VOCABULARY CUE: Always lead with 'AI-native, full-stack AI cloud' and 'Managed Service for Kubernetes (MK8s)'."
)


# =============================================================================
# SLIDE 2: SA JOB DESCRIPTION -> LIVE PROOF MATRIX (NEW HERO AGENDA!)
# =============================================================================
s2 = deck.add_slide(bg=C["bgLight"], anchor="jd")
chrome(s2, "Role Alignment", "Nebius US Solutions Architect JD mapped to live proof", 2)

jd_rows = [
    ("01", "Customer Discovery & AI Economics", C["primary"],
     "3-Tier Hybrid AI model: Tier 0 local PII ($0 egress), Tier 1 Token Factory burst, Tier 2 H200 SXM ($0.997/1M burst).",
     f"Slides {deck.ref('story')} & {deck.ref('bench')}"),
    ("02", "Hands-On AI Infrastructure (MK8s + GPU)", C["cyan"],
     "Modular OpenTofu v1.13.11 + Ubuntu 24.04 / CUDA 13.0 booted 1x H200 in 1m54s; 100 live vLLM reqs + S3 SHA-256.",
     f"Slides {deck.ref('arch')} & {deck.ref('proof')}"),
    ("03", "Enterprise Security, FinOps & Governance", C["amber"],
     "Live SSN/HIPAA/API-key PII firewall, 4-layer $100 budget cap, failure-safe auto-destroy TTL, 12 Infisical vault keys.",
     f"Slides {deck.ref('spot')} & {deck.ref('finops')}"),
    ("04", "Closing the Loop to Nebius Product", "7C3AED",
     "8 reproducible Day-1 & live-silicon findings (F1-F8) with engineered workarounds + constructive PM proposals.",
     f"Slide {deck.ref('feedback')}"),
    ("05", "Day-2 Production Architecture Rigor", C["ink"],
     "Honest architectural critique of what changes from $100 PoC to multi-node enterprise production on Nebius.",
     f"Slide {deck.ref('diff')}"),
]

for (y, h), (num, pillar, col, proof, ref_txt) in zip(rows(5, 1.14, 3.92, gap=0.10), jd_rows):
    x, w = 0.45, 9.1
    s2.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s2.rect(x, y, 0.56, h, fill=col)
    s2.text(num, x, y + 0.14, 0.56, 0.42, size=14, font=TITLE, bold=True, color=C["white"], align="center", anchor="middle")
    s2.text(pillar, x + 0.68, y + 0.08, 2.55, 0.54, size=10.5, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s2.text(proof, x + 3.30, y + 0.08, 4.45, 0.54, size=9.4, font=BODY, color=C["slate700"], anchor="middle")
    s2.rect(x + 7.82, y + 0.18, 1.14, 0.34, fill=C["bgDark"])
    s2.text(ref_txt, x + 7.84, y + 0.20, 1.10, 0.30, size=8.0, font=MONO, bold=True, color=C["neon"], align="center", anchor="middle")

s2.notes(
    "HOW TO USE THIS AGENDA SLIDE IN THE FIRST 2 MINUTES (GROK-VALIDATED PACING): "
    "Use this slide as your exact agenda with Jerrod and the Hiring Manager. Every single bullet maps directly to the Remote US Solutions "
    "Architect ($250k-$320k OTE) Job Description — zero fluff, zero generic resume claims. "
    "TALK TRACK: 'I structured this entire Customer Zero build around the five things a Nebius US Solutions Architect actually does in the field: "
    "1) framing hybrid AI economics for regulated Customers, 2) standing up real MK8s + H200 + vLLM + S3 infrastructure with IaC, 3) locking down "
    "PII and GPU spend before dollar one, 4) feeding crisp reproducible friction back to Product, and 5) knowing exactly what we would architect "
    "differently when taking a PoC to Fortune 500 production.' "
    "PAUSE AND ASK: 'Which of these five areas do you want to spend the most time on today?'"
)


# =============================================================================
# SLIDE 3: 3-TIER HYBRID AI ECONOMICS
# =============================================================================
s3 = deck.add_slide(bg=C["bgLight"], anchor="story")
chrome(s3, "Customer Zero Thesis", "3-Tier Hybrid AI Economics for a data-sensitive Customer", 3)

tiers = [
    ("T0", "LOCAL SOVEREIGN AI", C["slate700"], "F1F5F9", C["slate200"], [
        "PII & regulated prompts hard-locked on-prem ($0 cloud egress).",
        "Router regex intercepts SSN, HIPAA & keys even if H200 requested.",
        "Measured live: 55.0 tok/s (gemma4:26b); SSN override proven.",
    ]),
    ("T1", "NEBIUS TOKEN FACTORY", C["cyan"], C["blueBg"], C["blueBorder"], [
        "Serverless burst tier for spiky, non-sensitive traffic (OpenAI API).",
        "Pay-per-token, $0 idle cost, zero VM cold-start latency.",
        "Wired in router (api.tokenfactory.nebius.com); parked due to F4.",
    ]),
    ("T2", "DEDICATED MK8s H200 SXM", C["primary"], C["greenBg"], C["greenBorder"], [
        "Modular OpenTofu landing zone when sustained volume or KV wins.",
        "Measured live: 79 -> 1,505.2 tok/s ($0.997/1M GPU-only burst).",
        "Scales 1x -> 8x H200 + 400G Quantum-2 IB in 3 lines; $100 guard.",
    ]),
]

for (x, w), (badge, heading, col, bg, bdr, pts) in zip(cols(3, 0.45, 9.1, gap=0.22), tiers):
    y, h = 1.22, 3.78
    s3.rect(x, y, w, h, fill=C["bgWhite"], line=bdr, line_w=1.2, shadow=SHADOW)
    s3.rect(x, y, w, 0.72, fill=bg)
    s3.text(badge, x + 0.14, y + 0.12, 0.56, 0.48, size=20, font=TITLE, bold=True, color=col, anchor="middle")
    s3.text(heading, x + 0.74, y + 0.14, w - 0.86, 0.46, size=10.5, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s3.bullets(pts, x + 0.18, y + 0.90, w - 0.36, h - 1.04, size=10.2, font=BODY, color=C["slate700"], bullet_color=col, space_after=9)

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
# SLIDE 4: LIVE INTERACTIVE MISSION CONTROL (DUAL WEBGL2 PROOF!)
# =============================================================================
s4 = deck.add_slide(bg=C["bgDark"], anchor="portal")
chrome(s4, "Interactive Mission Control", "nebius.nixfred.com: 3x WebGL2 engines + live PII sandbox", 4, dark=True)

# Top-left: 3D Celestial Sphere
s4.rect(0.45, 1.12, 4.45, 2.72, fill=C["bgDarkCard"], line=C["neon"], line_w=1.2)
s4.image(str(PROOFS / "nebius-3d-constellation.png"), 0.53, 1.20, w=4.29, h=2.30)
s4.text("3D Celestial Sphere: H200 Core (587W) + Nebius Gate", 0.55, 3.54, 4.25, 0.24, size=8.0, font=MONO, color=C["neon"], anchor="middle")

# Top-right: 3D SYNAPSE Trace Flight
s4.rect(5.10, 1.12, 4.45, 2.72, fill=C["bgDarkCard"], line=C["cyanBright"], line_w=1.2)
s4.image(str(PROOFS / "nebius-synapse-trace.png"), 5.18, 1.20, w=4.29, h=2.30)
s4.text("3D SYNAPSE Trace: App -> Router -> PII -> H200 -> S3", 5.20, 3.54, 4.25, 0.24, size=8.0, font=MONO, color=C["cyanBright"], anchor="middle")

# Bottom strip: 3 interactive pillars
pillars = [
    ("shield-halved", "LIVE PII FIREWALL SANDBOX", C["amber"], "Test SSN, HIPAA & API keys live -> Tier 0 lock ($0 egress)."),
    ("chart-line", "FINOPS + H200 STUDIO", C["neon"], "Burn-rate oscilloscope, tok/s & $/1M studio + OpenTofu DAG."),
    ("dna", "VOICE TOUR + GRAFANA", C["cyanBright"], "9-chapter Fred voice walkthrough, 3D DNA Helix & grafana.nixfred.com."),
]
for (x, w), (ic, head, col, desc) in zip(cols(3, 0.45, 9.1, gap=0.20), pillars):
    y, h = 3.98, 1.10
    s4.rect(x, y, w, h, fill=C["bgDarkCard"], line="334155", line_w=1)
    s4.rect(x, y, 0.07, h, fill=col)
    s4.icon(ic, x + 0.18, y + 0.14, 0.20, color=col)
    s4.text(head, x + 0.44, y + 0.12, w - 0.52, 0.24, size=8.8, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s4.text(desc, x + 0.18, y + 0.42, w - 0.30, 0.62, size=8.6, font=BODY, color=C["slate200"])

s4.notes(
    "LIVE SCREEN-SHARE MOMENT (GROK-VALIDATED FRAMING): "
    "Before anyone comments on the WebGL visuals, say this line verbatim: "
    "'This is the live map of the exact same stack in the next slides. I will show one service, the metric it is bound to, and flip the control "
    "that changes that metric.' "
    "DEMO SEQUENCE (2 MINUTES): "
    "1) On `https://nebius.nixfred.com/#trace-flight`, let Jerrod pick the HIPAA or API-key preset in the PII Firewall Sandbox and watch the "
    "router block cloud egress while firing a live 3D packet to Tier 0 Local. "
    "2) Click `Scale: 1x -> 8x H200 + IB` to watch the H200 core surge from 587W to 4,696W in the 3D Celestial Sphere. "
    "3) Leave the 3D Celestial Sphere on `Director Tour` behind you during Q&A, and let Jerrod forward `nebius.nixfred.com` to the Hiring Manager "
    "as a live interactive proof of your engineering depth."
)


# =============================================================================
# SLIDE 5: ARCHITECTURE DIAGRAM (4 OPENTOFU MODULES)
# =============================================================================
s5 = deck.add_slide(bg=C["bgDark"], anchor="arch")
chrome(s5, "Infrastructure Blueprint", "Modular OpenTofu landing zone + live observability", 5, dark=True)

s5.rect(0.45, 1.12, 9.1, 3.32, fill=C["bgDarkCard"], line="334155", line_w=1.2)
s5.text(
    "NEBIUS PROJECT: NixNet (us-central1)  |  registry.terraform.io/nebius/nebius v0.6.96  |  5 Resources Proven Live",
    0.62, 1.20, 8.7, 0.26,
    size=9.0, font=MONO, bold=True, color=C["neon"],
)

s5.rect(0.65, 1.58, 2.02, 2.68, fill="0F172A", line=C["cyanBright"], line_w=1.2)
s5.icon("network-wired", 0.78, 1.70, 0.22, color=C["cyanBright"])
s5.text("modules/vpc", 1.08, 1.68, 1.48, 0.26, size=10.5, font=MONO, bold=True, color=C["white"])
s5.bullets([
    "nebius_vpc_v1_network",
    "nebius_vpc_v1_subnet",
    "Private IPv4 pool / CIDR",
    "Feeds MK8s + GPU nodes",
], 0.76, 2.04, 1.80, 2.10, size=9.2, font=BODY, color=C["slate200"], bullet_color=C["cyanBright"], space_after=6)

s5.icon("arrow-right", 2.74, 2.82, 0.20, color=C["neon"])

s5.rect(3.02, 1.58, 2.12, 2.68, fill="0F172A", line=C["neon"], line_w=1.2)
s5.icon("dharmachakra", 3.16, 1.70, 0.22, color=C["neon"])
s5.text("modules/mk8s", 3.46, 1.68, 1.58, 0.26, size=10.5, font=MONO, bold=True, color=C["white"])
s5.bullets([
    "customer-zero-mk8s",
    "K8s v1.36.6 + Cilium CNI",
    "Public API + allowlist",
    "Auto-generated kubeconfig",
], 3.14, 2.04, 1.90, 2.10, size=9.2, font=BODY, color=C["slate200"], bullet_color=C["neon"], space_after=6)

s5.icon("arrow-right", 5.21, 2.82, 0.20, color=C["neon"])

s5.rect(5.49, 1.58, 2.15, 2.68, fill="0F172A", line="A855F7", line_w=1.2)
s5.icon("microchip", 5.63, 1.70, 0.22, color="C084FC")
s5.text("gpu-node-group", 5.93, 1.68, 1.60, 0.26, size=10.2, font=MONO, bold=True, color=C["white"])
s5.bullets([
    "1x or 8x H200 SXM",
    "ubuntu24.04 + cuda13.0",
    "Ready in 1m54s (live)",
    "Optional IB + Spot Cap",
], 5.61, 2.04, 1.92, 2.10, size=9.2, font=BODY, color=C["slate200"], bullet_color="C084FC", space_after=6)

s5.icon("arrow-right", 7.70, 2.82, 0.01, color=C["neon"])

s5.rect(7.78, 1.58, 1.60, 2.68, fill="0F172A", line=C["amber"], line_w=1.2)
s5.icon("database", 7.90, 1.70, 0.22, color=C["amber"])
s5.text("object-storage", 8.18, 1.68, 1.14, 0.26, size=9.0, font=MONO, bold=True, color=C["white"])
s5.bullets([
    "nixnet-customer-zero-2026",
    "S3-compatible",
    "500 GiB hard cap",
    "SHA-256 verified",
], 7.88, 2.04, 1.40, 2.10, size=9.0, font=BODY, color=C["slate200"], bullet_color=C["amber"], space_after=6)

s5.rect(0.45, 4.56, 9.1, 0.56, fill="0F172A", line=C["cyanBright"], line_w=1)
s5.icon("chart-line", 0.62, 4.72, 0.22, color=C["cyanBright"])
s5.text(
    "Portal: nebius.nixfred.com   |   Observability: grafana.nixfred.com (Prometheus/Loki/Tempo)   |   Secrets: Infisical Vault (0 in Git)",
    0.94, 4.66, 8.45, 0.36, size=9.4, font=BODY, bold=True, color=C["white"], anchor="middle",
)

s5.notes(
    "ARCHITECTURE WALKTHROUGH (60 SECONDS): Walk left-to-right across the 4 OpenTofu modules. "
    "Drop two concrete Nebius provider details that prove hands-on depth: "
    "1) `nebius_mk8s_v1_node_group.parent_id` takes the MK8s Cluster ID, whereas VPC, MK8s cluster, GPU Cluster, PricingPolicy, and Bucket "
    "all take the Nebius Project ID (`NixNet` in `us-central1`). "
    "2) Setting `template.os = \"ubuntu24.04\"` + `gpu_settings.drivers_preset = \"cuda13.0\"` brought our 1x H200 SXM node to `Ready` with "
    "`nvidia.com/gpu: 1` and NVIDIA Driver 580.196.07 in 1 minute 54 seconds. "
    "3) Point out that `nebius.nixfred.com` also has an animated OpenTofu Apply -> Destroy DAG right above the module cards, and Grafana Alloy "
    "scrapes the 3-tier router every 15s into Prometheus/Grafana (`grafana.nixfred.com`) with zero secrets committed to git."
)


# =============================================================================
# SLIDE 6: LIVE H200 SXM BENCHMARK & ECONOMICS (EDITORIAL HERO NUMBER BEAT!)
# =============================================================================
s6 = deck.add_slide(bg=C["bgDark"], anchor="bench")
chrome(s6, "Live H200 SXM Telemetry", "19x concurrency scaling on 1x H200 SXM (Qwen2.5-32B-AWQ)", 6, dark=True)

# Left: Concurrency scaling bar chart
s6.rect(0.45, 1.15, 5.55, 3.88, fill=C["bgDarkCard"], line="334155", line_w=1.2)
s6.text(
    "CONCURRENCY SCALING: vLLM + CUDA 13.0 (Driver 580.196.07)",
    0.65, 1.26, 5.15, 0.28, size=9.2, font=BODY, bold=True, color=C["cyanBright"],
)

sweep_rows = [
    ("c = 1",  79.0,  "2.20s p50 | 489W", 0.08, C["cyanBright"]),
    ("c = 4",  226.0, "3.34s p50 | 510W", 0.19, C["cyanBright"]),
    ("c = 8",  530.9, "2.78s p50 | 527W", 0.39, C["neon"]),
    ("c = 16", 984.0, "3.04s p50 | 546W", 0.68, C["neon"]),
    ("c = 32", 1505.2,"3.99s p50 | 587W", 1.00, C["neon"]),
]
for idx, (lbl, tps, meta, frac, col) in enumerate(sweep_rows):
    ry = 1.66 + idx * 0.62
    s6.text(lbl, 0.65, ry + 0.04, 0.62, 0.34, size=10.5, font=MONO, bold=True, color=C["white"], anchor="middle")
    bar_x, bar_max_w = 1.32, 2.75
    s6.rect(bar_x, ry + 0.07, bar_max_w, 0.28, fill="0F172A", line="1E293B", line_w=0.8)
    s6.rect(bar_x, ry + 0.07, max(0.18, bar_max_w * frac), 0.28, fill=col)
    s6.text(f"{tps:,.1f} tok/s", 4.15, ry + 0.02, 1.72, 0.22, size=10.2, font=MONO, bold=True, color=C["white"])
    s6.text(meta, 4.15, ry + 0.24, 1.72, 0.20, size=8.0, font=BODY, color=C["slate400"])

s6.text(
    "100 live reqs | 17,844 out toks | 6.6k-tok context: 2.75s | 35C idle",
    0.65, 4.72, 5.15, 0.24, size=8.2, font=MONO, color=C["slate400"],
)

# Right: EDITORIAL HERO NUMBER BEAT (1,505 tok/s + $0.997/1M) + 2 compact proof boxes
s6.rect(6.18, 1.15, 3.37, 1.88, fill="0F1F18", line=C["neon"], line_w=1.5)
s6.text("PEAK BURST THROUGHPUT (c=32)", 6.36, 1.24, 3.00, 0.22, size=8.2, font=MONO, bold=True, color=C["neon"])
s6.text("1,505", 6.34, 1.46, 2.05, 0.80, size=44, font=TITLE, bold=True, color=C["white"], anchor="middle")
s6.text("tok/s", 8.42, 1.78, 0.96, 0.36, size=16, font=BODY, bold=True, color=C["neon"], anchor="middle")
s6.text(
    "$0.997 / 1M output tokens (GPU $5.40/hr only, 4.1s burst; c=1 is ~$19/1M)",
    6.36, 2.34, 3.04, 0.58, size=8.8, font=BODY, color=C["slate200"],
)

s6.rect(6.18, 3.15, 3.37, 0.88, fill=C["bgDarkCard"], line="334155", line_w=1)
s6.rect(6.18, 3.15, 0.08, 0.88, fill=C["cyanBright"])
s6.text("195.2 ms TTFT  |  14.7 ms TPOT", 6.36, 3.22, 3.05, 0.26, size=10.2, font=TITLE, bold=True, color=C["white"])
s6.text("100-req lifetime means; 129.8 / 143.8 GiB VRAM (AWQ + KV pool).", 6.36, 3.50, 3.05, 0.46, size=8.6, font=BODY, color=C["slate200"])

s6.rect(6.18, 4.15, 3.37, 0.88, fill=C["bgDarkCard"], line="334155", line_w=1)
s6.rect(6.18, 4.15, 0.08, 0.88, fill=C["amber"])
s6.text("TIER 0 vs TIER 2 HEAD-TO-HEAD", 6.36, 4.22, 3.05, 0.26, size=10.0, font=TITLE, bold=True, color=C["white"])
s6.text("Local gemma4:26b 55 tok/s ($0 egress) vs H200 Qwen-32B 76 -> 1,505 tok/s.", 6.36, 4.50, 3.05, 0.46, size=8.6, font=BODY, color=C["slate200"])

s6.notes(
    "THE MONEY SLIDE (SELF-DEFENDING NUMBERS): "
    "Every number is measured live on Nebius AI Cloud us-central1 on Dec 12, 2026 (`docs/proofs/h200-full-telemetry.json`). "
    "TALK TRACK: 'Why does 141 GB HBM3e (143,771 MiB nvidia-smi, 4.8 TB/s) matter in real enterprise serving? Look at the batch curve on 1x H200 SXM "
    "running Qwen2.5-32B-AWQ on vLLM: single-user speed is 79 tok/s (~$19/1M), and at 32 concurrent users aggregate throughput jumps 19x to "
    "1,505.2 tok/s (48.8 tok/s per user) while p50 latency stays under 4s and power moves only 489W -> 587W of 700W TDP.' "
    "PROACTIVE DEFENSE (BEFORE A HIRING MANAGER ASKS): State upfront that $0.997/1M is GPU $/hr only (excluding MK8s control plane & storage) "
    "over a 4.1s closed-loop burst, not a 1-hour steady-state `vllm bench`; TTFT (195.2ms) and TPOT (14.71ms) are pod-lifetime means over 100 "
    "vLLM requests (62 routed through our 3-tier router into Prometheus); and Tier 0 ran `gemma4:26b` vs Tier 2 `Qwen2.5-32B-AWQ`."
)


# =============================================================================
# SLIDE 7: LIVE NEBIUS CONSOLE & SILICON PROOF (REAL SCREENSHOTS!)
# =============================================================================
s7 = deck.add_slide(bg=C["bgLight"], anchor="proof")
chrome(s7, "Verified Execution", "Live Nebius Console & H200 SXM silicon proof", 7)

s7.rect(0.45, 1.15, 4.45, 1.88, fill=C["bgDark"], line=C["slate200"], line_w=1, shadow=SHADOW)
s7.text("NEBIUS CONSOLE: MANAGED SERVICE FOR KUBERNETES", 0.58, 1.21, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["neon"])
s7.image(str(PROOFS / "nebius-mk8s-provisioning.png"), 0.55, 1.46, w=4.25, h=1.18)
s7.text("customer-zero-mk8s (K8s v1.36.6) -> 1x H200 SXM Ready in 1m54s", 0.58, 2.72, 4.20, 0.24, size=8.5, font=BODY, color=C["slate200"])

s7.rect(5.10, 1.15, 4.45, 1.88, fill=C["bgDark"], line=C["slate200"], line_w=1, shadow=SHADOW)
s7.text("NEBIUS CONSOLE: OBJECT STORAGE (500 GiB CAP)", 5.23, 1.21, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["amber"])
s7.image(str(PROOFS / "nebius-s3-bucket.png"), 5.20, 1.46, w=4.25, h=1.18)
s7.text("nixnet-customer-zero-2026: PUT 200 / GET 200 (5,631B SHA256) / DEL 204", 5.23, 2.72, 4.20, 0.24, size=8.4, font=BODY, color=C["slate200"])

s7.rect(0.45, 3.16, 4.45, 1.94, fill=C["bgDark"], line=C["slate200"], line_w=1, shadow=SHADOW)
s7.text("NEBIUS CONSOLE: OBSERVABILITY + GRAFANA", 0.58, 3.22, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["cyanBright"])
s7.image(str(PROOFS / "nebius-observability-overview.png"), 0.55, 3.47, w=4.25, h=1.28)
s7.text("Live Bucket + MK8s metrics paired with Prometheus/Grafana stack", 0.58, 4.81, 4.20, 0.22, size=8.5, font=BODY, color=C["slate200"])

s7.rect(5.10, 3.16, 4.45, 1.94, fill=C["bgDark"], line=C["neon"], line_w=1.2, shadow=SHADOW)
s7.text("LIVE POD PROOF: nvidia-smi + CLEAN TEARDOWN", 5.25, 3.24, 4.15, 0.24, size=8.5, font=MONO, bold=True, color=C["neon"])
s7.text(
    "GPU  : NVIDIA H200 SXM (00000000:8D:00.0)\n"
    "DRV  : 580.196.07  |  CUDA 13.0  |  Ubuntu 24.04.5\n"
    "VRAM : 129,811 / 143,771 MiB (AWQ + KV pool)\n"
    "LOAD : 91-95% Util | 489W-587W / 700W | 35C idle\n"
    "PROM : 62 Tier-2 H200 reqs + PII Tier-0 hard-lock\n"
    "STOP : tofu destroy -> 0 resources | 0 timers | $0",
    5.25, 3.54, 4.18, 1.46, size=8.2, font=MONO, color=C["slate200"],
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
# SLIDE 8: 1x H200 -> 8x H200 + INFINIBAND SCALE SWITCH
# =============================================================================
s8 = deck.add_slide(bg=C["bgLight"], anchor="scale")
chrome(s8, "Hardware Presets", "Start on 1x H200; flip to 8x H200 + InfiniBand in 3 lines", 8)

s8.rect(0.45, 1.18, 4.35, 3.82, fill=C["bgWhite"], line=C["greenBorder"], line_w=1.5, shadow=SHADOW)
s8.rect(0.45, 1.18, 4.35, 0.56, fill=C["primary"])
s8.icon("play", 0.62, 1.32, 0.24, color=C["white"])
s8.text("START HERE: 1x H200 SXM (PoC / Serving)", 0.96, 1.24, 3.70, 0.44, size=12, font=TITLE, bold=True, color=C["white"], anchor="middle")
s8.bullets([
    "Preset: 1gpu-16vcpu-200gb (141 GB HBM3e, 16 vCPU, 200 GB RAM)",
    "On-demand estimate: ~$5.40 / hr (~$10.80 for a 2h demo)",
    "enable_infiniband_gpu_cluster = false (precondition enforced)",
    "Proven live at 1,505.2 tok/s ($0.997 / 1M GPU-only burst)",
], 0.65, 1.88, 3.95, 2.05, size=10.2, font=BODY, color=C["slate700"], bullet_color=C["primary"], space_after=8)
s8.rect(0.65, 4.02, 3.95, 0.80, fill=C["bgDark"])
s8.text(
    'gpu_preset = "1gpu-16vcpu-200gb"\ngpu_node_count = 1\nenable_infiniband_gpu_cluster = false',
    0.78, 4.10, 3.70, 0.66, size=8.5, font=MONO, color=C["neon"],
)

s8.rect(5.20, 1.18, 4.35, 3.82, fill=C["bgWhite"], line=C["blueBorder"], line_w=1.5, shadow=SHADOW)
s8.rect(5.20, 1.18, 4.35, 0.56, fill=C["cyan"])
s8.icon("rocket", 5.37, 1.32, 0.24, color=C["white"])
s8.text("SCALE UP: 8x H200 HGX + InfiniBand", 5.71, 1.24, 3.70, 0.44, size=12, font=TITLE, bold=True, color=C["white"], anchor="middle")
s8.bullets([
    "Preset: 8gpu-128vcpu-1600gb (1.1 TB HBM3e, 900 GB/s NVLink)",
    "On-demand estimate: ~$43.20 / hr (~2.3h burns $100 balance)",
    "Attaches nebius_compute_v1_gpu_cluster on fabric us-central1-a",
    "Quantum-2 400 Gb/s per GPU + GPUDirect RDMA for multi-node NCCL",
], 5.40, 1.88, 3.95, 2.05, size=10.2, font=BODY, color=C["slate700"], bullet_color=C["cyan"], space_after=8)
s8.rect(5.40, 4.02, 3.95, 0.80, fill=C["bgDark"])
s8.text(
    'gpu_preset = "8gpu-128vcpu-1600gb"\ngpu_node_count = 2\nenable_infiniband_gpu_cluster = true',
    5.53, 4.10, 3.70, 0.66, size=8.5, font=MONO, color=C["cyanBright"],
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
# SLIDE 9: PREEMPTIBLE (SPOT) + PRICING POLICY GOTCHA
# =============================================================================
s9 = deck.add_slide(bg=C["bgLight"], anchor="spot")
chrome(s9, "Pricing Controls", "Preemptible H200s + PricingPolicy (and the live lock)", 9)

modes = [
    ("lock", "On-Demand (Default)", C["slate700"], C["bgWhite"], C["slate200"],
     "Sets `on_demand = {}` on the node template. Guaranteed capacity for live Customer demos; ~$5.40/GPU-hr estimate."),
    ("wave-square", "Preemptible Live Spot", C["cyan"], C["blueBg"], C["blueBorder"],
     "Set `gpu_preemptible = true` with `max_price_usd = null`. Uses `follows_spot_price = {}` to track live market rate."),
    ("sliders", "Spot + Max Price Cap", C["primary"], C["greenBg"], C["greenBorder"],
     "Set `gpu_preemptible_max_price_usd = \"2.500\"` (3 decimals). Creates `nebius_billing_v1_pricing_policy` + `spot_pricing_policy`."),
]
for (x, w), (ic, title, col, bg, bdr, desc) in zip(cols(3, 0.45, 9.1, gap=0.22), modes):
    y, h = 1.18, 2.02
    s9.rect(x, y, w, h, fill=bg, line=bdr, line_w=1.2, shadow=SHADOW)
    s9.icon(ic, x + 0.18, y + 0.20, 0.26, color=col)
    s9.text(title, x + 0.54, y + 0.16, w - 0.68, 0.34, size=11, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s9.text(desc, x + 0.18, y + 0.62, w - 0.36, 1.25, size=10, font=BODY, color=C["slate700"])

s9.rect(0.45, 3.38, 9.1, 1.66, fill=C["amberBg"], line=C["amberBorder"], line_w=1.5)
s9.icon("triangle-exclamation", 0.65, 3.56, 0.34, color=C["amber"])
s9.text(
    "PRODUCTION GOTCHA: PRICING POLICY MUTABILITY LOCK (FINDING F2)",
    1.12, 3.52, 8.2, 0.32,
    size=12.5, font=TITLE, bold=True, color="92400E", anchor="middle",
)
s9.bullets([
    "Nebius `nebius_billing_v1_pricing_policy` CANNOT be modified or deleted while `status.running_vm_count > 0` (FAILED_PRECONDITION).",
    "To edit `gpu_preemptible_max_price_usd` or drop a spot policy: scale `gpu_node_count = 0` or destroy the GPU node group first.",
    "Max price MUST be a 3-decimal USD string (e.g., \"2.500\"); validated at plan time in `modules/gpu-node-group`.",
], 1.12, 3.90, 8.2, 1.06, size=9.6, font=BODY, color="78350F", bullet_color=C["amber"], space_after=4)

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
# SLIDE 10: FINOPS GUARDRAILS ($100 PREPAID PROTECTION)
# =============================================================================
s10 = deck.add_slide(bg=C["bgDark"], anchor="finops")
chrome(s10, "FinOps Engineering", "4-layer cost guardrail protecting PoC & enterprise spend", 10, dark=True)

layers = [
    ("calculator", "1. Cost Estimate + Anti-Bypass", C["neon"], [
        "`make plan` prints hourly & 24h GPU cost before planning.",
        "Blocks `TF_VAR_gpu_*`, `-var`/`-var-file`, and `*.auto.tfvars*`.",
        "Uses `gpu_autoscaling.max_node_count` & rejects stale `tfplan.out`.",
    ]),
    ("clipboard-check", "2. Mandatory Preflight + Vault", C["cyanBright"], [
        "`make apply` runs `make preflight` BEFORE any tofu command.",
        "Checks 3-var SA auth (`chmod 600`), tfvars, git hygiene + S3 warn.",
        "Zero secrets in git; credentials backed up in Infisical vault.",
    ]),
    ("hand", "3. Hard HOURS + BUDGET_USD Cap", "F59E0B", [
        "`make apply` REFUSES if `HOURS=<n>` is missing or <= 0.",
        "REFUSES before tofu runs if `hourly * HOURS > BUDGET_USD` ($100).",
        "Blocks 1x H200 x 20h ($108) or 8x H200 x 3h ($129.60) cold.",
    ]),
    ("clock", "4. Failure-Safe Auto-Destroy", "C084FC", [
        "Arms `nebius-customer-zero-autodestroy.timer` via `systemd-run`.",
        "Auth paths written to `~/.nebius/customer-zero-autodestroy.env` (600).",
        "Failed apply with partial state STILL arms timer + exits non-zero.",
    ]),
]

for (x, y, w, h), (ic, heading, col, pts) in zip(grid(2, 2, 0.45, 1.12, 9.1, 3.44, gap_x=0.24, gap_y=0.18), layers):
    s10.rect(x, y, w, h, fill=C["bgDarkCard"], line="334155", line_w=1)
    s10.rect(x, y, 0.08, h, fill=col)
    s10.icon(ic, x + 0.22, y + 0.14, 0.24, color=col)
    s10.text(heading, x + 0.56, y + 0.12, w - 0.70, 0.30, size=11.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s10.bullets(pts, x + 0.22, y + 0.46, w - 0.36, h - 0.54, size=9.2, font=BODY, color=C["slate200"], bullet_color=col, space_after=4)

s10.rect(0.45, 4.68, 9.1, 0.44, fill="451A03", line=C["amber"], line_w=1)
s10.icon("circle-info", 0.60, 4.78, 0.22, color="FBBF24")
s10.text(
    "Honest caveat (F3): Nebius budget alerts only email, and local systemd-run timers reset on host reboot. Always run `make destroy`.",
    0.92, 4.73, 8.5, 0.34, size=9.5, font=BODY, bold=True, color="FEF3C7", anchor="middle",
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
# SLIDE 11: CUSTOMER ZERO PRODUCT FEEDBACK LOG (F1-F8)
# =============================================================================
s11 = deck.add_slide(bg=C["bgLight"], anchor="feedback")
chrome(s11, "Closing the Loop to Product", "Customer Zero Product Feedback Log (8 real findings: F1-F8)", 11)

findings = [
    ("F1/F4", "OpenTofu Registry, Token Factory & CLI", C["cyan"],
     "nebius/nebius absent from registry.opentofu.org (fixed via FQDN); Token Factory uses separate billing & api.tokenfactory.nebius.com; no apt/AUR CLI package."),
    ("F2/F3", "PricingPolicy Lock & No Cloud GPU TTL", C["amber"],
     "nebius_billing_v1_pricing_policy throws FAILED_PRECONDITION while running_vm_count > 0; prepaid accounts only get email alerts, not cloud-side node TTL."),
    ("F5/F6", "Endpoint https:// & Single-Node Taint", C["red"],
     "public_endpoint already includes https:// (schema says DNS/IP); single-node GPU NoSchedule taint deadlocks cilium-operator + coredns without a CPU pool."),
    ("F7/F8", "Driverless Boot & OS/CUDA 13.0 Coupling", C["primary"],
     "Omitting drivers_preset boots H200 with 0 GPUs; setting drivers_preset without template.os fails INVALID_ARGUMENT. Fixed: ubuntu24.04 + cuda13.0 (1m54s boot)."),
]

for (x, y, w, h), (fid, title, col, desc) in zip(grid(2, 2, 0.45, 1.18, 9.1, 3.82, gap_x=0.24, gap_y=0.22), findings):
    s11.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s11.rect(x, y, 0.08, h, fill=col)
    s11.rect(x + 0.18, y + 0.16, 0.62, 0.30, fill=col)
    s11.text(fid, x + 0.18, y + 0.17, 0.62, 0.28, size=9.2, font=TITLE, bold=True, color=C["white"], align="center", anchor="middle")
    s11.text(title, x + 0.88, y + 0.15, w - 1.02, 0.34, size=11.0, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s11.text(desc, x + 0.20, y + 0.58, w - 0.36, h - 0.68, size=9.6, font=BODY, color=C["slate700"])

s11.notes(
    "YOUR SECRET WEAPON WITH JERROD & PRODUCT LEADERSHIP: "
    "Jerrod specifically highlighted closing the feedback loop from Customers back to Nebius Product. Every candidate says 'I love giving "
    "product feedback.' You brought 8 reproducible, real-world findings (F1-F8) from actual OpenTofu + live H200 MK8s runs — each with a "
    "clear symptom, clean engineered workaround, and constructive product proposal. "
    "HIGHLIGHT F7 & F8 SPECIFICALLY: Both came straight from our live H200 SXM deployment — discovering that omitting `drivers_preset` boots "
    "a driverless node and that setting `drivers_preset` requires explicit `template.os = \"ubuntu24.04\"` + `cuda13.0` on K8s 1.36. "
    "TONE COACHING: Keep it 100% partner-like and constructive, NEVER complainy. Say: 'None of these stopped us — we engineered clean fixes "
    "for all 8 and hit 1,505 tok/s on H200 SXM — and every single one is a high-leverage friction point I would feed straight to Product.'"
)


# =============================================================================
# SLIDE 12: WHAT I WOULD DO DIFFERENTLY FOR PRODUCTION (NEW PRINCIPAL SA SLIDE!)
# =============================================================================
s12 = deck.add_slide(bg=C["bgDark"], anchor="diff")
chrome(s12, "Day-2 Architecture Critique", "What I would do differently for Fortune 500 production", 12, dark=True)

# Column headers
s12.rect(0.45, 1.12, 1.85, 0.36, fill="1E293B")
s12.text("DOMAIN", 0.55, 1.14, 1.65, 0.32, size=8.8, font=MONO, bold=True, color=C["slate400"], anchor="middle")
s12.rect(2.38, 1.12, 3.05, 0.36, fill="291D0F", line=C["amber"], line_w=0.8)
s12.text("$100 POC REALITY (TODAY)", 2.48, 1.14, 2.85, 0.32, size=8.8, font=MONO, bold=True, color="FBBF24", anchor="middle")
s12.rect(5.55, 1.12, 4.00, 0.36, fill="0F291E", line=C["neon"], line_w=0.8)
s12.text("ENTERPRISE PRODUCTION (DAY-2)", 5.65, 1.14, 3.80, 0.32, size=8.8, font=MONO, bold=True, color=C["neon"], anchor="middle")

diffs = [
    ("Cluster Topology",
     "Single GPU node (taints=[]); kube-system PDBs stalled destroy drain 6m32s.",
     "Dedicated 2-node CPU system pool + tainted GPU pool (NoSchedule) + 3-node HA etcd + DRA."),
    ("FinOps & TTL",
     "Local systemd-run timer (lost on host reboot — Finding F3); local state file.",
     "Cloud-hosted TTL controller (GitOps/Action) + encrypted Nebius S3 remote state w/ locking."),
    ("Benchmarking",
     "4.1s closed-loop burst ($0.997/1M GPU-only); 1x H200 PCIe/VPC only.",
     "1-hour steady-state vllm bench + full TCO (CP/disk/S3) + 2x 8-GPU Quantum-2 IB NCCL test."),
    ("Security & Net",
     "Public MK8s API + kubectl port-forward to local router for demo speed.",
     "Private-only MK8s API behind Tailscale/VPN bastion, in-cluster Envoy/OIDC + Nebius KMS."),
    ("Observability",
     "External Alloy scrape -> Grafana; Token Factory parked (separate billing).",
     "Native Nebius Managed Prometheus/DCGM GPU exporter + Token Factory burst once unified."),
]

for (y, h), (dom, poc, prod) in zip(rows(5, 1.56, 3.52, gap=0.08), diffs):
    s12.rect(0.45, y, 1.85, h, fill=C["bgDarkCard"], line="334155", line_w=0.8)
    s12.text(dom, 0.55, y + 0.06, 1.65, h - 0.12, size=9.6, font=TITLE, bold=True, color=C["cyanBright"], anchor="middle")

    s12.rect(2.38, y, 3.05, h, fill=C["bgDarkCard"], line="451A03", line_w=0.8)
    s12.text(poc, 2.48, y + 0.06, 2.85, h - 0.12, size=8.8, font=BODY, color=C["slate200"], anchor="middle")

    s12.icon("arrow-right", 5.45, y + (h - 0.16) / 2, 0.14, color=C["neon"])

    s12.rect(5.65, y, 3.90, h, fill="0F1F18", line="166534", line_w=0.8)
    s12.text(prod, 5.75, y + 0.06, 3.70, h - 0.12, size=8.8, font=BODY, color=C["white"], anchor="middle")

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
# SLIDE 13: ENTERPRISE Q&A & CLOSING SUMMARY
# =============================================================================
s13 = deck.add_slide(bg=C["bgLight"], anchor="last")
chrome(s13, "Enterprise Readiness", "Answering hard Customer questions (and live artifacts)", 13)

qas = [
    ("Why Nebius over hyperscalers?",
     "AI-native neocloud: custom H200/B200 clusters with non-blocking 400 Gb/s Quantum-2 InfiniBand, pre-baked MK8s GPU stack (1m54s boot), "
     "and transparent pricing ($0.997 / 1M GPU-only burst proven live)."),
    ("How do you stop $50K overnight GPU sprawl?",
     "4-layer FinOps guard: mandatory `HOURS=<n>` + `BUDGET_USD` cap, blocked CLI/env overrides, 500 GiB S3 cap, failure-safe auto-destroy "
     "timer, plus Nebius billing alerts and spot price ceilings."),
    ("What if ML teams want Slurm or Ray, not raw K8s?",
     "MK8s is the common substrate: Nebius Solutions Library ships production blueprints for Soperator (Slurm on K8s), Ray/Anyscale, "
     "SkyPilot, and Kueue, plus Token Factory for turnkey API inference."),
    ("Where can we inspect the live proof?",
     "Interactive 3x WebGL2 portal + PII sandbox: nebius.nixfred.com | Live Prometheus/Grafana stack: grafana.nixfred.com | "
     "Full OpenTofu repo, raw H200 telemetry JSON, and F1-F8 Product Feedback Log."),
]

for (x, y, w, h), (q, a) in zip(grid(2, 2, 0.45, 1.18, 9.1, 3.82, gap_x=0.24, gap_y=0.22), qas):
    s13.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s13.rect(x, y, w, 0.50, fill=C["bgDark"])
    s13.icon("circle-question", x + 0.16, y + 0.13, 0.24, color=C["neon"])
    s13.text(q, x + 0.48, y + 0.08, w - 0.60, 0.36, size=10.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s13.text(a, x + 0.18, y + 0.62, w - 0.36, h - 0.72, size=9.8, font=BODY, color=C["slate700"])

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
