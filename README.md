<!-- =====================================================================
     BANNER PLACEHOLDER
     Drop hero banner image at docs/banner.png and uncomment:
     ![Nebius Customer Zero Banner](docs/banner.png)
     ===================================================================== -->

# Nebius Customer Zero

Terraform / OpenTofu infrastructure scaffold for Fred's **Customer Zero** demo on Nebius AI Cloud (`us-central1`) using Managed Kubernetes (MK8s) on NVIDIA H200 SXM GPUs.

## Architecture

- **VPC & Subnet** (`modules/vpc`): Dedicated `nebius_vpc_v1_network` and `nebius_vpc_v1_subnet` (inherits Nebius default pools or takes an optional `subnet_cidr`).
- **Managed Kubernetes** (`modules/mk8s`): `nebius_mk8s_v1_cluster` with configurable Kubernetes version, etcd size (default `1` for demo), and optional public API CIDR allowlist.
- **GPU Node Group** (`modules/gpu-node-group`): `nebius_mk8s_v1_node_group` on `gpu-h200-sxm`:
  - Defaults to **1x H200** (`1gpu-16vcpu-200gb`), switchable to **8x H200** (`8gpu-128vcpu-1600gb`) with an attached `nebius_compute_v1_gpu_cluster` over InfiniBand (`us-central1-a`).
  - Supports **preemptible (spot)** instances, either following live spot market price (`follows_spot_price`) or capped by a `nebius_billing_v1_pricing_policy` (`spot_pricing_policy`) using `gpu_preemptible_max_price_usd`.
- **Object Storage** (`modules/object-storage`): `nebius_storage_v1_bucket` for model weights, checkpoints, and demo artifacts (default 500 GiB cap).
- **Kubeconfig Outputs** (`outputs.tf`): Outputs both the `nebius mk8s cluster get-credentials` one-liner and a sensitive `kubeconfig_yaml` template.

## Budget Guard & Cost Guardrails

> **H200 GPUs bill continuously while nodes exist.** With a $100 prepaid balance, this repo enforces local cost guardrails before every `plan` and `apply`.

### 1. Cost Estimate & Anti-Bypass Guards (`make cost-estimate` / `make plan`)
- `make plan` automatically runs `scripts/cost-guard.sh estimate` **before** invoking OpenTofu/Terraform, printing the hourly and 24-hour GPU cost estimate for the active `gpu_preset`, node count, and pricing mode.
- **Autoscaling aware:** When `gpu_autoscaling` is set in `terraform.tfvars`, the estimator uses `gpu_autoscaling.max_node_count` (worst-case ceiling) instead of `gpu_node_count`.
- **No silent overrides:** All configuration belongs in `terraform.tfvars`. The estimator **refuses to run** if:
  - any `TF_VAR_gpu_*` environment variable is set,
  - `-var` or `-var-file` flags are passed via `EXTRA_ARGS` or `TF_ARGS`, or
  - any `*.auto.tfvars` or `*.auto.tfvars.json` file exists in the repo root.
- Because the `nebius` CLI is not installed on `larry`, estimates are computed from the static price table in [`pricing.json`](pricing.json) (**1x H200 on-demand ~$5.40/GPU-hr**, **8x H200 on-demand ~$43.20/hr**). When `gpu_preemptible = true` and `gpu_preemptible_max_price_usd` is set, the estimate uses your per-GPU max-price ceiling.
- **Estimate only:** GPU compute only (excludes MK8s control plane, boot disks, and object storage). Always verify live rates in the Nebius Console.

### 2. Hard Budget Cap, Preflight Gate & Failure-Safe Auto-Destroy (`make apply HOURS=<n>`)
`make apply` runs four safety checks in strict order before touching the cloud:
1. **Requires `HOURS=<n>`** and verifies `hourly_estimate * HOURS <= BUDGET_USD` (default `100`; override explicitly with `BUDGET_USD=<n>` if you top up). Refuses immediately if missing, invalid, over budget, or if any override bypass is detected.
2. **Runs `make preflight`** before any `tofu`/`terraform` command. Stops immediately if credentials, key permissions, `terraform.tfvars`, or git hygiene fail.
3. **Failure-safe auto-destroy:** Runs `tofu apply` and captures its exit code:
   - On success (`exit 0`), schedules `nebius-customer-zero-autodestroy.timer` for `HOURS`.
   - On failure (`exit != 0`), inspects `tofu state list`. If state is **non-empty** (partial resources may already be billing), prints a loud warning, still schedules `nebius-customer-zero-autodestroy.timer` for `HOURS`, and exits with apply's non-zero code. If state is empty, skips scheduling and exits non-zero.
