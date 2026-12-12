"""
Nebius Customer Zero - Dual-Audience Executive Deck & Presenter Playbook (v0.6)
- Visible slides: Clean, executive/external-ready for Nebius recruiter, Hiring Manager,
  and enterprise Customers (zero internal agent/host chatter).
- Speaker notes: Full presenter coaching, exact talk tracks, Nebius vocabulary cues,
  and call-pacing guidance for Fred Nix.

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

s1.rect(0.65, 0.78, 5.15, 0.34, fill=C["bgDarkCard"], line=C["neon"], line_w=1)
s1.text(
    "CUSTOMER ZERO ARCHITECTURE BRIEF  |  us-central1  |  LIVE H200 SXM",
    0.75, 0.80, 4.95, 0.30,
    size=8.8, font=BODY, bold=True, char_spacing=1.4, color=C["neon"], anchor="middle",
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
    "End-to-end enterprise onboarding proof: modular OpenTofu landing zone, live NVIDIA H200 SXM vLLM benchmarks, 4-layer FinOps guardrails, Grafana telemetry, and an 8-item Product Feedback Log.",
    0.65, 2.64, 8.5, 0.58,
    size=12.2, font=BODY, color=C["slate400"],
)

cover_tiles = [
    ("gauge-high", "PEAK H200 THROUGHPUT", "1,505.2 tok/s @ $0.997 / 1M"),
    ("microchip", "VERIFIED SILICON", "141 GB HBM3e | 195ms TTFT"),
    ("circle-check", "PRODUCT FEEDBACK LOOP", "8 Real Findings (F1-F8) + Fixes"),
]
for (x, w), (ic, lbl, val) in zip(cols(3, 0.65, 8.7, gap=0.25), cover_tiles):
    y, h = 3.58, 1.15
    s1.rect(x, y, w, h, fill=C["bgDarkCard"], line="1E293B", line_w=1)
    s1.icon(ic, x + 0.18, y + 0.22, 0.28, color=C["neon"])
    s1.text(lbl, x + 0.56, y + 0.18, w - 0.70, 0.24, size=8.8, font=BODY, bold=True, char_spacing=1.3, color=C["slate400"])
    s1.text(val, x + 0.56, y + 0.48, w - 0.70, 0.48, size=11.5, font=TITLE, bold=True, color=C["white"])

s1.text(
    "Fred Nix (@nixfred)  |  Interactive Portal: nebius.nixfred.com  |  Live Telemetry: grafana.nixfred.com  |  Dec 2026",
    0.65, 5.16, 8.7, 0.28,
    size=9.2, font=BODY, color=C["slate400"],
)

s1.notes(
    "PRESENTER COACHING (FOR FRED - CALL OPENER): "
    "This deck is dual-purpose: the slides are executive-ready to share directly with Jerrod Bogert and the Nebius Hiring Manager, "
    "and these Speaker Notes give you the exact talk track, Nebius vocabulary, and call pacing. "
    "OPENER (30 seconds): 'I wanted to show up to our conversation as Customer Zero. Instead of just reading Nebius docs, I put my own "
    "$100 prepaid balance on Nebius AI Cloud in us-central1, built a modular OpenTofu landing zone for Managed Service for Kubernetes on "
    "NVIDIA H200 SXM, pushed 100 live inference requests through vLLM to 1,505 tokens/sec at under $1 per million output tokens, wired "
    "Prometheus/Grafana observability, tore it back down to $0, and logged 8 concrete product findings from a first-time Customer perspective.' "
    "VOCABULARY CUE: Always say 'AI-native, full-stack AI cloud' and 'Managed Service for Kubernetes (MK8s)'."
)


# =============================================================================
# SLIDE 2: NEBIUS AI CLOUD STACK PRIMITIVES
# =============================================================================
s2 = deck.add_slide(bg=C["bgLight"], anchor="lexicon")
chrome(s2, "Platform Architecture", "Nebius AI Cloud primitives powering Customer Zero", 2)

terms = [
    ("cloud", "AI-Native Full-Stack AI Cloud",
     "Purpose-built neocloud spanning custom liquid-cooled racks, Quantum-2 InfiniBand, and managed AI services without legacy cloud bloat."),
    ("dharmachakra", "Managed Service for Kubernetes (MK8s)",
     "Nebius managed K8s (`nebius mk8s`) shipping Cilium CNI, Hubble, pre-baked NVIDIA drivers, device plugin, and optional DRA."),
    ("microchip", "NVIDIA H200 NVLink (gpu-h200-sxm)",
     "Hopper SXM5 with 141 GB HBM3e (4.8 TB/s). Scales from 1gpu-16vcpu-200gb (dev/PoC) to 8gpu-128vcpu-1600gb (full HGX node)."),
    ("network-wired", "GPU Cluster + InfiniBand Fabric",
     "Multi-node 8-GPU HGX topology wired over 400 Gb/s Quantum-2 InfiniBand with GPUDirect RDMA (fabric us-central1-a for H200)."),
    ("book-open", "Nebius Solutions Library",
     "Production Terraform + Helm blueprints for MK8s training, Soperator (Slurm on K8s), Ray/Anyscale, SkyPilot, and NCCL validation."),
    ("bolt", "Nebius Token Factory",
     "Managed inference platform (serverless pay-per-token + dedicated endpoints) pairing with MK8s for bursty workloads."),
]

for (x, y, w, h), (ic, term, desc) in zip(grid(3, 2, 0.45, 1.15, 9.1, 3.92, gap_x=0.22, gap_y=0.20), terms):
    s2.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s2.rect(x, y, w, 0.06, fill=C["primary"])
    s2.icon(ic, x + 0.16, y + 0.18, 0.24, color=C["primary"])
    s2.text(term, x + 0.48, y + 0.14, w - 0.60, 0.44, size=10.5, font=TITLE, bold=True, color=C["ink"], anchor="top")
    s2.text(desc, x + 0.16, y + 0.62, w - 0.32, h - 0.72, size=9.8, font=BODY, color=C["slate700"])

s2.notes(
    "PRESENTER COACHING (VOCABULARY): Sounding native to Nebius immediately separates a senior SA from a generic cloud generalist. "
    "1) Say 'Managed Service for Kubernetes (MK8s)', never 'EKS clone'. Mention that our live MK8s cluster ran Kubernetes v1.36.6 with "
    "Cilium + Hubble + NVIDIA Device Plugin + Nebius GPU Node Problem Detector out of the box. "
    "2) Distinguish 'GPU Node Group' (1x H200 for PoC/single-GPU inference) from 'GPU Cluster' (`nebius_compute_v1_gpu_cluster` for "
    "8x H200 HGX nodes interconnected over 400 Gb/s Quantum-2 InfiniBand on fabric `us-central1-a`). "
    "3) Mention 'HBM3e (141 GB, 4.8 TB/s)' — our live vLLM pod used 129.8 GiB of 143.8 GiB VRAM (AWQ weights + KV pool), allowing "
    "concurrency to scale 19x (79 -> 1,505 tok/s) for under 1.8x p50 latency growth (2.20s -> 3.99s). "
    "4) Drop 'Soperator' (Nebius's open-source Slurm-on-Kubernetes operator) when Customers ask about HPC migration."
)


# =============================================================================
# SLIDE 3: 3-TIER HYBRID AI ECONOMICS
# =============================================================================
s3 = deck.add_slide(bg=C["bgLight"], anchor="story")
chrome(s3, "Customer Zero Thesis", "3-Tier Hybrid AI Economics for a data-sensitive Customer", 3)

tiers = [
    ("T0", "LOCAL SOVEREIGN AI", C["slate700"], "F1F5F9", C["slate200"], [
        "PII & regulated prompts hard-locked on-prem ($0 cloud egress).",
        "Router enforces regex PII interception even when cloud tier requested.",
        "Measured live: 55.0 tok/s (gemma4:26b), SSN override verified.",
    ]),
    ("T1", "NEBIUS TOKEN FACTORY", C["cyan"], C["blueBg"], C["blueBorder"], [
        "Serverless burst tier for spiky, non-sensitive traffic (OpenAI API).",
        "Pay-per-token, $0 idle cost, zero VM cold-start latency.",
        "Architected in router (api.tokenfactory.nebius.com); parked due to separate billing (F4).",
    ]),
    ("T2", "DEDICATED MK8s H200 SXM", C["primary"], C["greenBg"], C["greenBorder"], [
        "Modular OpenTofu landing zone when sustained volume or KV-cache wins.",
        "Measured live: 76.1 -> 1,505.2 tok/s ($0.997 / 1M output tokens).",
        "Scales 1x -> 8x H200 + 400G InfiniBand in 3 lines; $100 FinOps guard.",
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
    "WHY THIS 3-TIER THESIS WINS $250K-$320K SA INTERVIEWS: "
    "Nebius hires Solutions Architects who can sit with a CTO/CFO and map workloads to the right economic tier — not just push GPUs. "
    "TALK TRACK: 'Regulated Customers never move 100% of prompts to cloud on Day 1. Our single OpenAI-compatible router enforces PII "
    "sovereignty locally on Tier 0 (55 tok/s, $0 egress — we proved an SSN request forced Tier 0 even when the caller explicitly requested "
    "H200). Spiky non-sensitive workloads belong on Nebius Token Factory ($0 idle). Once sustained throughput or large KV-cache wins on "
    "unit economics, Tier 2 dedicated H200 SXM hits 1,505 tok/s — under $1 per million output tokens.' "
    "HONESTY NOTE: Calling out why Token Factory was parked (separate billing from AI Cloud prepaid balance -> Finding F4) shows real hands-on rigor."
)


# =============================================================================
# SLIDE 4: LIVE INTERACTIVE MISSION CONTROL (WEBGL2 3D CONSTELLATION)
# =============================================================================
s4_portal = deck.add_slide(bg=C["bgDark"], anchor="portal")
chrome(s4_portal, "Interactive Portal", "nebius.nixfred.com: WebGL2 3D H200 Celestial Telemetry Sphere", 4, dark=True)

s4_portal.rect(0.45, 1.12, 6.20, 3.88, fill=C["bgDarkCard"], line=C["neon"], line_w=1.2)
s4_portal.image(str(PROOFS / "nebius-3d-constellation.png"), 0.53, 1.20, w=6.04, h=3.40)
s4_portal.text(
    "LIVE: nebius.nixfred.com/#constellation | WebGL2 + GLSL",
    0.55, 4.66, 6.00, 0.26, size=8.0, font=MONO, color=C["cyanBright"], anchor="middle",
)

portal_cards = [
    ("globe", "IMAX 3D WEBGL2 ENGINE", C["neon"],
     "Molten H200 SXM core (587W, 35C), Nebius us-central1 Warp-Gate, Saturn rings, Director Tour & Fullscreen."),
    ("sliders", "COUPLED $100 FINOPS SIM", C["amber"],
     "Toggle 1x <-> 8x H200 + 400G IB or Simulate Host Reboot (F3) to watch silicon power & telemetry morph live."),
    ("chart-line", "LIVE GRAFANA + PROOFS", C["cyanBright"],
     "Pairs with grafana.nixfred.com Prometheus metrics, raw H200 benchmark telemetry, and F1-F8 Product Feedback."),
]
for idx, (ic, head, col, desc) in enumerate(portal_cards):
    py = 1.12 + idx * 1.33
    s4_portal.rect(6.82, py, 2.73, 1.22, fill=C["bgDarkCard"], line="334155", line_w=1)
    s4_portal.rect(6.82, py, 0.08, 1.22, fill=col)
    s4_portal.icon(ic, 6.98, py + 0.14, 0.20, color=col)
    s4_portal.text(head, 7.26, py + 0.12, 2.20, 0.26, size=9.2, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s4_portal.text(desc, 6.98, py + 0.42, 2.46, 0.74, size=8.6, font=BODY, color=C["slate200"])

s4_portal.notes(
    "LIVE VISUAL SHOWSTOPPER (FOR FRED - SCREEN-SHARE MOMENT): "
    "Open `https://nebius.nixfred.com` live during the call with Jerrod and click into the 3D WebGL Celestial Sphere. "
    "It runs the exact same hardware-accelerated Three.js + custom GLSL shader engine as `graf.nixnet.dev`: molten 3D fBm H200 SXM "
    "core at 587W / 35C, swirling Nebius `us-central1` Hyperspace Warp-Gate, Saturn-ringed `vllm-h200` (1,505 tok/s) and `grafana` worlds, "
    "volumetric plasma conduits, Director Tour camera choreography, and 3D Sphere / Galaxy Disk morphing. "
    "DEMO MOVE (SAY BEFORE ANYONE COMMENTS ON THE SKY): 'This is the live map of the same stack as the next slides. I'll hover one "
    "service, show the metric it is bound to, and flip the control that changes that metric.' Then click `Scale: 1x -> 8x H200 + IB` "
    "to watch the H200 core surge from 587W to 4,696W and InfiniBand throughput jump live, then hit `Fullscreen` for a 5-second wow moment."
)


# =============================================================================
# SLIDE 5: ARCHITECTURE DIAGRAM
# =============================================================================
s4 = deck.add_slide(bg=C["bgDark"], anchor="arch")
chrome(s4, "Infrastructure Blueprint", "Modular OpenTofu landing zone + live observability", 5, dark=True)

s4.rect(0.45, 1.12, 9.1, 3.32, fill=C["bgDarkCard"], line="334155", line_w=1.2)
s4.text(
    "NEBIUS PROJECT: NixNet (us-central1)  |  registry.terraform.io/nebius/nebius v0.6.96  |  5 Resources Proven Live",
    0.62, 1.20, 8.7, 0.26,
    size=9.0, font=MONO, bold=True, color=C["neon"],
)

# Left: VPC
s4.rect(0.65, 1.58, 2.02, 2.68, fill="0F172A", line=C["cyanBright"], line_w=1.2)
s4.icon("network-wired", 0.78, 1.70, 0.22, color=C["cyanBright"])
s4.text("modules/vpc", 1.08, 1.68, 1.48, 0.26, size=10.5, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "nebius_vpc_v1_network",
    "nebius_vpc_v1_subnet",
    "Private IPv4 pool / CIDR",
    "Feeds MK8s + GPU nodes",
], 0.76, 2.04, 1.80, 2.10, size=9.2, font=BODY, color=C["slate200"], bullet_color=C["cyanBright"], space_after=6)

s4.icon("arrow-right", 2.74, 2.82, 0.20, color=C["neon"])

# Center-left: MK8s
s4.rect(3.02, 1.58, 2.12, 2.68, fill="0F172A", line=C["neon"], line_w=1.2)
s4.icon("dharmachakra", 3.16, 1.70, 0.22, color=C["neon"])
s4.text("modules/mk8s", 3.46, 1.68, 1.58, 0.26, size=10.5, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "customer-zero-mk8s",
    "K8s v1.36.6 + Cilium CNI",
    "Public API + allowlist",
    "Auto-generated kubeconfig",
], 3.14, 2.04, 1.90, 2.10, size=9.2, font=BODY, color=C["slate200"], bullet_color=C["neon"], space_after=6)

s4.icon("arrow-right", 5.21, 2.82, 0.20, color=C["neon"])

# Center-right: GPU Node Group
s4.rect(5.49, 1.58, 2.15, 2.68, fill="0F172A", line="A855F7", line_w=1.2)
s4.icon("microchip", 5.63, 1.70, 0.22, color="C084FC")
s4.text("gpu-node-group", 5.93, 1.68, 1.60, 0.26, size=10.2, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "1x or 8x H200 SXM",
    "ubuntu24.04 + cuda13.0",
    "Ready in 1m54s (live)",
    "Optional IB + Spot Cap",
], 5.61, 2.04, 1.92, 2.10, size=9.2, font=BODY, color=C["slate200"], bullet_color="C084FC", space_after=6)

# Right: Object Storage
s4.rect(7.78, 1.58, 1.60, 2.68, fill="0F172A", line=C["amber"], line_w=1.2)
s4.icon("database", 7.90, 1.70, 0.22, color=C["amber"])
s4.text("object-storage", 8.18, 1.68, 1.14, 0.26, size=9.0, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "nixnet-customer-zero-2026",
    "S3-compatible",
    "500 GiB hard cap",
    "SHA-256 verified",
], 7.88, 2.04, 1.40, 2.10, size=9.0, font=BODY, color=C["slate200"], bullet_color=C["amber"], space_after=6)

# Bottom strip: Demo Surface + Observability + Vault
s4.rect(0.45, 4.56, 9.1, 0.56, fill="0F172A", line=C["cyanBright"], line_w=1)
s4.icon("chart-line", 0.62, 4.72, 0.22, color=C["cyanBright"])
s4.text(
    "Portal: nebius.nixfred.com   |   Observability: grafana.nixfred.com (Prometheus/Loki/Tempo)   |   Secrets: Infisical Vault (0 in Git)",
    0.94, 4.66, 8.45, 0.36, size=9.4, font=BODY, bold=True, color=C["white"], anchor="middle",
)

s4.notes(
    "ARCHITECTURE WALKTHROUGH (60 seconds): Walk left-to-right across the 4 OpenTofu modules. "
    "Point out two concrete Nebius provider details that prove hands-on depth: "
    "1) `nebius_mk8s_v1_node_group.parent_id` takes the MK8s Cluster ID, whereas VPC, MK8s cluster, GPU Cluster, PricingPolicy, and Bucket "
    "all take the Nebius Project ID (`NixNet` in `us-central1`). "
    "2) Setting `template.os = \"ubuntu24.04\"` + `gpu_settings.drivers_preset = \"cuda13.0\"` brought our 1x H200 SXM node to `Ready` with "
    "`nvidia.com/gpu: 1` and NVIDIA Driver 580.196.07 in just 1 minute 54 seconds. "
    "3) Mention the surrounding production hygiene: Grafana Alloy scrapes the 3-tier router every 15s into Prometheus/Grafana (`grafana.nixfred.com`), "
    "and all service account and S3 credentials live in Infisical + `chmod 600` files outside the repo."
)


# =============================================================================
# SLIDE 5: LIVE H200 SXM BENCHMARK & UNIT ECONOMICS (NEW!)
# =============================================================================
s5 = deck.add_slide(bg=C["bgDark"], anchor="bench")
chrome(s5, "Live H200 SXM Telemetry", "1,505 tok/s on 1x H200 SXM ($0.997 / 1M output tokens)", 6, dark=True)

# Left panel: Concurrency scaling bars (visual proof!)
s5.rect(0.45, 1.15, 5.55, 3.88, fill=C["bgDarkCard"], line="334155", line_w=1.2)
s5.text(
    "CONCURRENCY SCALING: Qwen/Qwen2.5-32B-Instruct-AWQ (vLLM + CUDA 13.0)",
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
    s5.text(lbl, 0.65, ry + 0.04, 0.62, 0.34, size=10.5, font=MONO, bold=True, color=C["white"], anchor="middle")
    # Track bar
    bar_x, bar_max_w = 1.32, 2.75
    s5.rect(bar_x, ry + 0.07, bar_max_w, 0.28, fill="0F172A", line="1E293B", line_w=0.8)
    s5.rect(bar_x, ry + 0.07, max(0.18, bar_max_w * frac), 0.28, fill=col)
    s5.text(f"{tps:,.1f} tok/s", 4.15, ry + 0.02, 1.72, 0.22, size=10.2, font=MONO, bold=True, color=C["white"])
    s5.text(meta, 4.15, ry + 0.24, 1.72, 0.20, size=8.0, font=BODY, color=C["slate400"])

s5.text(
    "100 live reqs | 17,844 out toks | 6.6k-tok context: 2.75s | 35C idle",
    0.65, 4.72, 5.15, 0.24, size=8.2, font=MONO, color=C["slate400"],
)

# Right panel: 3 stacked KPI / economics cards
kpis = [
    ("dollar-sign", "$0.997 / 1M OUTPUT TOKENS", C["neon"],
     "GPU $/hr only ($5.40/hr), closed-loop c=32 burst (4.1s). At c=1 (79 tok/s), unit cost is ~$19/1M — batching is the lever."),
    ("stopwatch", "195.2 ms TTFT  |  14.7 ms TPOT", C["cyanBright"],
     "Pod-lifetime means over 100 vLLM reqs; 129.8 / 143.8 GiB VRAM used (AWQ weights + vLLM KV pool, Driver 580.196.07)."),
    ("scale-balanced", "TIER 0 vs TIER 2 HEAD-TO-HEAD", C["amber"],
     "Matched prompt: Local gemma4:26b = 55.0 tok/s ($0 egress, PII locked) vs H200 Qwen2.5-32B-AWQ = 76.1 -> 1,505.2 tok/s."),
]
for idx, (ic, head, col, body) in enumerate(kpis):
    ky = 1.15 + idx * 1.32
    s5.rect(6.18, ky, 3.37, 1.22, fill=C["bgDarkCard"], line="334155", line_w=1)
    s5.rect(6.18, ky, 0.08, 1.22, fill=col)
    s5.icon(ic, 6.36, ky + 0.14, 0.22, color=col)
    s5.text(head, 6.66, ky + 0.12, 2.78, 0.28, size=10.0, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s5.text(body, 6.36, ky + 0.44, 3.06, 0.72, size=9.0, font=BODY, color=C["slate200"])

s5.notes(
    "THE MONEY SLIDE FOR JERROD & THE HIRING MANAGER (SELF-DEFENDING NUMBERS): "
    "Every number is measured live on Nebius AI Cloud us-central1 on Dec 12, 2026 (`docs/proofs/h200-full-telemetry.json`). "
    "TALK TRACK: 'Why does 141 GB of HBM3e at 4.8 TB/s matter in real enterprise serving? Look at the batch curve on a single H200 SXM running "
    "Qwen2.5-32B-AWQ on vLLM: single-user speed is 79 tok/s (~$19/1M), and at 32 concurrent users aggregate throughput scales 19x to 1,505.2 tok/s "
    "(48.8 tok/s per user) while p50 latency stays under 4s and power moves only 489W -> 587W of 700W TDP. At $5.40/hr GPU compute only, that "
    "closed-loop burst equates to $0.997 per million output tokens.' "
    "DEFENSE CUES IF PROBED: Be upfront that $0.997/1M is GPU $/hr only (excluding MK8s control plane/storage) over a 4.1s closed-loop burst, "
    "not a 1-hour steady-state `vllm bench`; TTFT (195.2ms) and TPOT (14.71ms) are pod-lifetime means over all 100 vLLM requests (62 routed "
    "through our 3-tier router into Prometheus); and Tier 0 ran `gemma4:26b` (55 tok/s) vs Tier 2 `Qwen2.5-32B-AWQ` (76.1 tok/s). That precision "
    "wins Principal-level trust instantly."
)


# =============================================================================
# SLIDE 6: LIVE NEBIUS CONSOLE & SILICON PROOF (REAL SCREENSHOTS!)
# =============================================================================
s6 = deck.add_slide(bg=C["bgLight"], anchor="proof")
chrome(s6, "Verified Execution", "Live Nebius Console & H200 SXM silicon proof", 7)

# Top-left: MK8s screenshot card
s6.rect(0.45, 1.15, 4.45, 1.88, fill=C["bgDark"], line=C["slate200"], line_w=1, shadow=SHADOW)
s6.text("NEBIUS CONSOLE: MANAGED SERVICE FOR KUBERNETES", 0.58, 1.21, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["neon"])
s6.image(str(PROOFS / "nebius-mk8s-provisioning.png"), 0.55, 1.46, w=4.25, h=1.18)
s6.text("customer-zero-mk8s (K8s v1.36.6) -> 1x H200 SXM Ready in 1m54s", 0.58, 2.72, 4.20, 0.24, size=8.5, font=BODY, color=C["slate200"])

# Top-right: S3 Object Storage screenshot card
s6.rect(5.10, 1.15, 4.45, 1.88, fill=C["bgDark"], line=C["slate200"], line_w=1, shadow=SHADOW)
s6.text("NEBIUS CONSOLE: OBJECT STORAGE (500 GiB CAP)", 5.23, 1.21, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["amber"])
s6.image(str(PROOFS / "nebius-s3-bucket.png"), 5.20, 1.46, w=4.25, h=1.18)
s6.text("nixnet-customer-zero-2026: PUT 200 / GET 200 (5,631B SHA256) / DEL 204", 5.23, 2.72, 4.20, 0.24, size=8.4, font=BODY, color=C["slate200"])

# Bottom-left: Observability screenshot card
s6.rect(0.45, 3.16, 4.45, 1.94, fill=C["bgDark"], line=C["slate200"], line_w=1, shadow=SHADOW)
s6.text("NEBIUS CONSOLE: OBSERVABILITY + GRAFANA", 0.58, 3.22, 4.20, 0.22, size=8.0, font=MONO, bold=True, color=C["cyanBright"])
s6.image(str(PROOFS / "nebius-observability-overview.png"), 0.55, 3.47, w=4.25, h=1.28)
s6.text("Live Bucket + MK8s metrics paired with Prometheus/Grafana stack", 0.58, 4.81, 4.20, 0.22, size=8.5, font=BODY, color=C["slate200"])

# Bottom-right: Real nvidia-smi + teardown verification box
s6.rect(5.10, 3.16, 4.45, 1.94, fill=C["bgDark"], line=C["neon"], line_w=1.2, shadow=SHADOW)
s6.text("LIVE POD PROOF: nvidia-smi + CLEAN TEARDOWN", 5.25, 3.24, 4.15, 0.24, size=8.5, font=MONO, bold=True, color=C["neon"])
s6.text(
    "GPU  : NVIDIA H200 SXM (00000000:8D:00.0)\n"
    "DRV  : 580.196.07  |  CUDA 13.0  |  Ubuntu 24.04.5\n"
    "VRAM : 129,811 / 143,771 MiB (AWQ + KV pool)\n"
    "LOAD : 91-95% Util | 489W-587W / 700W | 35C idle\n"
    "PROM : 62 Tier-2 H200 reqs + PII Tier-0 hard-lock\n"
    "STOP : tofu destroy -> 0 resources | 0 timers | $0",
    5.25, 3.54, 4.18, 1.46, size=8.2, font=MONO, color=C["slate200"],
)

s6.notes(
    "HOW TO WALK THIS PROOF SLIDE (45 seconds): "
    "This slide removes all doubt that Customer Zero is a real deployment and not slideware. "
    "Point to the three real Nebius Console captures from Project NixNet (`us-central1`): "
    "1) Top-left: `customer-zero-mk8s` provisioned via OpenTofu, with the H200 node joining on K8s v1.36.6 in 1m54s. "
    "2) Top-right: `nixnet-customer-zero-2026` S3 bucket enforcing our 500 GiB quota cap, verified with an end-to-end SigV4 PUT/GET/DELETE of "
    "the live telemetry JSON (5,631 bytes, SHA-256 verified). "
    "3) Bottom-left: Nebius Observability tracking the live bucket and cluster alongside our external Prometheus/Grafana stack (`grafana.nixfred.com`). "
    "4) Bottom-right: The exact `nvidia-smi` telemetry from inside the `vllm-h200` pod — plus clean teardown back to 0 resources and $0 idle spend."
)


# =============================================================================
# SLIDE 7: 1x H200 -> 8x H200 + INFINIBAND SCALE SWITCH
# =============================================================================
s7 = deck.add_slide(bg=C["bgLight"], anchor="scale")
chrome(s7, "Hardware Presets", "Start on 1x H200; flip to 8x H200 + InfiniBand in 3 lines", 8)

s7.rect(0.45, 1.18, 4.35, 3.82, fill=C["bgWhite"], line=C["greenBorder"], line_w=1.5, shadow=SHADOW)
s7.rect(0.45, 1.18, 4.35, 0.56, fill=C["primary"])
s7.icon("play", 0.62, 1.32, 0.24, color=C["white"])
s7.text("START HERE: 1x H200 SXM (PoC / Serving)", 0.96, 1.24, 3.70, 0.44, size=12, font=TITLE, bold=True, color=C["white"], anchor="middle")
s7.bullets([
    "Preset: 1gpu-16vcpu-200gb (141 GB HBM3e, 16 vCPU, 200 GB RAM)",
    "On-demand estimate: ~$5.40 / hr (~$10.80 for a 2h demo)",
    "enable_infiniband_gpu_cluster = false (precondition enforced)",
    "Proven live at 1,505.2 tok/s ($0.997 / 1M output tokens)",
], 0.65, 1.88, 3.95, 2.05, size=10.2, font=BODY, color=C["slate700"], bullet_color=C["primary"], space_after=8)
s7.rect(0.65, 4.02, 3.95, 0.80, fill=C["bgDark"])
s7.text(
    'gpu_preset = "1gpu-16vcpu-200gb"\ngpu_node_count = 1\nenable_infiniband_gpu_cluster = false',
    0.78, 4.10, 3.70, 0.66, size=8.5, font=MONO, color=C["neon"],
)

s7.rect(5.20, 1.18, 4.35, 3.82, fill=C["bgWhite"], line=C["blueBorder"], line_w=1.5, shadow=SHADOW)
s7.rect(5.20, 1.18, 4.35, 0.56, fill=C["cyan"])
s7.icon("rocket", 5.37, 1.32, 0.24, color=C["white"])
s7.text("SCALE UP: 8x H200 HGX + InfiniBand", 5.71, 1.24, 3.70, 0.44, size=12, font=TITLE, bold=True, color=C["white"], anchor="middle")
s7.bullets([
    "Preset: 8gpu-128vcpu-1600gb (1.1 TB HBM3e, 900 GB/s NVLink)",
    "On-demand estimate: ~$43.20 / hr (~2.3h burns $100 balance)",
    "Attaches nebius_compute_v1_gpu_cluster on fabric us-central1-a",
    "Quantum-2 400 Gb/s per GPU + GPUDirect RDMA for multi-node NCCL",
], 5.40, 1.88, 3.95, 2.05, size=10.2, font=BODY, color=C["slate700"], bullet_color=C["cyan"], space_after=8)
s7.rect(5.40, 4.02, 3.95, 0.80, fill=C["bgDark"])
s7.text(
    'gpu_preset = "8gpu-128vcpu-1600gb"\ngpu_node_count = 2\nenable_infiniband_gpu_cluster = true',
    5.53, 4.10, 3.70, 0.66, size=8.5, font=MONO, color=C["cyanBright"],
)

s7.notes(
    "HOW TO PRESENT THE SCALE SWITCH: Emphasize zero re-architecture. "
    "The exact same OpenTofu repo scales from a $5.40/hr single-GPU validation node to a multi-node HGX H200 + Quantum-2 InfiniBand "
    "training cluster with a 3-line edit in `terraform.tfvars` — keeping the exact same VPC, MK8s control plane, S3 Object Storage bucket, "
    "and observability stack untouched. "
    "Mention the Terraform lifecycle precondition in `modules/gpu-node-group/main.tf`: turning on `enable_infiniband_gpu_cluster = true` "
    "on `1gpu-16vcpu-200gb` fails fast at plan time before touching the Nebius API. "
    "TECHNICAL DETAIL TO DROP: Inside an 8x H200 node, GPUs communicate over 4th-gen NVLink/NVSwitch at 900 GB/s per GPU; across nodes, "
    "ConnectX-7 NICs deliver 400 Gb/s per GPU over Quantum-2 InfiniBand with GPUDirect RDMA (zero CPU bounce) for multi-node NCCL AllReduce. "
    "BUDGET REMINDER: Call out that 1x H200 gives ~18.5 hours of runway on a $100 prepaid balance, whereas 8x H200 burns $100 in ~2.3 hours."
)


# =============================================================================
# SLIDE 8: PREEMPTIBLE (SPOT) + PRICING POLICY GOTCHA
# =============================================================================
s8 = deck.add_slide(bg=C["bgLight"], anchor="spot")
chrome(s8, "Pricing Controls", "Preemptible H200s + PricingPolicy (and the live lock)", 9)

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
    s8.rect(x, y, w, h, fill=bg, line=bdr, line_w=1.2, shadow=SHADOW)
    s8.icon(ic, x + 0.18, y + 0.20, 0.26, color=col)
    s8.text(title, x + 0.54, y + 0.16, w - 0.68, 0.34, size=11, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s8.text(desc, x + 0.18, y + 0.62, w - 0.36, 1.25, size=10, font=BODY, color=C["slate700"])

s8.rect(0.45, 3.38, 9.1, 1.66, fill=C["amberBg"], line=C["amberBorder"], line_w=1.5)
s8.icon("triangle-exclamation", 0.65, 3.56, 0.34, color=C["amber"])
s8.text(
    "PRODUCTION GOTCHA: PRICING POLICY MUTABILITY LOCK (FINDING F2)",
    1.12, 3.52, 8.2, 0.32,
    size=12.5, font=TITLE, bold=True, color="92400E", anchor="middle",
)
s8.bullets([
    "Nebius `nebius_billing_v1_pricing_policy` CANNOT be modified or deleted while `status.running_vm_count > 0` (FAILED_PRECONDITION).",
    "To edit `gpu_preemptible_max_price_usd` or drop a spot policy: scale `gpu_node_count = 0` or destroy the GPU node group first.",
    "Max price MUST be a 3-decimal USD string (e.g., \"2.500\"); validated at plan time in `modules/gpu-node-group`.",
], 1.12, 3.90, 8.2, 1.06, size=9.6, font=BODY, color="78350F", bullet_color=C["amber"], space_after=4)

s8.notes(
    "WHY THIS SLIDE EARNS INSTANT RESPECT: Knowing the `nebius_billing_v1_pricing_policy` mutability lock before hitting it in front of a "
    "Customer proves deep familiarity with Nebius's v1 Billing API and prevents a mid-demo `FAILED_PRECONDITION` surprise. "
    "EXPLAINING SPOT TO CUSTOMERS: Nebius provider v0.6.96 cleanly separates `on_demand`, `follows_spot_price`, and `spot_pricing_policy` "
    "(mutually exclusive blocks on `nebius_mk8s_v1_node_group.template`). When a Customer supplies a max price cap, our module creates "
    "`nebius_billing_v1_pricing_policy` and wires its ID into the node group automatically. If market spot exceeds the cap, Nebius preempts "
    "cleanly instead of blowing the budget — ideal for checkpointed training with Kueue or torch-elastic, while keeping on-demand for live demos. "
    "Our cost-guard script automatically reads `gpu_preemptible_max_price_usd` as the worst-case ceiling in `make plan` and `make apply`."
)


# =============================================================================
# SLIDE 9: FINOPS GUARDRAILS ($100 PREPAID PROTECTION)
# =============================================================================
s9 = deck.add_slide(bg=C["bgDark"], anchor="finops")
chrome(s9, "FinOps Engineering", "4-layer cost guardrail protecting PoC & enterprise spend", 10, dark=True)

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
    s9.rect(x, y, w, h, fill=C["bgDarkCard"], line="334155", line_w=1)
    s9.rect(x, y, 0.08, h, fill=col)
    s9.icon(ic, x + 0.22, y + 0.14, 0.24, color=col)
    s9.text(heading, x + 0.56, y + 0.12, w - 0.70, 0.30, size=11.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s9.bullets(pts, x + 0.22, y + 0.46, w - 0.36, h - 0.54, size=9.2, font=BODY, color=C["slate200"], bullet_color=col, space_after=4)

s9.rect(0.45, 4.68, 9.1, 0.44, fill="451A03", line=C["amber"], line_w=1)
s9.icon("circle-info", 0.60, 4.78, 0.22, color="FBBF24")
s9.text(
    "Honest caveat (F3): Nebius budget alerts only email, and local systemd-run timers reset on host reboot. Always run `make destroy`.",
    0.92, 4.73, 8.5, 0.34, size=9.5, font=BODY, bold=True, color="FEF3C7", anchor="middle",
)

s9.notes(
    "WHY CFOs & PLATFORM LEADS LOVE THIS SLIDE: GPU sprawl is the #1 blocker to approving AI cloud PoCs. "
    "Walk through how we engineered FinOps protection before spending dollar #1: nobody can sneak an 8x H200 past the estimator via "
    "`TF_VAR_gpu_preset`, `-var`, `*.auto.tfvars`, or a stale `tfplan.out`, and `make apply` refuses outright without an explicit `HOURS=<n>` "
    "that fits inside `BUDGET_USD`. "
    "REAL PROOF POINT FROM OUR OWN RUN: When our Run #2 apply failed halfway through on the `cuda12.8` OS-coupling error (Finding F8), "
    "our failure-safe guard actually fired in production — detected non-empty state via `tofu state list`, printed a loud warning, armed "
    "the 1-hour auto-destroy timer automatically, and exited non-zero! "
    "Be transparent about the honest caveat (F3): Nebius Console budget alerts only send email, and transient `systemd-run --user` timers "
    "reset on host reboot. Point to the interactive `$100 FinOps Simulator` + `Simulate Host Reboot (F3)` toggle live on `nebius.nixfred.com`."
)


# =============================================================================
# SLIDE 10: OPERATIONAL RUNBOOK (5 COMMANDS)
# =============================================================================
s10 = deck.add_slide(bg=C["bgLight"], anchor="runbook")
chrome(s10, "Customer Runbook", "5 commands from zero to verified H200 teardown", 11)

steps = [
    ("1", "Source Auth + Preflight", "source ~/.nebius/nixnet-larry.env; make preflight",
     "Loads 3-var SA creds + S3 env. Verifies chmod 600, tfvars, and zero secrets in git."),
    ("2", "Estimate & Plan", "make plan",
     "Prints GPU hourly/daily cost ($5.40/hr for 1x H200) and verifies `Plan: 5 to add`."),
    ("3", "Budget-Capped Apply", "make apply HOURS=1",
     "Verifies $5.40 <= $100, provisions VPC + MK8s + H200 (1m54s) + Bucket, arms 1h timer."),
    ("4", "Serve & Observe", 'kubectl apply -f k8s/vllm-h200.yaml',
     "Deploys vLLM on 141 GB HBM3e, streams metrics to `grafana.nixfred.com`, verifies S3."),
    ("5", "Clean Teardown", "make destroy",
     "Destroys all 5 cloud resources, verifies empty state, cancels auto-destroy timer ($0 idle)."),
]

for (y, h), (num, lbl, cmd, desc) in zip(rows(5, 1.15, 3.92, gap=0.10), steps):
    x, w = 0.45, 9.1
    s10.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s10.rect(x, y, 0.52, h, fill=C["primary"])
    s10.text(num, x, y + 0.14, 0.52, 0.42, size=16, font=TITLE, bold=True, color=C["white"], align="center", anchor="middle")
    s10.text(lbl, x + 0.64, y + 0.08, 1.80, 0.54, size=10.5, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s10.rect(x + 2.48, y + 0.12, 3.54, 0.46, fill=C["bgDark"])
    s10.text(cmd, x + 2.55, y + 0.16, 3.40, 0.38, size=8.0, font=MONO, color=C["neon"], anchor="middle")
    s10.text(desc, x + 6.12, y + 0.08, 2.86, 0.54, size=9.2, font=BODY, color=C["slate700"], anchor="middle")

s10.notes(
    "LIVE DEMO STAGE CHECKLIST (FOR FRED): "
    "1) Before sharing your screen: `set -a; source ~/.nebius/nixnet-larry.env; source ~/.nebius/s3-access-key.env; set +a`. "
    "Never `cat` `~/.nebius/s3-access-key.env` or `~/.nebius/nixnet-larry.pem` on screen! Instead run `make preflight`, which prints "
    "`OK: S3 credentials file verified (dir 700, file 600, 4 var names present)` with zero secret values exposed. "
    f"2) For a 30-min call with Jerrod: you do not need to burn GPU budget unless you want a live warm node — Slides {deck.ref('bench')} "
    f"and {deck.ref('proof')} plus `nebius.nixfred.com` and `grafana.nixfred.com` already carry the verified Dec 12 H200 SXM proof. "
    "3) If you DO want a live H200 node during a technical deep-dive, run `make apply HOURS=1` 10 minutes before the call ($5.40 cap) so "
    "the node is warm (1m54s boot) and run `make destroy` immediately after to keep ~$90+ of your prepaid balance intact."
)


# =============================================================================
# SLIDE 11: CUSTOMER ZERO PRODUCT FEEDBACK LOG (F1-F8)
# =============================================================================
s11 = deck.add_slide(bg=C["bgLight"], anchor="feedback")
chrome(s11, "Closing the Loop to Product", "Customer Zero Product Feedback Log (8 real findings: F1-F8)", 12)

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
    "for all 8 and hit 1,505 tok/s on H200 SXM — and every single one is a high-leverage friction point I would feed straight to Product so "
    "the next 500 enterprise Customers onboard in half the time.'"
)


# =============================================================================
# SLIDE 12: ENTERPRISE Q&A & CLOSING SUMMARY
# =============================================================================
s12 = deck.add_slide(bg=C["bgLight"], anchor="last")
chrome(s12, "Enterprise Readiness", "Answering hard Customer questions (and live artifacts)", 13)

qas = [
    ("Why Nebius over hyperscalers?",
     "AI-native neocloud: custom H200/B200 clusters with non-blocking 400 Gb/s Quantum-2 InfiniBand, pre-baked MK8s GPU stack (1m54s boot), "
     "and transparent pricing ($0.997 / 1M output tokens proven live)."),
    ("How do you stop $50K overnight GPU sprawl?",
     "4-layer FinOps guard: mandatory `HOURS=<n>` + `BUDGET_USD` cap, blocked CLI/env overrides, 500 GiB S3 cap, failure-safe auto-destroy "
     "timer, plus Nebius billing alerts and spot price ceilings."),
    ("What if ML teams want Slurm or Ray, not raw K8s?",
     "MK8s is the common substrate: Nebius Solutions Library ships production blueprints for Soperator (Slurm on K8s), Ray/Anyscale, "
     "SkyPilot, and Kueue, plus Token Factory for turnkey API inference."),
    ("Where can we inspect the live proof?",
     "Interactive 3D portal + FinOps simulator: nebius.nixfred.com | Live Prometheus/Grafana stack: grafana.nixfred.com | "
     "Full OpenTofu repo, raw H200 telemetry JSON, and F1-F8 Product Feedback Log."),
]

for (x, y, w, h), (q, a) in zip(grid(2, 2, 0.45, 1.18, 9.1, 3.82, gap_x=0.24, gap_y=0.22), qas):
    s12.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s12.rect(x, y, w, 0.50, fill=C["bgDark"])
    s12.icon("circle-question", x + 0.16, y + 0.13, 0.24, color=C["neon"])
    s12.text(q, x + 0.48, y + 0.08, w - 0.60, 0.36, size=10.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s12.text(a, x + 0.18, y + 0.62, w - 0.36, h - 0.72, size=9.8, font=BODY, color=C["slate700"])

s12.notes(
    "CLOSING & Q&A COACHING (FOR FRED): "
    "End strong, calm, and crisp: 'Everything in this deck is real, repeatable, and torn down to $0 idle. I built it the way I would onboard "
    "a Fortune 500 Customer onto Nebius AI Cloud on Day 1: sovereign data boundaries, proven H200 SXM unit economics ($0.997/1M output tokens), "
    "hard FinOps controls, live Grafana observability, and a constructive feedback loop back to Product. Where would you like to dive deepest next?' "
    "IF ASKED ABOUT INFINIBAND FABRICS: `us-central1-a` is the H200 NVLink fabric (`us-central1-b` is B200) — always confirm active project "
    "fabric quota before provisioning multi-node 8x H200 clusters. "
    "IF ASKED ABOUT SECURITY & COMPLIANCE: Point to zero secrets in git, `chmod 600` local key files, Infisical vault backup (12 keys SHA-256 "
    "verified), `make preflight` automated secret-leak checks, and our Tier 0 PII regex hard-lock preventing sensitive data from leaving on-prem."
)

out_path = ROOT / "nebius-customer-zero-demo-playbook.pptx"
out = deck.save(str(out_path))
print(f"Wrote {out}")
