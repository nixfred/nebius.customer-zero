"""
Nebius Customer Zero - Live Demo Playbook & Nebius Lexicon (v0.2)
Living Google Slides deck built with super-preso (10 x 5.625 in, brief register).
Update this script in place as the Customer Zero build progresses, re-run, and
re-upload to Google Slides via rclone to update the live deck in place.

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

# ── Nebius-inspired palette (deep obsidian + slate + electric lime + amber) ──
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
    "Nebius Customer Zero - Live Demo Playbook",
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
        "NEBIUS CUSTOMER ZERO  |  nebius.nixfred.com  |  LIVE DEMO PLAYBOOK (v0.3)",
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

s1.rect(0.65, 0.80, 4.65, 0.34, fill=C["bgDarkCard"], line=C["neon"], line_w=1)
s1.text(
    "LIVING PLAYBOOK  |  v0.3  |  SITE + GRAFANA LIVE",
    0.75, 0.82, 4.45, 0.30,
    size=9, font=BODY, bold=True, char_spacing=1.5, color=C["neon"], anchor="middle",
)

s1.text(
    "Nebius Customer Zero",
    0.65, 1.38, 8.7, 0.72,
    size=38, font=TITLE, bold=True, color=C["white"], anchor="middle",
)
s1.text(
    "3-Tier Hybrid AI Cloud on Managed Service for Kubernetes (MK8s) + H200 SXM",
    0.65, 2.14, 8.7, 0.48,
    size=17.5, font=BODY, color=C["cyanBright"], anchor="middle",
)
s1.text(
    "Presenter guide, Nebius AI Cloud vocabulary, FinOps guardrails, Product Feedback Log, and live runbook for Fred Nix (nebius.nixfred.com + grafana.nixfred.com).",
    0.65, 2.68, 8.5, 0.56,
    size=12.5, font=BODY, color=C["slate400"],
)

cover_tiles = [
    ("server", "PROJECT & SILICON", "NixNet (us-central1) | 1x -> 8x H200"),
    ("shield-halved", "LIVE SHOWPIECE + VAULT", "nebius.nixfred.com | 12 Infisical Keys"),
    ("circle-check", "STEPS 1-2 DONE ($0)", "Router + Grafana Live | Plan: 5 to add"),
]
for (x, w), (ic, lbl, val) in zip(cols(3, 0.65, 8.7, gap=0.25), cover_tiles):
    y, h = 3.62, 1.15
    s1.rect(x, y, w, h, fill=C["bgDarkCard"], line="1E293B", line_w=1)
    s1.icon(ic, x + 0.18, y + 0.22, 0.28, color=C["neon"])
    s1.text(lbl, x + 0.56, y + 0.18, w - 0.70, 0.24, size=9, font=BODY, bold=True, char_spacing=1.4, color=C["slate400"])
    s1.text(val, x + 0.56, y + 0.48, w - 0.70, 0.48, size=11, font=TITLE, bold=True, color=C["white"])

s1.text(
    "Updated Dec 12, 2026  |  Target: Monday 4pm EST (Jerrod Bogert)  |  Repo: nebius.customer-zero  |  Built with Larry:Prime",
    0.65, 5.18, 8.7, 0.28,
    size=9, font=BODY, color=C["slate400"],
)

s1.notes(
    "HOW TO USE THIS DECK (FOR FRED): This is your living v0.2 presenter playbook for Monday's 4pm EST call with Jerrod Bogert "
    "(Nebius US Solutions Architect role). We upgraded the narrative to the 3-Tier Hybrid AI Economics story and updated status to "
    "reflect that NixNet:Larry auth, whi Infisical vault backup (12 keys), make preflight, and make plan (5 to add) are all verified green. "
    "OPENER TALK TRACK: Frame yourself as 'Customer Zero' — an AI infrastructure architect who didn't just read Nebius marketing slides, "
    "you put your own $100 prepaid balance on Nebius AI Cloud, built a Terraform landing zone for MK8s on H200s, wired FinOps guardrails "
    "and observability on grafana.nixfred.com, and logged real Product Feedback from a first-time Customer's eyes. "
    "KEY POSITIONING: Use Nebius's exact phrasing ('AI-native, full-stack AI cloud') right out of the gate."
)


# =============================================================================
# SLIDE 2: HOW NEBIUS TALKS (THE LEXICON)
# =============================================================================
s2 = deck.add_slide(bg=C["bgLight"], anchor="lexicon")
chrome(s2, "Nebius Vocabulary", "How Nebius talks about the stack (exact terms)", 2)

terms = [
    ("cloud", "AI-Native / Full-Stack AI Cloud",
     "Purpose-built neocloud spanning custom racks, Quantum-2 InfiniBand, and managed AI services. Never call it 'just GPU rental'."),
    ("dharmachakra", "Managed Service for Kubernetes (MK8s)",
     "Official name for Nebius K8s; CLI namespace is `nebius mk8s`. Ships with pre-installed NVIDIA drivers, device plugin, and DRA."),
    ("microchip", "NVIDIA H200 NVLink (gpu-h200-sxm)",
     "Hopper SXM5 with 141 GB HBM3e per GPU. Presets: 1gpu-16vcpu-200gb (dev/demo) and 8gpu-128vcpu-1600gb (full HGX node)."),
    ("network-wired", "GPU Cluster + InfiniBand Fabric",
     "Logical group of 8-GPU nodes wired over 400 Gb/s Quantum-2 InfiniBand with GPUDirect RDMA (fabric `us-central1-a` for H200)."),
    ("book-open", "Nebius Solutions Library",
     "Official GitHub repo of Terraform + Helm blueprints for MK8s training, Soperator (Slurm on K8s), Ray, SkyPilot, and NCCL tests."),
    ("bolt", "Nebius Token Factory",
     "Managed inference platform (serverless pay-per-token + dedicated endpoints); pairs with MK8s when Customers want turnkey APIs."),
]

for (x, y, w, h), (ic, term, desc) in zip(grid(3, 2, 0.45, 1.15, 9.1, 3.92, gap_x=0.22, gap_y=0.20), terms):
    s2.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s2.rect(x, y, w, 0.06, fill=C["primary"])
    s2.icon(ic, x + 0.16, y + 0.18, 0.24, color=C["primary"])
    s2.text(term, x + 0.48, y + 0.14, w - 0.60, 0.44, size=10.5, font=TITLE, bold=True, color=C["ink"], anchor="top")
    s2.text(desc, x + 0.16, y + 0.62, w - 0.32, h - 0.72, size=9.8, font=BODY, color=C["slate700"])

s2.notes(
    "PRESENTER COACHING (VOCABULARY): Sounding native to Nebius instantly builds credibility with Jerrod, Hiring Managers, and enterprise Customers. "
    "1) Say 'Managed Service for Kubernetes' or 'MK8s', not 'EKS-like K8s'. Mention that MK8s bakes NVIDIA drivers, NFD, GFD, and optional DRA "
    "(Dynamic Resource Allocation + DRANet for RDMA) directly into the node group lifecycle. "
    "2) Say 'GPU Cluster' when you mean the InfiniBand-connected topology (`nebius_compute_v1_gpu_cluster`), NOT for a single 1-GPU VM. "
    "A single 1x H200 (`1gpu-16vcpu-200gb`) does NOT attach to InfiniBand; InfiniBand GPU Clusters require the 8x H200 HGX preset (`8gpu-128vcpu-1600gb`). "
    "3) Mention 'HBM3e (141 GB per GPU)' — that's why H200 is the sweet spot for 70B+ parameter inference and long-context workloads without sharding across 8 GPUs. "
    "4) Drop 'Solutions Library' (`github.com/nebius/nebius-solutions-library`) and 'Soperator' (Nebius's open-source Slurm-on-Kubernetes operator) when Customers ask about HPC."
)


# =============================================================================
# SLIDE 3: 3-TIER HYBRID AI ECONOMICS STORY
# =============================================================================
s3 = deck.add_slide(bg=C["bgLight"], anchor="story")
chrome(s3, "Customer Zero Thesis", "3-Tier Hybrid AI Economics for a data-sensitive Customer", 3)

tiers = [
    ("T0", "LOCAL AI BOX (ON-PREM)", C["slate700"], "F1F5F9", C["slate200"], [
        "Data-sensitive & PII prompts stay local on the Customer's own GPU (`hex`).",
        "Zero external egress; establishes baseline latency and local cost.",
        "Customer keeps full sovereignty over regulated workloads.",
    ]),
    ("T1", "NEBIUS TOKEN FACTORY", C["cyan"], C["blueBg"], C["blueBorder"], [
        "Architecture burst tier for spiky, non-sensitive traffic (OpenAI-compatible).",
        "Pay-per-token, $0 idle, zero VM cold-start wait.",
        "Note: skipped in today's $100 prepaid run (separate billing; logged in Feedback).",
    ]),
    ("T2", "DEDICATED MK8s ON H200s", C["primary"], C["greenBg"], C["greenBorder"], [
        "Terraform-built Nebius landing zone when sustained volume or KV-cache wins.",
        "1x H200 ($5.40/hr) scales to 8x H200 + Quantum-2 InfiniBand in 3 lines.",
        "Protected by $100 FinOps guardrails, auto-destroy timer, and Grafana telemetry.",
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
    "WHY THIS 3-TIER THESIS WINS $250K-$320K SA INTERVIEWS: Nebius doesn't just hire Terraform operators; they hire trusted advisors "
    "who help enterprise Customers decide WHEN to stay on-prem, WHEN to use serverless Token Factory, and WHEN to spin up dedicated MK8s H200 clusters. "
    "TALK TRACK: 'I'm onboarding a data-sensitive Customer onto Nebius AI Cloud. Sensitive prompts never leave their local box. Spiky non-sensitive "
    "traffic belongs on Token Factory where idle costs $0. Once sustained volume, custom models, or KV-cache control make dedicated silicon cheaper "
    "per token, our OpenTofu landing zone spins up MK8s on H200s in us-central1 with FinOps guardrails baked in.' "
    "HONEST NOTE ON TOKEN FACTORY: Because Token Factory uses separate billing from the $100 Nebius AI Cloud prepaid balance, we intentionally "
    "focused live provisioning on MK8s + H200 + Object Storage first — and captured that separate-billing friction in our Product Feedback Log."
)


# =============================================================================
# SLIDE 4: ARCHITECTURE DIAGRAM
# =============================================================================
s4 = deck.add_slide(bg=C["bgDark"], anchor="arch")
chrome(s4, "Infrastructure Blueprint", "Modular OpenTofu landing zone + observability", 4, dark=True)

s4.rect(0.45, 1.12, 9.1, 3.32, fill=C["bgDarkCard"], line="334155", line_w=1.2)
s4.text(
    "NEBIUS PROJECT: NixNet (us-central1)  |  nebius/nebius v0.6.96  |  Plan: 5 to add",
    0.62, 1.20, 8.7, 0.26,
    size=9.2, font=MONO, bold=True, color=C["neon"],
)

# Left: VPC
s4.rect(0.65, 1.58, 2.02, 2.68, fill="0F172A", line=C["cyanBright"], line_w=1.2)
s4.icon("network-wired", 0.78, 1.70, 0.22, color=C["cyanBright"])
s4.text("modules/vpc", 1.08, 1.68, 1.48, 0.26, size=10.5, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "nebius_vpc_v1_network",
    "nebius_vpc_v1_subnet",
    "Default private pools or CIDR",
    "Feeds subnet_id to MK8s + GPU",
], 0.76, 2.04, 1.80, 2.10, size=9.2, font=BODY, color=C["slate200"], bullet_color=C["cyanBright"], space_after=6)

s4.icon("arrow-right", 2.74, 2.82, 0.20, color=C["neon"])

# Center-left: MK8s
s4.rect(3.02, 1.58, 2.12, 2.68, fill="0F172A", line=C["neon"], line_w=1.2)
s4.icon("dharmachakra", 3.16, 1.70, 0.22, color=C["neon"])
s4.text("modules/mk8s", 3.46, 1.68, 1.58, 0.26, size=10.5, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "customer-zero-mk8s",
    "etcd_cluster_size = 1 (3 HA)",
    "Public API + optional allowlist",
    "Kubeconfig CLI + YAML outputs",
], 3.14, 2.04, 1.90, 2.10, size=9.2, font=BODY, color=C["slate200"], bullet_color=C["neon"], space_after=6)

s4.icon("arrow-right", 5.21, 2.82, 0.20, color=C["neon"])

# Center-right: GPU Node Group
s4.rect(5.49, 1.58, 2.15, 2.68, fill="0F172A", line="A855F7", line_w=1.2)
s4.icon("microchip", 5.63, 1.70, 0.22, color="C084FC")
s4.text("gpu-node-group", 5.93, 1.68, 1.60, 0.26, size=10.2, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "customer-zero-h200",
    "1x or 8x H200 SXM",
    "Optional InfiniBand GPU Cluster",
    "Optional Spot PricingPolicy cap",
], 5.61, 2.04, 1.92, 2.10, size=9.2, font=BODY, color=C["slate200"], bullet_color="C084FC", space_after=6)

# Right: Object Storage
s4.rect(7.78, 1.58, 1.60, 2.68, fill="0F172A", line=C["amber"], line_w=1.2)
s4.icon("database", 7.90, 1.70, 0.22, color=C["amber"])
s4.text("object-storage", 8.18, 1.68, 1.14, 0.26, size=9.0, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "nixnet-customer-zero-2026",
    "S3-compatible",
    "500 GiB cap",
    "Weights & logs",
], 7.88, 2.04, 1.40, 2.10, size=9.0, font=BODY, color=C["slate200"], bullet_color=C["amber"], space_after=6)

# Bottom strip: Demo Surface + Observability + Vault
s4.rect(0.45, 4.56, 9.1, 0.56, fill="0F172A", line=C["cyanBright"], line_w=1)
s4.icon("chart-line", 0.62, 4.72, 0.22, color=C["cyanBright"])
s4.text(
    "Demo Portal: nebius.nixfred.com   |   Observability: grafana.nixfred.com (Prometheus/Loki/Tempo)   |   Vault: whi Infisical (fleet-larry)",
    0.94, 4.66, 8.45, 0.36, size=9.5, font=BODY, bold=True, color=C["white"], anchor="middle",
)

s4.notes(
    "ARCHITECTURE TALKING POINTS: Walk left-to-right across the 4 verified modules in ~/nas/Projects/nebius.customer-zero. "
    "1) Our real read-only `make plan` against Nebius project `NixNet` (`us-central1`) returned `Plan: 5 to add, 0 to change, 0 to destroy`: "
    "VPC network, subnet, MK8s cluster (`customer-zero-mk8s`), 1x H200 GPU node group (`customer-zero-h200`), and S3 bucket (`nixnet-customer-zero-2026`). "
    "2) Point out the Nebius API detail that proves hands-on depth: `nebius_mk8s_v1_node_group.parent_id` is the MK8s Cluster ID, whereas VPC, "
    "MK8s cluster, GPU Cluster, Billing PricingPolicy, and Bucket all take the Nebius Project ID. "
    "3) Show the surrounding enterprise plumbing: secrets backed up in self-hosted Infisical on `whi` (12 keys SHA-256 verified), demo hub planned "
    "for `nebius.nixfred.com`, and live observability on `grafana.nixfred.com` (`graf.nixnet.dev`)."
)


# =============================================================================
# SLIDE 5: 1x H200 -> 8x H200 + INFINIBAND SCALE SWITCH
# =============================================================================
s5 = deck.add_slide(bg=C["bgLight"], anchor="scale")
chrome(s5, "Hardware Presets", "Start on 1x H200; flip to 8x H200 + InfiniBand in 3 lines", 5)

s5.rect(0.45, 1.18, 4.35, 3.82, fill=C["bgWhite"], line=C["greenBorder"], line_w=1.5, shadow=SHADOW)
s5.rect(0.45, 1.18, 4.35, 0.56, fill=C["primary"])
s5.icon("play", 0.62, 1.32, 0.24, color=C["white"])
s5.text("START HERE: 1x H200 SXM (Dev / Demo)", 0.96, 1.24, 3.70, 0.44, size=12, font=TITLE, bold=True, color=C["white"], anchor="middle")
s5.bullets([
    "Preset: 1gpu-16vcpu-200gb (141 GB HBM3e, 16 vCPU, 200 GB RAM)",
    "On-demand estimate: ~$5.40 / hr (~$10.80 for a 2h demo)",
    "enable_infiniband_gpu_cluster = false (precondition enforced)",
    "Ideal for cluster bring-up, single-GPU vLLM, and Customer walkthroughs",
], 0.65, 1.88, 3.95, 2.05, size=10.2, font=BODY, color=C["slate700"], bullet_color=C["primary"], space_after=8)
s5.rect(0.65, 4.02, 3.95, 0.80, fill=C["bgDark"])
s5.text(
    'gpu_preset = "1gpu-16vcpu-200gb"\ngpu_node_count = 1\nenable_infiniband_gpu_cluster = false',
    0.78, 4.10, 3.70, 0.66, size=8.5, font=MONO, color=C["neon"],
)

s5.rect(5.20, 1.18, 4.35, 3.82, fill=C["bgWhite"], line=C["blueBorder"], line_w=1.5, shadow=SHADOW)
s5.rect(5.20, 1.18, 4.35, 0.56, fill=C["cyan"])
s5.icon("rocket", 5.37, 1.32, 0.24, color=C["white"])
s5.text("SCALE UP: 8x H200 HGX + InfiniBand", 5.71, 1.24, 3.70, 0.44, size=12, font=TITLE, bold=True, color=C["white"], anchor="middle")
s5.bullets([
    "Preset: 8gpu-128vcpu-1600gb (1.1 TB HBM3e, 900 GB/s NVLink)",
    "On-demand estimate: ~$43.20 / hr (~2.3h burns $100 balance)",
    "Attaches nebius_compute_v1_gpu_cluster on fabric us-central1-a",
    "Quantum-2 400 Gb/s per GPU + GPUDirect RDMA for multi-node NCCL",
], 5.40, 1.88, 3.95, 2.05, size=10.2, font=BODY, color=C["slate700"], bullet_color=C["cyan"], space_after=8)
s5.rect(5.40, 4.02, 3.95, 0.80, fill=C["bgDark"])
s5.text(
    'gpu_preset = "8gpu-128vcpu-1600gb"\ngpu_node_count = 2\nenable_infiniband_gpu_cluster = true',
    5.53, 4.10, 3.70, 0.66, size=8.5, font=MONO, color=C["cyanBright"],
)

s5.notes(
    "HOW TO PRESENT THE SCALE SWITCH: Emphasize that the exact same Terraform repo scales from a $5.40/hr single-GPU validation "
    "node to a full multi-node HGX H200 + Quantum-2 InfiniBand training cluster with a 3-line edit in `terraform.tfvars`. "
    "Mention the built-in Terraform lifecycle precondition in `modules/gpu-node-group/main.tf`: if someone accidentally turns on "
    "`enable_infiniband_gpu_cluster = true` while still on `1gpu-16vcpu-200gb`, OpenTofu catches it immediately before hitting the API. "
    "TECHNICAL DETAIL TO DROP: Inside an 8x H200 node, GPUs talk over 4th-gen NVLink/NVSwitch at 900 GB/s per GPU; across nodes, "
    "ConnectX-7 adapters deliver 400 Gb/s per GPU over Quantum-2 InfiniBand with GPUDirect RDMA (zero CPU bounce). "
    "BUDGET REMINDER: Call out that 1x H200 gives over 18 hours of runway on a $100 prepaid balance, while 8x H200 burns $100 in ~2.3 hours."
)


# =============================================================================
# SLIDE 6: PREEMPTIBLE (SPOT) + PRICING POLICY GOTCHA
# =============================================================================
s6 = deck.add_slide(bg=C["bgLight"], anchor="spot")
chrome(s6, "Pricing Controls", "Preemptible H200s + Pricing Policy (and the live gotcha)", 6)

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
    s6.rect(x, y, w, h, fill=bg, line=bdr, line_w=1.2, shadow=SHADOW)
    s6.icon(ic, x + 0.18, y + 0.20, 0.26, color=col)
    s6.text(title, x + 0.54, y + 0.16, w - 0.68, 0.34, size=11, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s6.text(desc, x + 0.18, y + 0.62, w - 0.36, 1.25, size=10, font=BODY, color=C["slate700"])

s6.rect(0.45, 3.38, 9.1, 1.66, fill=C["amberBg"], line=C["amberBorder"], line_w=1.5)
s6.icon("triangle-exclamation", 0.65, 3.56, 0.34, color=C["amber"])
s6.text(
    "LIVE NEBIUS GOTCHA: PRICING POLICY MUTABILITY LOCK",
    1.12, 3.52, 8.2, 0.32,
    size=12.5, font=TITLE, bold=True, color="92400E", anchor="middle",
)
s6.bullets([
    "Nebius `nebius_billing_v1_pricing_policy` CANNOT be modified or deleted while `status.running_vm_count > 0` (FAILED_PRECONDITION).",
    "To edit `gpu_preemptible_max_price_usd` or drop a spot policy: scale `gpu_node_count = 0` or destroy the GPU node group first.",
    "Max price MUST be a 3-decimal USD string (e.g., \"2.500\"); validated at plan time in `modules/gpu-node-group`.",
], 1.12, 3.90, 8.2, 1.06, size=9.6, font=BODY, color="78350F", bullet_color=C["amber"], space_after=4)

s6.notes(
    "WHY THIS SLIDE MATTERS: Knowing this gotcha ahead of time saves you from an awkward `FAILED_PRECONDITION` error during a live demo "
    "AND proves to Nebius engineers that you actually read their v1 Billing API schema. "
    "EXPLAINING SPOT TO CUSTOMERS: Nebius's provider v0.6.96 separates `on_demand`, `follows_spot_price`, and `spot_pricing_policy` cleanly "
    "(mutually exclusive fields on `nebius_mk8s_v1_node_group.template`). When you supply a max price, our module automatically provisions "
    "`nebius_billing_v1_pricing_policy` and wires its ID into the node group. If spot price rises above your cap, Nebius preempts cleanly "
    "instead of blowing your budget: ideal for fault-tolerant training with Kueue or torch-elastic, while keeping on-demand for live demos. "
    "Our cost-guard script automatically uses your `gpu_preemptible_max_price_usd` as the worst-case ceiling in `make plan` and `make apply`."
)


# =============================================================================
# SLIDE 7: FINOPS GUARDRAILS ($100 PREPAID PROTECTION)
# =============================================================================
s7 = deck.add_slide(bg=C["bgDark"], anchor="finops")
chrome(s7, "FinOps Engineering", "4-layer cost guardrail protecting Fred's $100 balance", 7, dark=True)

layers = [
    ("calculator", "1. Cost Estimate + Anti-Bypass", C["neon"], [
        "`make plan` prints hourly & 24h GPU cost from `pricing.json` first.",
        "Blocks `TF_VAR_gpu_*`, `-var`/`-var-file`, and `*.auto.tfvars*`.",
        "Uses `gpu_autoscaling.max_node_count` when autoscaling is set.",
    ]),
    ("clipboard-check", "2. Mandatory Preflight + Vault", C["cyanBright"], [
        "`make apply` runs `make preflight` BEFORE any tofu command.",
        "Checks 3-var SA auth (`chmod 600`), tfvars, git hygiene + S3 warn.",
        "All 12 Nebius keys backed up in `whi` Infisical (`fleet-larry`).",
    ]),
    ("hand", "3. Hard HOURS + BUDGET_USD Cap", "F59E0B", [
        "`make apply` REFUSES if `HOURS=<n>` is missing or <= 0.",
        "REFUSES before tofu runs if `hourly * HOURS > BUDGET_USD` ($100).",
        "Blocks 1x H200 x 20h ($108) or 8x H200 x 3h ($129.60) cold.",
    ]),
    ("clock", "4. Failure-Safe Auto-Destroy", "C084FC", [
        "Schedules `nebius-customer-zero-autodestroy.timer` via `systemd-run`.",
        "Auth paths written to `~/.nebius/customer-zero-autodestroy.env` (600).",
        "Failed apply with non-empty state STILL arms timer + exits non-zero.",
    ]),
]

for (x, y, w, h), (ic, heading, col, pts) in zip(grid(2, 2, 0.45, 1.12, 9.1, 3.44, gap_x=0.24, gap_y=0.18), layers):
    s7.rect(x, y, w, h, fill=C["bgDarkCard"], line="334155", line_w=1)
    s7.rect(x, y, 0.08, h, fill=col)
    s7.icon(ic, x + 0.22, y + 0.14, 0.24, color=col)
    s7.text(heading, x + 0.56, y + 0.12, w - 0.70, 0.30, size=11.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s7.bullets(pts, x + 0.22, y + 0.46, w - 0.36, h - 0.54, size=9.2, font=BODY, color=C["slate200"], bullet_color=col, space_after=4)

s7.rect(0.45, 4.68, 9.1, 0.44, fill="451A03", line=C["amber"], line_w=1)
s7.icon("circle-info", 0.60, 4.78, 0.22, color="FBBF24")
s7.text(
    "Honest caveat: Nebius budget alerts only email, and systemd-run timers reset on reboot. Always run `make destroy` when done.",
    0.92, 4.73, 8.5, 0.34, size=9.5, font=BODY, bold=True, color="FEF3C7", anchor="middle",
)

s7.notes(
    "WHY ENTERPRISE CUSTOMERS LOVE THIS SLIDE: GPU sprawl is the #1 objection from CFOs and platform leads adopting AI clouds. "
    "Walk through how you solved it in bash + OpenTofu before spending dollar #1: "
    "1) Nobody can sneak an 8x H200 node past the estimator via `TF_VAR_gpu_preset`, `-var`, or `*.auto.tfvars`. "
    "2) You literally cannot run `make apply` without declaring `HOURS=<n>`, and if a partial apply fails halfway through after "
    "creating a node group, `guarded-apply` checks `tofu state list`, prints a loud warning, still schedules the auto-destroy timer, "
    "and returns apply's non-zero exit code. "
    "3) Be brutally honest about the caveat: Nebius Console budget alerts only send email (they don't auto-stop GPUs), and transient "
    "`systemd-run --user` timers survive SSH disconnect (`Linger=yes`) but do NOT survive a host reboot. That honesty builds instant trust."
)


# =============================================================================
# SLIDE 8: LIVE DEMO RUNBOOK (COMMANDS & PACING)
# =============================================================================
s8 = deck.add_slide(bg=C["bgLight"], anchor="runbook")
chrome(s8, "Stage Execution", "Live demo runbook: 5 commands from zero to teardown", 8)

steps = [
    ("1", "Source Auth + Preflight", "source ~/.nebius/nixnet-larry.env; make preflight",
     "Loads 3-var SA creds (and s3-access-key.env). Verifies chmod 600, tfvars, and clean git."),
    ("2", "Estimate & Plan", "make plan",
     "Prints GPU hourly/daily cost ($5.40/hr for 1x H200) and verifies `Plan: 5 to add`."),
    ("3", "Budget-Capped Apply", "make apply HOURS=2",
     "Verifies $10.80 <= $100, runs preflight, provisions VPC + MK8s + H200 + Bucket, arms 2h timer."),
    ("4", "Connect & Observe", 'eval "$(make kubeconfig)" && kubectl get nodes',
     "Shows live H200 node, `make status` timer countdown, and `grafana.nixfred.com` telemetry."),
    ("5", "Clean Teardown", "make destroy",
     "Tears down all cloud resources and automatically cancels `nebius-customer-zero-autodestroy.timer`."),
]

for (y, h), (num, lbl, cmd, desc) in zip(rows(5, 1.15, 3.92, gap=0.10), steps):
    x, w = 0.45, 9.1
    s8.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s8.rect(x, y, 0.52, h, fill=C["primary"])
    s8.text(num, x, y + 0.14, 0.52, 0.42, size=16, font=TITLE, bold=True, color=C["white"], align="center", anchor="middle")
    s8.text(lbl, x + 0.64, y + 0.08, 1.80, 0.54, size=10.5, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s8.rect(x + 2.48, y + 0.12, 3.54, 0.46, fill=C["bgDark"])
    s8.text(cmd, x + 2.55, y + 0.16, 3.40, 0.38, size=8.0, font=MONO, color=C["neon"], anchor="middle")
    s8.text(desc, x + 6.12, y + 0.08, 2.86, 0.54, size=9.2, font=BODY, color=C["slate700"], anchor="middle")

s8.notes(
    "STAGE EXECUTION CHECKLIST FOR FRED: "
    "Before you share your screen: run `set -a; source ~/.nebius/nixnet-larry.env; source ~/.nebius/s3-access-key.env; set +a`. "
    "Never `cat` `~/.nebius/s3-access-key.env` or `~/.nebius/nixnet-larry.pem` on screen! If you want to show credentials are locked down, "
    "run `make preflight`: it prints `OK: S3 credentials file verified (dir 700, file 600, 4 var names present)` with ZERO secret values shown. "
    "TIMING TIP FOR MONDAY 4PM EST: MK8s control plane + GPU node boot takes several minutes. For a 30-min discovery call with Jerrod, "
    "run `make apply HOURS=2` 15 minutes before 4pm EST so the H200 node is warm, then on the call show `make preflight`, `make cost-estimate`, "
    "`make status` (live auto-destroy countdown), `kubectl get nodes`, `grafana.nixfred.com`, and `make destroy` at the end. "
    f"For a longer technical deep-dive, run `make apply HOURS=2` live and walk Slides {deck.ref('arch')}-{deck.ref('feedback')} while nodes boot."
)


# =============================================================================
# SLIDE 9: CUSTOMER ZERO PRODUCT FEEDBACK LOG (NEW IN v0.2!)
# =============================================================================
s9 = deck.add_slide(bg=C["bgLight"], anchor="feedback")
chrome(s9, "Closing the Loop to Product", "Customer Zero Product Feedback Log (real Day-1 findings)", 9)

findings = [
    ("F1", "OpenTofu Registry Gap", C["cyan"],
     "`source = \"nebius/nebius\"` fails under OpenTofu (`registry.opentofu.org` has no mirror). Fix: publish to OpenTofu Registry or document `registry.terraform.io/nebius/nebius` prominently in Terraform docs."),
    ("F2", "PricingPolicy Mutability Trap", C["amber"],
     "`nebius_billing_v1_pricing_policy` throws `FAILED_PRECONDITION` if edited or deleted while `running_vm_count > 0`. Fix: surface a plan-time warning or support atomic policy rotation on node groups."),
    ("F3", "No Native PoC Spend Cap / Auto-TTL", C["red"],
     "Prepaid/PoC Customers only get email budget alerts, not an auto-stop TTL on MK8s GPU node groups. Fix: add optional `ttl` or budget-stop policy on GPU node groups so PoCs cannot accidentally burn overnight."),
    ("F4", "Token Factory Billing + CLI Packaging", C["primary"],
     "Separate billing boundary between AI Cloud prepaid balance and Token Factory adds PoC friction; also `nebius` CLI lacks native Debian/Arch packages for headless IaC boxes."),
]

for (x, y, w, h), (fid, title, col, desc) in zip(grid(2, 2, 0.45, 1.18, 9.1, 3.82, gap_x=0.24, gap_y=0.22), findings):
    s9.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s9.rect(x, y, 0.08, h, fill=col)
    s9.rect(x + 0.20, y + 0.16, 0.46, 0.30, fill=col)
    s9.text(fid, x + 0.20, y + 0.17, 0.46, 0.28, size=10, font=TITLE, bold=True, color=C["white"], align="center", anchor="middle")
    s9.text(title, x + 0.76, y + 0.15, w - 0.90, 0.34, size=11.5, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s9.text(desc, x + 0.20, y + 0.58, w - 0.36, h - 0.68, size=9.8, font=BODY, color=C["slate700"])

s9.notes(
    "THIS IS YOUR SECRET WEAPON WITH JERROD: Jerrod specifically mentioned closing the feedback loop back to Product. "
    "Almost every candidate says 'I love giving product feedback.' You actually brought 4 real, concrete, reproducible Day-1 findings "
    "from building on Nebius AI Cloud yourself — each framed constructively with 'Here is what a first-time Customer hits + here is the fix.' "
    "DELIVERY TONE: Keep it 100% constructive and partner-like, NEVER complainy. Say: 'None of these blocked me — we engineered clean "
    "workarounds for all four in an afternoon — but every one of them is a friction point I'd feed straight back to Nebius Product so "
    "the next 500 enterprise Customers don't trip on them.' Jerrod will forward this slide straight to the Hiring Manager. "
    "As we run our first live `make apply HOURS=2` and deploy vLLM this weekend, we will append any Day-2 findings here too."
)


# =============================================================================
# SLIDE 10: HANDLING HARD CUSTOMER QUESTIONS
# =============================================================================
s10 = deck.add_slide(bg=C["bgLight"], anchor="qa")
chrome(s10, "Objection Handling", "Hard Customer questions (and Nebius-native answers)", 10)

qas = [
    ("Why Nebius instead of AWS/Azure/GCP?",
     "Nebius is an AI-native neocloud: custom-engineered H200/B200 clusters with non-blocking 400 Gb/s Quantum-2 InfiniBand, "
     "pre-baked MK8s GPU drivers/DRA, and transparent pricing without general-purpose hyperscaler overhead or long capacity queues."),
    ("How do you stop engineers from burning $50K overnight?",
     "Show our 4-layer guardrail: mandatory `HOURS=<n>` + `BUDGET_USD` cap, blocked CLI/env overrides, 500 GiB bucket cap, "
     "failure-safe auto-destroy timer, plus Nebius Console billing alerts and `nebius_billing_v1_pricing_policy` spot ceilings."),
    ("What if our ML team wants Slurm or Ray, not raw K8s?",
     "Nebius MK8s is the common substrate: the Nebius Solutions Library ships production blueprints for Soperator (Slurm on K8s), "
     "Ray/Anyscale, SkyPilot, and Kueue, plus Nebius Token Factory for turnkey serverless or dedicated model inference."),
    ("How do we move from 1-GPU PoC to multi-node training?",
     "Zero re-architecture: keep the same VPC, MK8s control plane, and S3 Object Storage bucket; flip 3 lines in `terraform.tfvars` "
     "to `8gpu-128vcpu-1600gb` + `enable_infiniband_gpu_cluster = true` (`us-central1-a`) and validate fabric with NCCL tests."),
]

for (x, y, w, h), (q, a) in zip(grid(2, 2, 0.45, 1.18, 9.1, 3.82, gap_x=0.24, gap_y=0.22), qas):
    s10.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s10.rect(x, y, w, 0.50, fill=C["bgDark"])
    s10.icon("circle-question", x + 0.16, y + 0.13, 0.24, color=C["neon"])
    s10.text(q, x + 0.48, y + 0.08, w - 0.60, 0.36, size=10.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s10.text(a, x + 0.18, y + 0.62, w - 0.36, h - 0.72, size=10, font=BODY, color=C["slate700"])

s10.notes(
    "Q&A COACHING FOR FRED: Keep answers concrete and anchored to what you actually built. "
    "If someone asks 'Is the Nebius Terraform provider mature?': Yes, `registry.terraform.io/nebius/nebius` v0.6.96 ships full v1 resources "
    "for VPC, MK8s, Compute GPU Clusters, Billing Pricing Policies, and Object Storage, and our real `make plan` validated `5 to add` cleanly. "
    "If someone asks about InfiniBand fabrics in `us-central1`: mention `us-central1-a` is the H200 NVLink fabric (`us-central1-b` is B200), "
    "and always confirm active fabric quota in the `NixNet` project before provisioning multi-node 8x H200. "
    "If someone asks about security and secrets: point to `make preflight` (chmod 600 keys outside the repo, git tracked-secret checks, "
    "all 12 keys backed up in self-hosted Infisical on `whi`, and zero key contents ever written into systemd unit env files)."
)


# =============================================================================
# SLIDE 11: LIVING BUILD TRACKER & MONDAY COUNTDOWN
# =============================================================================
s11 = deck.add_slide(bg=C["bgLight"], anchor="last")
chrome(s11, "Living Build Log", "Status today (green for live apply) and Monday countdown", 11)

s11.rect(0.45, 1.18, 4.38, 3.82, fill=C["greenBg"], line=C["greenBorder"], line_w=1.5, shadow=SHADOW)
s11.icon("circle-check", 0.65, 1.34, 0.28, color=C["primary"])
s11.text("VERIFIED GREEN TODAY (v0.3 — $0 SPENT)", 1.04, 1.30, 3.65, 0.38, size=11, font=TITLE, bold=True, color="065F46", anchor="middle")
s11.bullets([
    "https://nebius.nixfred.com LIVE (coupled fabric + F3 reboot sim)",
    "Both PRIVATE repos synced (Forgejo + GitHub) with 3 SVG graphics",
    "3-tier Bun/TS router live as systemd service (PII hard-lock verified)",
    "Alloy scraping /metrics -> live Grafana dashboard (nebius-customer-zero)",
    "k8s/vllm-h200.yaml ready; 12 keys SHA-256 verified in whi Infisical",
    "make preflight + make plan PASSED (5 to add; stale-plan guard added)",
], 0.65, 1.82, 3.98, 3.00, size=9.6, font=BODY, color=C["slate700"], bullet_color=C["primary"], space_after=7)

s11.rect(5.17, 1.18, 4.38, 3.82, fill=C["bgWhite"], line=C["blueBorder"], line_w=1.5, shadow=SHADOW)
s11.icon("forward-step", 5.37, 1.34, 0.28, color=C["cyan"])
s11.text("STEPS 3-5 TO MONDAY 4PM EST", 5.76, 1.30, 3.65, 0.38, size=11.5, font=TITLE, bold=True, color=C["ink"], anchor="middle")
s11.bullets([
    "Step 3 (~$4-$10.80, needs Fred's GO): `make apply HOURS=2` on 1x H200",
    "Deploy `k8s/vllm-h200.yaml` on 141 GB HBM3e + test S3 bucket pull",
    "Watch live Tier 2 H200 traffic + tok/s hit Grafana, then `make destroy`",
    "Step 4 ($0): Fold real H200 screenshots + Day-2 Feedback into v0.4",
    "Step 5 (~$5.40, Mon 3:45pm): Optional warm-up for Jerrod's 4pm call",
    "Total target weekend + Monday burn: ~$10-$15 of $100 prepaid cap",
], 5.37, 1.82, 3.98, 3.00, size=9.6, font=BODY, color=C["slate700"], bullet_color=C["cyan"], space_after=7)

s11.notes(
    "LIVING DECK WORKFLOW: Every time we ship a milestone this weekend (nebius.nixfred.com live, Grafana panel streaming, first real "
    "`make apply HOURS=2` on 1x H200, vLLM tokens/sec proof), tell Larry to update the preso. We edit `docs/demo_playbook_deck.py` in place, "
    "run super-preso lint + QA contact sheet, and upload via `rclone copyto ... --drive-import-formats pptx` to the EXACT same Google Drive "
    "path (`gdrive:Nebius/Nebius-Customer-Zero-Demo-Playbook.pptx`) so your Google Slides URL never changes. "
    "TOKEN FACTORY NOTE: Intentionally skipped for now because of separate billing; if you decide to add a Token Factory key later, "
    "Tier 1 lights up immediately in the router without touching the Terraform stack. "
    "KEY REMINDER: Never run apply/destroy without your explicit go; `make plan` is already verified green (`5 to add, 0 to change, 0 to destroy`)."
)

out_path = Path(__file__).resolve().parent / "nebius-customer-zero-demo-playbook.pptx"
out = deck.save(str(out_path))
print(f"Wrote {out}")