4. **Persistent timer auth (`EnvironmentFile=`):** Before scheduling, `cost-guard.sh` verifies auth is complete (refuses loudly if incomplete) and writes only the auth variable names and expanded file paths (never key contents) to `~/.nebius/customer-zero-autodestroy.env` (`chmod 600`, directory `chmod 700`), outside the repo. The `systemd-run --user` unit loads it via `--property=EnvironmentFile=...`, so the timer does not depend on ephemeral shell env vars. `make cancel-timer` stops the timer and removes that generated env file (never touching your key file).

### 3. Preflight Checks (`make preflight`)
Run `make preflight` before your first `plan`/`apply` (it also runs automatically inside `make apply`). It verifies:
1. **3-var Service Account auth** (`NEBIUS_SA_ID`, `NEBIUS_SA_PUBLIC_KEY_ID`, `NEBIUS_SA_PRIVATE_KEY_FILE` with `~` expansion, `chmod 600`, and no `PENDING`/`REPLACE_ME` placeholders) **or** `NEBIUS_SA_CREDENTIALS_FILE` (or `sa_credentials_file` in `terraform.tfvars`) with `chmod 600`.
2. `terraform.tfvars` exists and no longer contains `REPLACE_ME` placeholders.
3. **Object Storage S3 env file (warn-only):** Checks `~/.nebius/s3-access-key.env` exists with dir `700`, file `600`, and all 4 expected variable names present (never prints values; emits `WARN` rather than `FAIL` since S3 keys are only needed for Object Storage usage).
4. No Terraform state (`*.tfstate*`), plan files (`*.tfplan`, `tfplan.out`), local `*.tfvars`, or credential/key files are tracked in git.

### 4. Operational Gotchas & Caveats
- **Preemptible Pricing Policy lock:** Nebius `nebius_billing_v1_pricing_policy` **cannot be modified or deleted while any VM is running under it** (`status.running_vm_count > 0` returns `FAILED_PRECONDITION`). To change `gpu_preemptible_max_price_usd` or switch off a spot pricing policy, scale `gpu_node_count = 0` or destroy the GPU node group first.
- **Auto-destroy timer caveat:** `nebius-customer-zero-autodestroy.timer` runs in `larry`'s user systemd manager (`systemd-run --user --on-active`). It **only fires if `larry` stays powered on and user systemd lingering is enabled** (`Linger=yes`, verified enabled on `larry` via `loginctl show-user "$USER" -p Linger`). If `larry` reboots or is shut down before the timer fires, transient `systemd-run` timers do not survive reboot. Treat the timer as a local safety net, not a cloud-side kill switch: **set a Nebius Console billing alert** and run `make destroy` as soon as your demo session ends.
- **Start small:** Keep `gpu_preset = "1gpu-16vcpu-200gb"` and `gpu_node_count = 1` until workloads are verified. Only switch to `8gpu-128vcpu-1600gb` + `enable_infiniband_gpu_cluster = true` for multi-GPU/multi-node runs (~$43.20/hr burns $100 in ~2.3 hours).
- **Object Storage Cap:** `bucket_max_size_bytes` defaults to 500 GiB (`536870912000`).

## Credentials & Required IDs (3-Var Setup)

Fred's setup uses the **3-var Service Account method** (see committed [`env.example`](env.example), which contains no secrets).

> **Pending from Fred:** The Service Account authorized key for **NixNet:Larry** (`serviceaccount-u00ha4jtw345g9krvd`, `editors` group, project `default-project-us-central1`) is still pending: private key at `~/.nebius/nixnet-larry.pem` (`chmod 600`) and its public key ID (`NEBIUS_SA_PUBLIC_KEY_ID`).

