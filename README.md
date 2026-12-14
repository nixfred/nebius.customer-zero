<p align="center">
  <img src="docs/banner.svg" alt="Nebius Customer Zero Banner" width="100%" />
</p>

<p align="center">
  <a href="https://nebius.nixfred.com/"><img src="https://img.shields.io/badge/LIVE_PORTAL-nebius.nixfred.com-a3e635?style=for-the-badge&logo=cloudflarepages&logoColor=070c18" alt="Live Portal" /></a>
  <a href="https://nebius.nixfred.com/fg/"><img src="https://img.shields.io/badge/SA_FIELD_GUIDE-nebius.nixfred.com%2Ffg-c084fc?style=for-the-badge&logo=readthedocs&logoColor=070c18" alt="SA Field Guide" /></a>
  <a href="https://docs.google.com/presentation/d/1daNcwxuPh1UmN8UwgKjiLuijY-aBkepfqLxaO39V-og/edit?usp=sharing"><img src="https://img.shields.io/badge/GOOGLE_SLIDES-v2.2_(22_Slides)-38bdf8?style=for-the-badge&logo=googleslides&logoColor=070c18" alt="Google Slides v2.2" /></a>
  <a href="https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit?usp=sharing"><img src="https://img.shields.io/badge/FINDINGS_SHEET-F1--F8_(5_Quick_Wins)-ffb347?style=for-the-badge&logo=googlesheets&logoColor=070c18" alt="Findings Sheet F1-F8" /></a>
</p>

<p align="center">
  <strong>A real, end-to-end "Customer Zero" build on Nebius AI Cloud (<code>us-central1</code>) by Fred Nix (<code>@nixfred</code>).</strong><br/>
  Modular OpenTofu + Managed Service for Kubernetes (MK8s v1.36) on NVIDIA H200 SXM GPUs, verified vLLM benchmarks (<code>1,505.2 tok/s</code>, <code>$0.997/1M</code> GPU-only), a 4-layer <code>$100</code> prepaid FinOps guardrail, a 21-page Nebius SA Field Guide with a live H200-trained <code>Qwen3-14B</code> assistant, and 8 reproducible Day-1 Product findings (<code>F1-F8</code>).
</p>

---

## Quick Tour for Jerrod & the Nebius Solutions Architect Team

