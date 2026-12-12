![Nebius Customer Zero Banner](docs/banner.svg)

# Nebius Customer Zero

> **A real, from-scratch "Customer Zero" build on Nebius AI Cloud (`us-central1`)** — modular OpenTofu/Terraform Managed Service for Kubernetes (MK8s) on NVIDIA H200 SXM GPUs, a 4-layer `$100` prepaid FinOps guardrail, an interactive Obsidian Cosmic showpiece ([`site/`](site/index.html) for `nebius.nixfred.com`), a living Google Slides Demo Playbook, and a real Day-1 Product Feedback Log.

| Surface | Link / Path | Status |
| --- | --- | --- |
| **Interactive Showpiece** | [`site/index.html`](site/index.html) (`nebius.nixfred.com`) | Built & visually verified |
| **Live Demo Playbook** | [Google Slides (v0.2, 11 slides)](https://docs.google.com/presentation/d/1daNcwxuPh1UmN8UwgKjiLuijY-aBkepfqLxaO39V-og/edit) | Live & updated in place |
| **Observability Plane** | [grafana.nixfred.com](https://grafana.nixfred.com) (Prometheus / Loki / Tempo) | Live |
| **OpenTofu Landing Zone** | `registry.terraform.io/nebius/nebius` v0.6.96 (`NixNet` / `us-central1`) | `make preflight` + `make plan` (`5 to add`) verified |
| **Secrets Vault** | Self-hosted Infisical on `whi` (`fleet-larry`, `prod`) | 12 keys SHA-256 verified |

---

## What Is Customer Zero?

**Customer Zero** is Fred Nix's (`@nixfred`) hands-on reference implementation for onboarding a **data-sensitive enterprise Customer** onto **Nebius AI Cloud** using real prepaid funds (`$100`), real IaC (`OpenTofu v1.13.11` + official `nebius/nebius` v0.6.96 provider), and real operational guardrails — built to prove end-to-end Solutions Architecture rigor from rack-level hardware choices to CFO-safe FinOps controls.

## Why This Exists (The Solutions Architect Thesis)

Enterprise AI teams rarely need "just a GPU VM." They need a **credible, repeatable migration path** that answers three hard questions before signing a multi-year compute commitment:

1. **Data Sovereignty:** How do regulated / PII prompts stay on local hardware while non-sensitive workloads leverage cloud GPUs?
2. **Economics Across Tiers:** When should traffic stay local (**Tier 0**), burst serverless to **Nebius Token Factory** (**Tier 1**, `$0` idle), or run on dedicated **Managed Service for Kubernetes (MK8s) on NVIDIA H200 SXM** (**Tier 2**, 141 GB HBM3e per GPU, scaling to 8x H200 + 400 Gb/s Quantum-2 InfiniBand)?
3. **FinOps & Day-2 Operations:** How do you prevent an engineer from accidentally burning `$50K` overnight on forgotten H200 nodes — and how do you close real onboarding friction back to Nebius Product?

This repo solves all three in code, starting with our own `$100` prepaid balance.

---

## Architecture: 3-Tier Hybrid AI Economics & OpenTofu Landing Zone

![3-Tier Hybrid AI Architecture](docs/architecture-3tier.svg)

### Modular OpenTofu Stack (`Plan: 5 to add, 0 to change, 0 to destroy`)
- **`modules/vpc`**: Dedicated `nebius_vpc_v1_network` and `nebius_vpc_v1_subnet` (inherits Nebius default private pools or accepts an explicit `subnet_cidr`).
- **`modules/mk8s`**: `nebius_mk8s_v1_cluster` (`customer-zero-mk8s`) with configurable Kubernetes minor version, etcd size (`1` for demo, `3` for HA), optional public API CIDR allowlist, and both CLI (`nebius mk8s cluster get-credentials`) and YAML kubeconfig outputs.
- **`modules/gpu-node-group`**: `nebius_mk8s_v1_node_group` (`customer-zero-h200`) on `gpu-h200-sxm`:
  - Starts lean on **1x H200** (`1gpu-16vcpu-200gb`, 141 GB HBM3e, `~$5.40/hr` on-demand).
  - Switches in 3 lines of `terraform.tfvars` to **8x H200 HGX** (`8gpu-128vcpu-1600gb`, 1,128 GB HBM3e, 900 GB/s NVLink) attached to a `nebius_compute_v1_gpu_cluster` over **400 Gb/s Quantum-2 InfiniBand** (`us-central1-a`), with a Terraform lifecycle precondition blocking InfiniBand on 1-GPU presets.
  - Supports **preemptible (spot)** instances via either `follows_spot_price` or a capped `nebius_billing_v1_pricing_policy` (`spot_pricing_policy`) using `gpu_preemptible_max_price_usd`.
- **`modules/object-storage`**: `nebius_storage_v1_bucket` (`nixnet-customer-zero-2026`) exposing the S3-compatible endpoint (`https://storage.us-central1.nebius.cloud:443`) with a default `500 GiB` hard size cap (`max_size_bytes`).

---

## Budget Guard & 4-Layer FinOps Pipeline

![4-Layer FinOps Guardrail Pipeline](docs/finops-guardrails.svg)

> **H200 GPUs bill continuously while nodes exist.** Every `plan` and `apply` passes through [`scripts/cost-guard.sh`](scripts/cost-guard.sh) before OpenTofu ever talks to Nebius.

1. **Cost Estimate & Anti-Bypass (`make cost-estimate` / `make plan`):** Prints hourly and 24-hour GPU cost from [`pricing.json`](pricing.json) (`1x H200 ~$5.40/hr`, `8x H200 ~$43.20/hr`, or your `gpu_preemptible_max_price_usd` cap) using `gpu_autoscaling.max_node_count` when autoscaling is enabled. **Refuses to run** if any `TF_VAR_gpu_*` env var, `-var`/`-var-file` flag in `EXTRA_ARGS`/`TF_ARGS`, or `*.auto.tfvars*` file exists.
2. **Hard `HOURS` + `BUDGET_USD` Gate (`make apply HOURS=<n>`):** Refuses before any `tofu` command if `HOURS` is missing/invalid or if `hourly * HOURS > BUDGET_USD` (default `100`).
3. **Mandatory Preflight (`make preflight`):** Verifies 3-var Service Account auth (`chmod 600` with `~` expansion, no `PENDING` placeholders) or credentials JSON, verifies `terraform.tfvars`, checks `~/.nebius/s3-access-key.env` (warn-only, never prints values), and confirms zero state/plans/tfvars/keys are tracked in git.
4. **Failure-Safe Auto-Destroy Timer:** Schedules `nebius-customer-zero-autodestroy.timer` via `systemd-run --user --on-active` using a `chmod 600` `EnvironmentFile=` at `~/.nebius/customer-zero-autodestroy.env` (paths/IDs only, never key contents). If `tofu apply` fails with **non-empty state**, it prints a loud warning, still arms the timer, and exits with apply's non-zero code.

### Operational Gotchas & Honest Caveats
- **Preemptible Pricing Policy Lock:** `nebius_billing_v1_pricing_policy` cannot be edited or deleted while `status.running_vm_count > 0` (`FAILED_PRECONDITION`). Scale `gpu_node_count = 0` or destroy the GPU node group before changing `gpu_preemptible_max_price_usd`.
- **Auto-Destroy Timer Caveat:** Nebius Console budget alerts only send email (they do not stop running GPUs), and transient `systemd-run --user` timers survive SSH disconnect (`Linger=yes` verified on `larry`) but **do not survive a host reboot**. Treat the timer as a safety net, not a cloud-side kill switch, and always run `make destroy` when done.

---

## Customer Zero Product Feedback Log (Day-1 Findings)

Real friction encountered while building from scratch on Nebius AI Cloud, paired with constructive fixes to close the loop back to Nebius Product:

| ID | Area | Finding | Workaround | Product Proposal |
| --- | --- | --- | --- | --- |
| **F1** | IaC Ecosystem | `source = "nebius/nebius"` fails under OpenTofu (`registry.opentofu.org` has no mirror) | Pinned FQDN `registry.terraform.io/nebius/nebius` | Mirror to OpenTofu Registry and document FQDN in Terraform docs |
| **F2** | Billing API | `nebius_billing_v1_pricing_policy` throws `FAILED_PRECONDITION` while `running_vm_count > 0` | Scale-to-zero runbook + 3-decimal regex validation | Atomic policy rotation on MK8s node groups or plan-time warning |
| **F3** | FinOps Safety | Prepaid/PoC accounts only get email alerts, not an auto-stop TTL on GPU node groups | 4-layer local budget guard + `systemd-run` auto-destroy | Optional cloud-side `ttl` / hard prepaid stop-guard on GPU node groups |
| **F4** | Onboarding UX | Separate billing between AI Cloud prepaid balance and Token Factory; no Debian/Arch `nebius` CLI package | Focused live $100 run on MK8s + H200 + S3; static `pricing.json` | Unify prepaid PoC credits across AI Cloud + Token Factory; publish apt/AUR CLI packages |

---

## Credentials & Auth Setup (Zero Secrets in Git)

All credentials live outside this repo under `~/.nebius/` (`chmod 700` dir, `chmod 600` files) and are backed up in self-hosted Infisical on `whi` (`fleet-larry`, `prod`). **Never commit keys, `.env`, `terraform.tfvars`, state, or plan files.**

- **Service Account (`NixNet:Larry`, `editors` group, project `NixNet` / `us-central1`):** `~/.nebius/nixnet-larry.env` (`600`) exports `NEBIUS_SA_ID`, `NEBIUS_SA_PUBLIC_KEY_ID`, and `NEBIUS_SA_PRIVATE_KEY_FILE=~/.nebius/nixnet-larry.pem` (`600`). See committed [`env.example`](env.example).
- **Object Storage (S3-Compatible):** `~/.nebius/s3-access-key.env` (`600`) exports `NEBIUS_S3_ACCESS_KEY_ID`, `NEBIUS_S3_SECRET_ACCESS_KEY`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY`.

Load both before running any `make` target that talks to Nebius:

```bash
set -a; source ~/.nebius/nixnet-larry.env; source ~/.nebius/s3-access-key.env; set +a
```

---

## Make Targets & Quickstart

| Target | What it does |
| --- | --- |
| `make preflight` | Checks 3-var SA creds (`chmod 600`), `terraform.tfvars`, S3 env (warn-only), and clean git state |
| `make cost-estimate` | Prints hourly and 24-hour GPU cost estimate from `pricing.json` (blocks override bypasses) |
| `make init` / `fmt` / `fmt-check` / `validate` | Standard OpenTofu/Terraform init, formatting, and schema validation |
| `make plan` | Prints cost estimate + budget guard, then writes `tfplan.out` |
| `make apply HOURS=<n> [BUDGET_USD=100]` | Enforces `HOURS` + `BUDGET_USD` + `preflight`, applies, and arms `nebius-customer-zero-autodestroy.timer` |
| `make status` / `make cancel-timer` | Inspects or cancels the pending auto-destroy timer and its generated `EnvironmentFile` |
| `make destroy` | Tears down all cloud resources and cancels any pending auto-destroy timer |
| `make kubeconfig` | Prints the `nebius mk8s cluster get-credentials` command |

```bash
cp terraform.tfvars.example terraform.tfvars
# Set project_id and bucket_name in terraform.tfvars
set -a; source ~/.nebius/nixnet-larry.env; source ~/.nebius/s3-access-key.env; set +a

make preflight
make init && make validate
make plan
make apply HOURS=2

# Check countdown and connect
make status
eval "$(make kubeconfig)" && kubectl get nodes

# Tear down immediately when done
make destroy
```

---

## Living Demo Playbook (Google Slides)

- **Google Slides URL:** https://docs.google.com/presentation/d/1daNcwxuPh1UmN8UwgKjiLuijY-aBkepfqLxaO39V-og/edit
- **Drive path:** `gdrive:Nebius/Nebius-Customer-Zero-Demo-Playbook.pptx`
- **Source script:** [`docs/demo_playbook_deck.py`](docs/demo_playbook_deck.py) (built with `super-preso`, `0 errors / 0 warnings`; update in place as we build and re-upload via `rclone copyto ... --drive-import-formats pptx` to preserve the permanent URL).

## References

- Official Nebius Terraform Provider Docs: https://docs.nebius.com/terraform-provider
- Nebius CLI Billing Reference: https://docs.nebius.com/cli/reference/billing
- Provider Registry: `registry.terraform.io/nebius/nebius`
- Nebius Solutions Library (MK8s / Soperator / Ray): https://github.com/nebius/nebius-solutions-library