```bash
# Ensure ~/.nebius is 700 and your private key is 600 (NEVER commit keys or .env)
chmod 700 "$HOME/.nebius"
chmod 600 "$HOME/.nebius/nixnet-larry.pem"

export NEBIUS_SA_ID="serviceaccount-u00ha4jtw345g9krvd"
export NEBIUS_SA_PUBLIC_KEY_ID="publickey-YOUR_KEY_ID"
export NEBIUS_SA_PRIVATE_KEY_FILE="~/.nebius/nixnet-larry.pem"
```

*(Option A with a single `NEBIUS_SA_CREDENTIALS_FILE` JSON file at `chmod 600` is also supported.)*

### Object Storage (S3-Compatible) Credentials

Object Storage access keys live outside this repo at `~/.nebius/s3-access-key.env` (directory `700`, file `600`) and export `NEBIUS_S3_ACCESS_KEY_ID`, `NEBIUS_S3_SECRET_ACCESS_KEY`, `AWS_ACCESS_KEY_ID`, and `AWS_SECRET_ACCESS_KEY`. **Never commit this file.**

Load them into your shell when working with S3 / Object Storage:

```bash
set -a; source ~/.nebius/s3-access-key.env; set +a
```

Then copy `terraform.tfvars.example` to `terraform.tfvars` and set:
- `project_id`: Your Nebius Project ID for `default-project-us-central1` (`nebius iam project list` or Nebius Console).
- `bucket_name`: A globally unique bucket name.

## Make Targets

| Target | What it does |
| --- | --- |
| `make preflight` | Checks 3-var SA credentials (with `~` expansion and `chmod 600`) or credentials file, `terraform.tfvars`, and clean git state |
| `make cost-estimate` | Prints hourly and 24-hour GPU cost estimate from `pricing.json` (blocks `TF_VAR_gpu_*`, `-var`, `*.auto.tfvars*`) |
| `make init` | Initializes OpenTofu/Terraform providers and modules |
| `make fmt` / `make fmt-check` | Formats or checks `.tf` formatting recursively |
| `make validate` | Validates HCL syntax and provider schemas |
| `make plan` | Prints cost estimate + budget guard, then writes `tfplan.out` |
| `make apply HOURS=<n> [BUDGET_USD=100]` | Enforces `HOURS`, `BUDGET_USD`, and `preflight`, runs apply, and schedules `nebius-customer-zero-autodestroy.timer` (even on partial-apply failure with non-empty state) |
| `make status` | Shows current cost estimate, pending auto-destroy timer, `EnvironmentFile` status, and user systemd linger state |
| `make cancel-timer` | Cancels any pending `nebius-customer-zero-autodestroy.timer` and removes the generated timer env file |
| `make destroy` | Tears down all cloud resources and cancels any pending auto-destroy timer |
| `make kubeconfig` | Prints the `nebius mk8s cluster get-credentials` command |
| `make clean` | Removes local `tfplan.out` |

## Quickstart

```bash
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your default-project-us-central1 project_id and bucket_name
# Export the 3 vars from env.example (replacing publickey-PENDING with your real public key ID)

make preflight
make init
make validate
make plan
make apply HOURS=2

# Check countdown and cost estimate
make status

# Fetch kubeconfig via Nebius CLI
eval "$(make kubeconfig)"
kubectl get nodes

# Tear down early when done (also cancels the auto-destroy timer)
make destroy
```

## Living Demo Playbook (Google Slides)

- **Google Slides URL:** https://docs.google.com/presentation/d/1daNcwxuPh1UmN8UwgKjiLuijY-aBkepfqLxaO39V-og/edit
- **Drive path:** `gdrive:Nebius/Nebius-Customer-Zero-Demo-Playbook.pptx`
- **Source script:** [`docs/demo_playbook_deck.py`](docs/demo_playbook_deck.py) (built with `super-preso`; update in place as we add live workloads, benchmarks, and screenshots, then re-upload via `rclone copyto ... --drive-import-formats pptx` to keep the same Slides URL).

## References

- Official Nebius Terraform Provider Docs: https://docs.nebius.com/terraform-provider
- Nebius CLI Billing Reference: https://docs.nebius.com/cli/reference/billing
- Provider Registry: `registry.terraform.io/nebius/nebius`
- Nebius Solutions Library (MK8s recipes): https://github.com/nebius/nebius-solutions-library