| Surface | Live Link / Repo Path | What You Will Find |
| :--- | :--- | :--- |
| **Interactive Showpiece & Voice Tour** | [**nebius.nixfred.com**](https://nebius.nixfred.com/) | 10-chapter self-driving voice walkthrough, live CFO/CEO/CRO ROI workbench, Demo PII Policy Router, `$100` FinOps burn simulator, and 3D WebGL2 topology visuals. |
| **Nebius SA Field Guide + H200 Chat** | [**nebius.nixfred.com/fg**](https://nebius.nixfred.com/fg/) | 21-page SA operating manual (10 Core Modules, 8 Playbook Appendices, 4 Interactive Labs, 19 custom technical SVGs, 33 live-verified citations) + live `nebius-fg-sa` (`Qwen3-14B` trained on Nebius H200 SXM). |
| **Executive & Engineering Slide Deck** | [**Google Slides (v2.2, 22 Slides)**](https://docs.google.com/presentation/d/1daNcwxuPh1UmN8UwgKjiLuijY-aBkepfqLxaO39V-og/edit?usp=sharing) | Architecture, live benchmark proof, FinOps guardrails, 1 dedicated technical deep-dive slide per finding (`F1-F8`), and 30/60/90-day SA plan. |
| **Product Engineering Findings Sheet** | [**Google Sheet (F1-F8, 3 Tabs)**](https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit?usp=sharing) | Canonical `F1-F8` triage log, minimal repro code, proposed patch specs, acceptance tests, and live H200 sweep ledger (view-only for engineering review). |
| **Raw H200 SXM Silicon Proofs** | [`docs/proofs/`](docs/proofs/) | Unedited [`nvidia-smi-h200.txt`](docs/proofs/nvidia-smi-h200.txt), [`cluster-snapshot.txt`](docs/proofs/cluster-snapshot.txt), [`h200-full-telemetry.json`](docs/proofs/h200-full-telemetry.json), and Nebius Console captures. |
| **Modular OpenTofu Landing Zone** | [`modules/`](modules/) + [`main.tf`](main.tf) | 4 reusable modules (`vpc`, `mk8s`, `gpu-node-group`, `object-storage`) scaling from `1x H200` to `8x H200 HGX + 400G Quantum-2 IB` in 3 lines of `terraform.tfvars`. |

---

## Visual Preview: Live Portal, Field Guide & 3D WebGL2 Visuals

<table>
  <tr>
    <td width="50%" align="center">
      <a href="https://nebius.nixfred.com/"><img src="docs/proofs/nebius-portal-hero.png" alt="Nebius Customer Zero Portal" width="100%" /></a><br/>
      <sub><strong>Interactive Customer Zero Portal</strong> (<a href="https://nebius.nixfred.com/">nebius.nixfred.com</a>)</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://nebius.nixfred.com/fg/"><img src="docs/proofs/nebius-fg-landing.png" alt="Nebius SA Field Guide" width="100%" /></a><br/>
      <sub><strong>Nebius SA Field Guide + H200 Qwen3-14B Chat</strong> (<a href="https://nebius.nixfred.com/fg/">nebius.nixfred.com/fg</a>)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <a href="https://nebius.nixfred.com/#constellation"><img src="docs/proofs/nebius-3d-constellation.png" alt="3D NVIDIA H200 SXM Constellation" width="100%" /></a><br/>
      <sub><strong>3D WebGL2 H200 SXM &amp; Quantum-2 IB Constellation</strong> (1x to 8x live scale)</sub>
    </td>
    <td width="50%" align="center">
      <a href="https://nebius.nixfred.com/#synapse"><img src="docs/proofs/nebius-synapse-trace.png" alt="3D SYNAPSE Trace Engine" width="100%" /></a><br/>
      <sub><strong>3D SYNAPSE Service-to-Service Trace</strong> (Router -> Policy -> MK8s -> vLLM -> S3)</sub>
    </td>
  </tr>
</table>

---

## Live Dec 12 NVIDIA H200 SXM Benchmark Proof (`us-central1`)

Provisioned on a real `$100` prepaid Nebius AI Cloud account (`1gpu-16vcpu-200gb`, `141 GB HBM3e`, `ubuntu24.04`, `drivers_preset = "cuda13.0"`, Driver `580.196.07`, MK8s `v1.36.6`), benchmarked serving `Qwen2.5-32B-AWQ` on vLLM, verified S3 SHA-256 round-trip, and torn cleanly back down to **`$0` idle**.

<p align="center">
  <img src="docs/h200-benchmark-curve.svg" alt="Live Nebius H200 SXM Concurrency Sweep" width="100%" />
</p>

| Concurrency | Aggregate Throughput | Median Latency (p50) | GPU Power Draw | Effective Cost / 1M Output Tokens (`$5.40/hr` GPU-only) |
| :---: | :---: | :---: | :---: | :---: |
| `c=1` | `79.0 tok/s` | `2.20s` | `489W` | `$18.99 / 1M` |
| `c=4` | `226.0 tok/s` | `3.34s` | `510W` | `$6.64 / 1M` |
| `c=8` | `530.9 tok/s` | `2.78s` | `527W` | `$2.83 / 1M` |
| `c=16` | `984.0 tok/s` | `3.04s` | `546W` | `$1.52 / 1M` |
| **`c=32`** | **`1,505.2 tok/s` (19x)** | **`3.99s`** | **`587W`** | **`$0.997 / 1M` (19x drop)** |

> **Raw Proof Files:** [`docs/proofs/nvidia-smi-h200.txt`](docs/proofs/nvidia-smi-h200.txt) (`126.8 / 140.4 GiB` vLLM AWQ + KV pool allocation, `46-54C` under load) | [`docs/proofs/cluster-snapshot.txt`](docs/proofs/cluster-snapshot.txt) (`1m54s` Ready) | [`docs/proofs/h200-full-telemetry.json`](docs/proofs/h200-full-telemetry.json) (`100`-request sweep, `c=32` 4.06s burst = `6,104` tokens).

---

## Architecture: 3-Tier Hybrid AI Economics & Modular OpenTofu

<p align="center">
  <img src="docs/architecture-3tier.svg" alt="3-Tier Hybrid AI Architecture" width="100%" />
</p>

### 4 Reusable OpenTofu Modules (`registry.terraform.io/nebius/nebius` v0.6.96)
- **[`modules/vpc`](modules/vpc/):** Dedicated `nebius_vpc_v1_network` and `nebius_vpc_v1_subnet`.
- **[`modules/mk8s`](modules/mk8s/):** `nebius_mk8s_v1_cluster` (`customer-zero-mk8s`, K8s `v1.36.6`) with `startswith(..., "https://")` kubeconfig normalization (Finding F5).
- **[`modules/gpu-node-group`](modules/gpu-node-group/):** `nebius_mk8s_v1_node_group` on `gpu-h200-sxm` (`ubuntu24.04` + `cuda13.0`), scaling from **`1x H200` (`~$5.40/hr`)** to **`8x H200 HGX` (`~$43.20/hr`, `1,128 GB` HBM3e, `900 GB/s` NVLink, `400 Gb/s` Quantum-2 IB)** in 3 lines of `terraform.tfvars` with a lifecycle precondition blocking IB on 1-GPU presets.
- **[`modules/object-storage`](modules/object-storage/):** `nebius_storage_v1_bucket` (`nixnet-customer-zero-2026`, `500 GiB` hard cap) with verified SigV4 PUT/GET/DELETE SHA-256 round-trip.

### Demo PII Policy Router (`router/server.ts`)
OpenAI-compatible TypeScript/Bun gateway demonstrating local-first Tier 0 routing for sensitive ePHI/PII patterns (`42 CFR Part 2`, HIPAA, SSNs, secret keys) before forwarding cleared workloads to Tier 1 (**Nebius Token Factory**, `$0` idle burst) or Tier 2 (**Nebius MK8s H200 SXM**, sustained dedicated throughput). Production deployments pair this routing pattern with audited DLP/NER and a signed BAA.

---

## Companion Asset: Nebius SA Field Guide + Live H200-Trained `Qwen3-14B`

<p align="center">
  <img src="docs/fg-ecosystem.svg" alt="Nebius SA Field Guide & Live H200 Qwen3-14B Assistant" width="100%" />
</p>

Built around the 5 operating traits of Nebius Solutions Architects (hands-on inside Customer code, proactive 2x optimization, production-grade AI Ops, cross-functional Product loop, humble velocity):
- **21 Static Pages** at [**nebius.nixfred.com/fg**](https://nebius.nixfred.com/fg/): 10 Core Modules (`01-10`), 8 Playbook Appendices (`A-H`), 4 browser-local Interactive Labs (Lab 1 calibrated directly to our live `1,505 tok/s` / `$1.00/1M` H200 curve), **19 custom dark technical SVGs**, and **33 live-verified source citations**.
- **Live H200-Trained Assistant (`nebius-fg-sa`):** `Qwen3-14B` QLoRA fine-tuned directly on a **Nebius NVIDIA H200 SXM** (`141 GB` HBM3e, `48m12s` end-to-end including dual GGUF export & `$0` teardown), paired with a 183-chunk hybrid RAG corpus (`Field Guide + Customer Zero proofs + official docs.nebius.com`), scoring **`83.7%` `#1 Overall`** and **`100%` (`15/15`)** on unseen hallucination and prompt-injection traps.

---

## 4-Layer `$100` Prepaid FinOps Guardrails (`scripts/cost-guard.sh`)

<p align="center">
  <img src="docs/finops-guardrails.svg" alt="4-Layer FinOps Guardrails" width="100%" />
</p>

1. **Mandatory `HOURS` Window:** `make apply` refuses to run without an explicit runtime ceiling.
2. **Pre-Flight Cost Cap:** Blocks any run whose estimated cost exceeds `$100` (live-tested: a `$108` run against the `$100` cap was refused before OpenTofu ever touched the cloud).
3. **Anti-Bypass Lock:** Rejects `TF_VAR_*`, `-var`, `-var-file`, and `*.auto.tfvars*` overrides.
4. **Failure-Safe Auto-Destroy Timer:** Arms `nebius-customer-zero-autodestroy.timer` via `systemd-run` even on partial apply failure (proven live during Finding F8). Production note: because local timers vanish on host reboot, Finding F3 proposes a native cloud-side `AutoTerminationPolicy` TTL directly on MK8s GPU node groups.

---

## Closing the Loop to Product: Customer Zero Findings (`F1-F8`)

<p align="center">
  <img src="docs/findings-quadrant.svg" alt="Customer Zero Findings Radar F1-F8" width="100%" />
</p>

Every finding below was encountered during live onboarding, paired with an engineered workaround in this repo and a constructive product proposal (100% synced across this repo, [nebius.nixfred.com](https://nebius.nixfred.com/#feedback), [Field Guide Module 10](https://nebius.nixfred.com/fg/modules/10-product-feedback/), [Google Slides](https://docs.google.com/presentation/d/1daNcwxuPh1UmN8UwgKjiLuijY-aBkepfqLxaO39V-og/edit?usp=sharing), and the [Google Sheet](https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit?usp=sharing)):

| ID | Quadrant | Severity | Finding | Engineered Workaround | Proposed Nebius Product Fix |
| :---: | :---: | :---: | :--- | :--- | :--- |
| **F1** | Quick Win | High | **OpenTofu Default Registry Resolution Gap** | Pinned `registry.terraform.io/nebius/nebius` in `versions.tf`. | Publish `providers/n/nebius/nebius.json` to `opentofu/registry` + document FQDN. |
| **F2** | Strategic | High | **Spot `PricingPolicy` Mutability Lock** *(provider schema)* | Scale-to-zero runbook + 3-decimal USD regex validation. | Emit plan-time `ModifyPlan` warning when `running_vm_count > 0` or allow atomic swap. |
| **F3** | Strategic | Critical | **No Native Cloud-Side GPU Spend Cap / TTL** | 4-layer local guardrail (`scripts/cost-guard.sh`) + `systemd-run` TTL. | Add native `AutoTerminationPolicy.max_lifetime` on MK8s GPU node groups. |
| **F4** | Strategic | Medium | **Token Factory Separate Ledger & CLI Packaging** | Static `pricing.json` cost-guard + modular Tier 1 router toggle. | Unify AI Cloud + Token Factory prepaid credits for PoCs; publish apt/AUR CLI packages. |
| **F5** | Quick Win | Low-Med | **MK8s `public_endpoint` Already Includes `https://`** | Patched `outputs.tf` with `startswith(..., "https://")`. | Update `mk8s_v1_cluster` schema description to state full HTTPS URL format explicitly. |
| **F6** | Quick Win | High | **Single-Node GPU Taint Deadlocks Cilium & CoreDNS** | Defaulted `taints = []` for 1-node PoC; keep GPU taint with CPU system pool. | Add plan-time warning or `enable_system_cpu_pool` toggle for single-node GPU PoCs. |
| **F7** | Quick Win | High | **Unset `drivers_preset` DX Default Surprise** | Pinned `os = "ubuntu24.04"` + `drivers_preset = "cuda13.0"` (`1m54s` Ready). | Acknowledge custom GPU Operator opt-out via plan-time warning or explicit `drivers_preset = "none"`. |
| **F8** | Quick Win | High | **`drivers_preset` Needs Explicit `template.os` & CUDA 13.0** | Exposed `gpu_node_os = "ubuntu24.04"` + `gpu_drivers_preset = "cuda13.0"`. | Auto-select compatible Ubuntu image or validate OS+CUDA matrix at `tofu plan` time. |

---

## Repository Map & Zero-Secrets Hygiene

```text
nebius.customer-zero/
├── main.tf, variables.tf, outputs.tf, versions.tf   # Root OpenTofu stack (5 resources, $0 idle)
├── modules/
│   ├── vpc/                 # Dedicated VPC network & subnet
│   ├── mk8s/                # Managed Service for Kubernetes (v1.36.6)
│   ├── gpu-node-group/      # 1x H200 SXM -> 8x H200 HGX + 400G IB + Spot support
│   └── object-storage/      # S3-compatible bucket with 500 GiB hard cap
├── router/server.ts         # 3-Tier OpenAI-compatible gateway + Demo PII Policy Router
├── scripts/
│   ├── cost-guard.sh        # 4-layer $100 prepaid FinOps guardrail + auto-destroy timer
│   ├── build-fg.py          # Static generator for nebius.nixfred.com/fg (21 pages + RAG JSON)
│   ├── fg_modules.py        # 10 Core SA Modules + bespoke technical SVGs
│   ├── fg_appendices.py     # 8 Playbook Appendices + bespoke technical SVGs
│   └── synth-tour.py        # 10-chapter voice walkthrough synthesizer
├── site/                    # Live Cloudflare Pages showpiece (nebius.nixfred.com + /fg/)
└── docs/
    ├── demo_playbook_deck.py                         # 22-slide super-preso deck builder (0 lint errors)
    ├── nebius-customer-zero-findings-f1-f8.xlsx      # 3-tab engineering handoff workbook
    ├── banner.svg, architecture-3tier.svg, ...       # Dark-mode technical SVGs
    └── proofs/                                       # Raw H200 nvidia-smi, telemetry JSON & captures
```

- **Zero Secrets Verified:** Scanned across full git history (`gitleaks detect --source .` -> `0` leaks). Zero `.env` files, private keys, or `terraform.tfvars` committed; runtime credentials live exclusively in Infisical (`chmod 600` local token).

---

## Connect with Fred Nix (`@nixfred`)

- **Interactive Portal:** [nebius.nixfred.com](https://nebius.nixfred.com/) | **SA Field Guide:** [nebius.nixfred.com/fg](https://nebius.nixfred.com/fg/)
- **Personal Hub:** [nixfred.com](https://nixfred.com/) | **Live Fleet Observability:** [graf.nixnet.dev](https://graf.nixnet.dev/) | **Advisory:** [nixfred.cloud](https://nixfred.cloud/) | **24/7 Local AI Radio:** [radio.nixfred.com](https://radio.nixfred.com/)
- **LinkedIn:** [linkedin.com/in/nixfred](https://www.linkedin.com/in/nixfred/) | **X:** [@nixfred](https://x.com/nixfred) | **Email:** [frednix@gmail.com](mailto:frednix@gmail.com)
