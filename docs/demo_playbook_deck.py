"""
Nebius Customer Zero — Live Demo Playbook & Nebius Lexicon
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
    primary="16A34A",      # Nebius-inspired emerald/lime green accent (WCAG AA on light)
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
        "NEBIUS CUSTOMER ZERO  |  LIVE DEMO PLAYBOOK (v0.1)",
        0.45, 5.28, 7.2, 0.25,
        size=8, font=BODY, bold=True, char_spacing=1.5, color=foot_c,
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

s1.rect(0.65, 0.85, 3.15, 0.34, fill=C["bgDarkCard"], line=C["neon"], line_w=1)
s1.text(
    "LIVING BUILD PLAYBOOK  |  v0.1",
    0.75, 0.87, 2.95, 0.30,
    size=9.5, font=BODY, bold=True, char_spacing=2, color=C["neon"], anchor="middle",
)

s1.text(
    "Nebius Customer Zero",
    0.65, 1.42, 8.7, 0.72,
    size=38, font=TITLE, bold=True, color=C["white"], anchor="middle",
)
s1.text(
    "Managed Service for Kubernetes (MK8s) on NVIDIA H200 SXM",
    0.65, 2.18, 8.7, 0.48,
    size=19, font=BODY, color=C["cyanBright"], anchor="middle",
)
s1.text(
    "Presenter guide, Nebius AI Cloud vocabulary, architecture, FinOps guardrails, and live runbook for Fred Nix.",
    0.65, 2.74, 8.4, 0.50,
    size=13, font=BODY, color=C["slate400"],
)

# Bottom 3 metadata tiles on cover
cover_tiles = [
    ("server", "REGION & HARDWARE", "us-central1  |  1x -> 8x H200 SXM"),
    ("shield-halved", "FINOPS GUARDRAILS", "$100 Prepaid Cap + Auto-Destroy"),
    ("code-branch", "INFRASTRUCTURE AS CODE", "OpenTofu + nebius/nebius v0.6.96"),
]
for (x, w), (ic, lbl, val) in zip(cols(3, 0.65, 8.7, gap=0.25), cover_tiles):
    y, h = 3.65, 1.15
    s1.rect(x, y, w, h, fill=C["bgDarkCard"], line="1E293B", line_w=1)
    s1.icon(ic, x + 0.18, y + 0.22, 0.28, color=C["neon"])
    s1.text(lbl, x + 0.56, y + 0.18, w - 0.70, 0.24, size=9, font=BODY, bold=True, char_spacing=1.5, color=C["slate400"])
    s1.text(val, x + 0.56, y + 0.48, w - 0.70, 0.48, size=11.5, font=TITLE, bold=True, color=C["white"])

s1.text(
    "Updated Dec 12, 2026  |  Repo: nebius.customer-zero (local main @ 1933a87)  |  Built with Larry:Prime",
    0.65, 5.18, 8.7, 0.28,
    size=9, font=BODY, color=C["slate400"],
)

s1.notes(
    "HOW TO USE THIS DECK (FOR FRED): This is your living presenter playbook for the Nebius Customer Zero demo. "
    "Every time we add a layer to the build (first live apply, vLLM inference, NCCL InfiniBand benchmark, Soperator/Ray), "
    "Larry updates this script and pushes straight back to the same Google Slides URL so your notes never go stale. "
    "OPENER TALK TRACK: Frame yourself as 'Customer Zero' — an AI infrastructure architect who doesn't just read Nebius "
    "marketing slides, you actually provision H200 SXM clusters with Terraform/OpenTofu, put real FinOps guardrails in front "
    "of your own prepaid $100 balance, and prove the full lifecycle from zero to kubectl get nodes to clean destroy. "
    "KEY POSITIONING: Nebius calls itself an 'AI-native, full-stack AI cloud' (purpose-built neocloud from custom racks to "
    "managed services). Lead with that framing immediately so Nebius engineers and enterprise Customers hear their own language."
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
    "PRESENTER COACHING (VOCABULARY): Sounding native to Nebius instantly builds credibility with both Nebius SEs and enterprise Customers. "
    "1) Say 'Managed Service for Kubernetes' or 'MK8s', not 'EKS-like K8s'. Mention that MK8s bakes NVIDIA drivers, NFD, GFD, and optional DRA "
    "(Dynamic Resource Allocation + DRANet for RDMA) right into the node group lifecycle. "
    "2) Say 'GPU Cluster' when you mean the InfiniBand-connected topology (`nebius_compute_v1_gpu_cluster`), NOT for a single 1-GPU VM. "
    "A single 1x H200 (`1gpu-16vcpu-200gb`) does NOT attach to InfiniBand; InfiniBand GPU Clusters require the 8x H200 HGX preset (`8gpu-128vcpu-1600gb`). "
    "3) Mention 'HBM3e (141 GB per GPU)' — that's why H200 is the sweet spot for 70B+ parameter inference and long-context workloads without sharding across 8 GPUs. "
    "4) Drop 'Solutions Library' (`github.com/nebius/nebius-solutions-library`) and 'Soperator' (Nebius's open-source Slurm-on-Kubernetes operator) when Customers ask about HPC or training."
)


# =============================================================================
# SLIDE 3: THE CUSTOMER ZERO STORY ARC
# =============================================================================
s3 = deck.add_slide(bg=C["bgLight"], anchor="story")
chrome(s3, "Presentation Arc", "The 3-Act Customer Zero story", 3)

acts = [
    ("01", "PROVISION WITH GUARDRAILS", C["cyan"], C["blueBg"], C["blueBorder"], [
        "Open with discipline: show `make preflight` + cost estimate BEFORE touching the cloud.",
        "Prove you respect Customer budgets: $100 cap, mandatory HOURS=2, zero secrets in git.",
        "Run `make apply HOURS=2` using official `nebius/nebius` Terraform provider.",
    ]),
    ("02", "PROVE REAL H200 SILICON", C["primary"], C["greenBg"], C["greenBorder"], [
        "Pull credentials cleanly via `nebius mk8s cluster get-credentials --external`.",
        "Show live H200 node (`kubectl get nodes`, GPU allocatable, 141 GB HBM3e).",
        "Explain the 3-line tfvars flip from 1x H200 dev node to 8x H200 + Quantum-2 InfiniBand.",
    ]),
    ("03", "TEAR DOWN & SLEEP EASY", C["amber"], C["amberBg"], C["amberBorder"], [
        "Show `make status` countdown: host-side `systemd-run` auto-destroy safety net.",
        "Run `make destroy` live (also cancels the timer) so billing stops to the minute.",
        "Close on enterprise readiness: repeatable IaC, S3 artifact bucket, zero orphan GPUs.",
    ]),
]

for (x, w), (num, heading, col, bg, bdr, pts) in zip(cols(3, 0.45, 9.1, gap=0.22), acts):
    y, h = 1.22, 3.78
    s3.rect(x, y, w, h, fill=C["bgWhite"], line=bdr, line_w=1.2, shadow=SHADOW)
    s3.rect(x, y, w, 0.72, fill=bg)
    s3.text(num, x + 0.16, y + 0.12, 0.60, 0.48, size=22, font=TITLE, bold=True, color=col, anchor="middle")
    s3.text(heading, x + 0.78, y + 0.14, w - 0.92, 0.46, size=11, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s3.bullets(pts, x + 0.18, y + 0.90, w - 0.36, h - 1.04, size=10.5, font=BODY, color=C["slate700"], bullet_color=col, space_after=10)

s3.notes(
    "HOW TO PACE THE DEMO (15-20 MIN TOTAL): Don't jump straight into `kubectl` — enterprise buyers have all seen a toy GPU pod. "
    "What wins rooms is showing operational maturity BEFORE the first GPU spins up. "
    "Act 1 (5 min): Spend two minutes on `make preflight` and `make plan`'s cost estimate. Call out the $100 prepaid balance explicitly: "
    "'I treat my own $100 the way I treat a Customer's $100K GPU budget.' That line lands every single time. "
    "Act 2 (8 min): Once the cluster is up (note: pre-provision before a short live call if you don't want to wait 5-8 min for node boot, "
    "and show `make plan` + `make status` live!), run `kubectl get nodes` and show the H200 GPU + S3 bucket integration. "
    "Act 3 (3 min): Show `make status` (the live auto-destroy countdown) and explain how a failed partial apply STILL arms the destroy timer. "
    "Then run `make destroy` or show how clean teardown works."
)


# =============================================================================
# SLIDE 4: ARCHITECTURE DIAGRAM
# =============================================================================
s4 = deck.add_slide(bg=C["bgDark"], anchor="arch")
chrome(s4, "Infrastructure Blueprint", "Modular OpenTofu architecture in us-central1", 4, dark=True)

# Top bar: Nebius Project container
s4.rect(0.45, 1.12, 9.1, 3.88, fill=C["bgDarkCard"], line="334155", line_w=1.2)
s4.text(
    "NEBIUS PROJECT: default-project-us-central1  (Provider: registry.terraform.io/nebius/nebius ~> 0.6.96)",
    0.62, 1.20, 8.7, 0.28,
    size=9.5, font=MONO, bold=True, color=C["neon"],
)

# 4 module boxes arranged cleanly
# Left: VPC
s4.rect(0.65, 1.62, 2.05, 3.15, fill="0F172A", line=C["cyanBright"], line_w=1.2)
s4.icon("network-wired", 0.80, 1.76, 0.24, color=C["cyanBright"])
s4.text("modules/vpc", 1.12, 1.74, 1.48, 0.28, size=11, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "nebius_vpc_v1_network",
    "nebius_vpc_v1_subnet",
    "Default private pools or custom CIDR",
    "Feeds subnet_id to MK8s + GPU nodes",
], 0.78, 2.15, 1.80, 2.45, size=9.5, font=BODY, color=C["slate200"], bullet_color=C["cyanBright"], space_after=8)

# Arrow 1
s4.icon("arrow-right", 2.77, 3.05, 0.22, color=C["neon"])

# Center-left: MK8s
s4.rect(3.06, 1.62, 2.15, 3.15, fill="0F172A", line=C["neon"], line_w=1.2)
s4.icon("dharmachakra", 3.21, 1.76, 0.24, color=C["neon"])
s4.text("modules/mk8s", 3.53, 1.74, 1.58, 0.28, size=11, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "nebius_mk8s_v1_cluster",
    "etcd_cluster_size = 1 (3 for HA)",
    "Public API + optional CIDR allowlist",
    "Outputs kubeconfig CLI + YAML",
], 3.19, 2.15, 1.90, 2.45, size=9.5, font=BODY, color=C["slate200"], bullet_color=C["neon"], space_after=8)

# Arrow 2
s4.icon("arrow-right", 5.28, 3.05, 0.22, color=C["neon"])

# Center-right: GPU Node Group
s4.rect(5.57, 1.62, 2.15, 3.15, fill="0F172A", line="A855F7", line_w=1.2)
s4.icon("microchip", 5.72, 1.76, 0.24, color="C084FC")
s4.text("gpu-node-group", 6.04, 1.74, 1.58, 0.28, size=10.5, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "mk8s_v1_node_group",
    "1x or 8x H200 SXM",
    "Optional InfiniBand GPU Cluster",
    "Optional Spot PricingPolicy cap",
], 5.70, 2.15, 1.92, 2.45, size=9.3, font=BODY, color=C["slate200"], bullet_color="C084FC", space_after=8)

# Right: Object Storage
s4.rect(7.85, 1.62, 1.52, 3.15, fill="0F172A", line=C["amber"], line_w=1.2)
s4.icon("database", 7.98, 1.76, 0.22, color=C["amber"])
s4.text("object-storage", 8.26, 1.74, 1.06, 0.28, size=9.2, font=MONO, bold=True, color=C["white"])
s4.bullets([
    "storage_v1_bucket",
    "S3-compatible",
    "500 GiB budget cap",
    "Weights & artifacts",
], 7.96, 2.15, 1.32, 2.45, size=9.2, font=BODY, color=C["slate200"], bullet_color=C["amber"], space_after=8)

s4.notes(
    "ARCHITECTURE TALKING POINTS: Walk left-to-right across the 4 modules in ~/nas/Projects/nebius.customer-zero. "
    "1) Point out the clean separation of concerns: VPC/subnet, MK8s control plane, H200 GPU node group, and S3-compatible Object Storage "
    "are all independent Terraform modules using the official `registry.terraform.io/nebius/nebius` v0.6.96 provider (note: fully qualified "
    "source works cleanly in BOTH OpenTofu and HashiCorp Terraform!). "
    "2) Call out a Nebius-specific detail that proves you know the platform: `nebius_mk8s_v1_node_group.parent_id` is the MK8s Cluster ID, "
    "whereas VPC, MK8s cluster, GPU Cluster, Billing PricingPolicy, and Bucket all take the Nebius Project ID (`default-project-us-central1`). "
    "3) Object Storage uses `max_size_bytes = 500 GiB` by default as a built-in storage budget guard, and exposes the standard S3 endpoint "
    "`https://storage.us-central1.nebius.cloud:443`."
)


# =============================================================================
# SLIDE 5: 1x H200 -> 8x H200 + INFINIBAND SCALE SWITCH
# =============================================================================
s5 = deck.add_slide(bg=C["bgLight"], anchor="scale")
chrome(s5, "Hardware Presets", "Start on 1x H200; flip to 8x H200 + InfiniBand in 3 lines", 5)

# Left card: 1x H200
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

# Right card: 8x H200 + InfiniBand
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
    "BUDGET REMINDER: Call out that 1x H200 gives you over 18 hours of runway on a $100 prepaid balance, while 8x H200 burns $100 in ~2.3 hours."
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

# Prominent gotcha callout at bottom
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
    ("clipboard-check", "2. Mandatory Preflight Gate", C["cyanBright"], [
        "`make apply` runs `make preflight` BEFORE any tofu command.",
        "Checks 3-var SA auth (`~` expansion, `chmod 600`, no PENDING) + tfvars.",
        "Warn-only check on `~/.nebius/s3-access-key.env` (never prints values).",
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

# Honest caveat bar at bottom
s7.rect(0.45, 4.68, 9.1, 0.44, fill="451A03", line=C["amber"], line_w=1)
s7.icon("circle-info", 0.60, 4.78, 0.22, color="FBBF24")
s7.text(
    "Honest caveat: systemd-run timer requires `larry` to stay powered on (Linger=yes verified). Always pair with a Nebius Console billing alert.",
    0.92, 4.73, 8.5, 0.34, size=9.5, font=BODY, bold=True, color="FEF3C7", anchor="middle",
)

s7.notes(
    "WHY ENTERPRISE CUSTOMERS LOVE THIS SLIDE: GPU sprawl is the #1 objection from CFOs and platform leads adopting AI clouds. "
    "Walk through how you solved it in bash + OpenTofu before spending dollar #1: "
    "1) Nobody can sneak an 8x H200 node past the estimator via `TF_VAR_gpu_preset`, `-var`, or `*.auto.tfvars`. "
    "2) You literally cannot run `make apply` without declaring `HOURS=<n>` — and if a partial apply fails halfway through after "
    "creating a node group, `guarded-apply` checks `tofu state list`, prints a loud warning, still schedules the auto-destroy timer, "
    "and returns apply's non-zero exit code. "
    "3) Be brutally honest about the host caveat: transient `systemd-run --user` timers survive SSH disconnect because `Linger=yes` is on "
    "`larry`, but they do NOT survive a host reboot. That honesty builds huge trust — always pair with a cloud-side Nebius billing alert."
)


# =============================================================================
# SLIDE 8: LIVE DEMO RUNBOOK (COMMANDS & PACING)
# =============================================================================
s8 = deck.add_slide(bg=C["bgLight"], anchor="runbook")
chrome(s8, "Stage Execution", "Live demo runbook: 5 commands from zero to teardown", 8)

steps = [
    ("1", "Load Auth + Verify", "make preflight",
     "Export 3-var SA creds (env.example) + optional S3 env. Confirms chmod 600, tfvars, and clean git."),
    ("2", "Estimate & Plan", "make plan",
     "Prints static GPU hourly/daily cost estimate ($5.40/hr for 1x H200), then writes tfplan.out."),
    ("3", "Budget-Capped Apply", "make apply HOURS=2",
     "Verifies $10.80 <= $100, runs preflight, provisions VPC + MK8s + H200 + Bucket, arms 2h timer."),
    ("4", "Connect & Prove", 'eval "$(make kubeconfig)" && kubectl get nodes',
     "Merges cluster credentials via Nebius CLI; run `make status` to show live auto-destroy countdown."),
    ("5", "Clean Teardown", "make destroy",
     "Tears down all cloud resources and automatically cancels `nebius-customer-zero-autodestroy.timer`."),
]

for (y, h), (num, lbl, cmd, desc) in zip(rows(5, 1.15, 3.92, gap=0.10), steps):
    x, w = 0.45, 9.1
    s8.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s8.rect(x, y, 0.52, h, fill=C["primary"])
    s8.text(num, x, y + 0.14, 0.52, 0.42, size=16, font=TITLE, bold=True, color=C["white"], align="center", anchor="middle")
    s8.text(lbl, x + 0.64, y + 0.08, 1.85, 0.54, size=11, font=TITLE, bold=True, color=C["ink"], anchor="middle")
    s8.rect(x + 2.55, y + 0.12, 3.30, 0.46, fill=C["bgDark"])
    s8.text(cmd, x + 2.65, y + 0.16, 3.12, 0.38, size=8.3, font=MONO, color=C["neon"], anchor="middle")
    s8.text(desc, x + 5.98, y + 0.08, 3.00, 0.54, size=9.2, font=BODY, color=C["slate700"], anchor="middle")

s8.notes(
    "STAGE EXECUTION CHECKLIST FOR FRED: "
    "Before you share your screen: 1) Confirm `NEBIUS_SA_ID`, `NEBIUS_SA_PUBLIC_KEY_ID`, and `NEBIUS_SA_PRIVATE_KEY_FILE` are exported "
    "(or sourced from a private env file outside the repo). 2) Never `cat` `~/.nebius/s3-access-key.env` or `~/.nebius/nixnet-larry.pem` on screen! "
    "If you want to show S3 keys are ready, run `make preflight` — it prints `OK: S3 credentials file verified (dir 700, file 600, 4 var names present)` "
    "with ZERO secret values exposed. "
    "TIMING TIP: MK8s control plane + GPU node boot typically takes several minutes. For a 15-minute Customer call, run `make apply HOURS=2` "
    "15 minutes before the call, then on the call show `make preflight`, `make cost-estimate`, `make status` (live timer!), `kubectl get nodes`, "
    f"and `make destroy` at the end. For a deep technical workshop, run `make apply HOURS=2` live and walk Slides {deck.ref('arch')}-{deck.ref('finops')} while nodes provision."
)


# =============================================================================
# SLIDE 9: HANDLING HARD CUSTOMER QUESTIONS
# =============================================================================
s9 = deck.add_slide(bg=C["bgLight"], anchor="qa")
chrome(s9, "Objection Handling", "Hard Customer questions (and Nebius-native answers)", 9)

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
    s9.rect(x, y, w, h, fill=C["bgWhite"], line=C["slate200"], line_w=1, shadow=SHADOW)
    s9.rect(x, y, w, 0.50, fill=C["bgDark"])
    s9.icon("circle-question", x + 0.16, y + 0.13, 0.24, color=C["neon"])
    s9.text(q, x + 0.48, y + 0.08, w - 0.60, 0.36, size=10.5, font=TITLE, bold=True, color=C["white"], anchor="middle")
    s9.text(a, x + 0.18, y + 0.62, w - 0.36, h - 0.72, size=10, font=BODY, color=C["slate700"])

s9.notes(
    "Q&A COACHING FOR FRED: Keep answers concrete and anchored to what you actually built. "
    "If someone asks 'Is the Nebius Terraform provider mature?': Yes, `registry.terraform.io/nebius/nebius` v0.6.96 ships full v1 resources "
    "for VPC, MK8s, Compute GPU Clusters, Billing Pricing Policies, and Object Storage, and passes strict OpenTofu/Terraform schema validation. "
    "If someone asks about InfiniBand fabrics in `us-central1`: mention `us-central1-a` is the H200 NVLink fabric (`us-central1-b` is B200), "
    "and always verify active fabric quota in the project before provisioning multi-node 8x H200. "
    "If someone asks about security and secrets: point to `make preflight` (chmod 600 keys outside the repo, git tracked-secret checks, "
    "and zero key contents ever written into systemd unit env files). That answer closes security-review questions fast."
)


# =============================================================================
# SLIDE 10: LIVING BUILD TRACKER & NEXT UP
# =============================================================================
s10 = deck.add_slide(bg=C["bgLight"], anchor="last")
chrome(s10, "Living Build Log", "Customer Zero status today and next milestones", 10)

# Left: Shipped today
s10.rect(0.45, 1.18, 4.38, 3.82, fill=C["greenBg"], line=C["greenBorder"], line_w=1.5, shadow=SHADOW)
s10.icon("circle-check", 0.65, 1.34, 0.28, color=C["primary"])
s10.text("SHIPPED TODAY (v0.1: b1adb64..1933a87)", 1.04, 1.30, 3.65, 0.38, size=11, font=TITLE, bold=True, color="065F46", anchor="middle")
s10.bullets([
    "4 OpenTofu modules (VPC, MK8s, H200 GPU Node Group, S3 Bucket)",
    "Validated cleanly against `nebius/nebius` v0.6.96 (0 errors)",
    "Static cost estimator (`pricing.json`) + anti-bypass override blocks",
    "Budget-capped `make apply HOURS=<n>` + failure-safe `systemd-run` timer",
    "Preflight gate: 3-var SA auth (`chmod 600`) + warn-only S3 env check",
    "S3 access keys verified on `larry` (`~/.nebius/s3-access-key.env`, 600)",
], 0.65, 1.82, 3.98, 3.00, size=10, font=BODY, color=C["slate700"], bullet_color=C["primary"], space_after=8)

# Right: Next milestones (deck updates as we build!)
s10.rect(5.17, 1.18, 4.38, 3.82, fill=C["bgWhite"], line=C["blueBorder"], line_w=1.5, shadow=SHADOW)
s10.icon("forward-step", 5.37, 1.34, 0.28, color=C["cyan"])
s10.text("NEXT MILESTONES (LIVING UPDATES)", 5.76, 1.30, 3.65, 0.38, size=11, font=TITLE, bold=True, color=C["ink"], anchor="middle")
s10.bullets([
    "Pending from Fred: NixNet:Larry SA key (`~/.nebius/nixnet-larry.pem`), `NEBIUS_SA_PUBLIC_KEY_ID`, and `default-project-us-central1` Project ID",
    "First real `make preflight` + `make plan` + `make apply HOURS=2` on 1x H200",
    "Deploy demo workload (vLLM inference on 141 GB HBM3e + S3 weights pull)",
    "Optional 8x H200 + Quantum-2 InfiniBand NCCL all-reduce benchmark run",
    "Capture live terminal/Grafana proof screenshots and fold into this deck",
], 5.37, 1.82, 3.98, 3.00, size=10, font=BODY, color=C["slate700"], bullet_color=C["cyan"], space_after=8)

s10.notes(
    "LIVING DECK WORKFLOW: Whenever we hit the next milestone (first live apply, vLLM tokens/sec numbers, NCCL InfiniBand bandwidth test), "
    "tell Larry to update the Customer Zero deck. Larry edits `docs/demo_playbook_deck.py` in place, runs super-preso lint + QA contact sheet, "
    "and uploads via `rclone copyto ... --drive-import-formats pptx` to the EXACT same Google Drive path so your Google Slides URL stays permanent. "
    "NEXT IMMEDIATE ACTION FOR FRED: Drop the `NixNet:Larry` authorized private key at `~/.nebius/nixnet-larry.pem` (`chmod 600`), export "
    "`NEBIUS_SA_PUBLIC_KEY_ID`, and put the `default-project-us-central1` Project ID into `terraform.tfvars`. Once those three items land, "
    "we run `make preflight`, verify `make plan` against the live Nebius API, and update this deck with real cluster outputs and screenshots."
)

out_path = Path(__file__).resolve().parent / "nebius-customer-zero-demo-playbook.pptx"
out = deck.save(str(out_path))
print(f"Wrote {out}")
