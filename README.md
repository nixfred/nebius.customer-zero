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

### 1. Cost Estimate (`make cost-estimate` / `make plan`)
- `make plan` automatically runs `scripts/cost-guard.sh estimate` **before** invoking OpenTofu/Terraform, printing the hourly and 24-hour GPU cost estimate for the active `gpu_preset`, `gpu_node_count`, and pricing mode.
- Because the `nebius` CLI is not installed on `larry`, estimates are computed from the static price table in [`pricing.json`](pricing.json) (**1x H200 on-demand ~$5.40/GPU-hr**, **8x H200 on-demand ~$43.20/hr**). When `gpu_preemptible = true` and `gpu_preemptible_max_price_usd` is set, the estimate uses your per-GPU max-price ceiling.
- **Estimate only:** GPU compute only (excludes MK8s control plane, boot disks, and object storage). Always verify live rates in the Nebius Console.

### 2. Hard Budget Cap & Auto-Destroy Timer (`make apply HOURS=<n>`)
- `make apply` **refuses to run** unless you pass an explicit positive `HOURS=<n>` (for example, `make apply HOURS=2`).
- Before running any `tofu`/`terraform` command, it computes `hourly_estimate * HOURS` and **refuses** if that exceeds `BUDGET_USD` (default `100`; override explicitly with `BUDGET_USD=<n>` if you top up your balance).
- Immediately after a successful `apply`, it schedules a user systemd timer (`nebius-customer-zero-autodestroy.timer`) via `systemd-run --user --on-active` to run `tofu destroy -auto-approve` on the full stack after `HOURS`.
- Use `make status` to check the current estimate and pending destroy countdown, and `make cancel-timer` to cancel it (for example, if you are extending a demo or tearing down manually with `make destroy`).

### 3. Preflight Checks (`make preflight`)
Run `make preflight` before your first `plan`/`apply`. It verifies:
1. `NEBIUS_SA_CREDENTIALS_FILE` (or `sa_credentials_file` in `terraform.tfvars`) exists with `chmod 600` permissions, **or** the trio `NEBIUS_SA_ID` + `NEBIUS_SA_PUBLIC_KEY_ID` + `NEBIUS_SA_PRIVATE_KEY_FILE` (with `chmod 600`) is set.
2. `terraform.tfvars` exists and no longer contains `REPLACE_ME` placeholders.
3. No Terraform state (`*.tfstate*`), plan files (`*.tfplan`, `tfplan.out`), local `*.tfvars`, or credential/key files are tracked in git.

### 4. Operational Gotchas & Caveats
- **Preemptible Pricing Policy lock:** Nebius `nebius_billing_v1_pricing_policy` **cannot be modified or deleted while any VM is running under it** (`status.running_vm_count > 0` returns `FAILED_PRECONDITION`). To change `gpu_preemptible_max_price_usd` or switch off a spot pricing policy, scale `gpu_node_count = 0` or destroy the GPU node group first.
- **Auto-destroy timer caveat:** `nebius-customer-zero-autodestroy.timer` runs in `larry`'s user systemd manager (`systemd-run --user --on-active`). It **only fires if `larry` stays powered on and user systemd lingering is enabled** (`Linger=yes`, verified enabled on `larry` via `loginctl show-user "$USER" -p Linger`). If `larry` reboots or is shut down before the timer fires, transient `systemd-run` timers do not survive reboot. Treat the timer as a local safety net, not a cloud-side kill switch: **set a Nebius Console billing alert** and run `make destroy` as soon as your demo session ends.
- **Start small:** Keep `gpu_preset = "1gpu-16vcpu-200gb"` and `gpu_node_count = 1` until workloads are verified. Only switch to `8gpu-128vcpu-1600gb` + `enable_infiniband_gpu_cluster = true` for multi-GPU/multi-node runs (~$43.20/hr burns $100 in ~2.3 hours).
- **Object Storage Cap:** `bucket_max_size_bytes` defaults to 500 GiB (`536870912000`).

## Credentials & Required IDs

Authentication uses a Nebius **Service Account** key (never commit keys or `terraform.tfvars`; both are in `.gitignore`). Lock key file permissions to `600`.

Choose **Option A** (single credentials JSON file) or **Option B** (separate env vars):

```bash
# Option A: credentials JSON file
chmod 600 "$HOME/.nebius/customer-zero-sa.json"
export NEBIUS_SA_CREDENTIALS_FILE="$HOME/.nebius/customer-zero-sa.json"

# Option B: individual service account fields
chmod 600 "$HOME/.nebius/customer-zero-sa-private.pem"
export NEBIUS_SA_ID="serviceaccount-u00..."
export NEBIUS_SA_PUBLIC_KEY_ID="publickey-u00..."
export NEBIUS_SA_PRIVATE_KEY_FILE="$HOME/.nebius/customer-zero-sa-private.pem"
```

Then copy `terraform.tfvars.example` to `terraform.tfvars` and set:
- `project_id`: Your Nebius Project ID in `us-central1` (`nebius iam project list`).
- `bucket_name`: A globally unique bucket name.

## Make Targets

| Target | What it does |
| --- | --- |
| `make preflight` | Checks SA credentials (`chmod 600`), `terraform.tfvars`, and confirms no secrets/state/plans/tfvars are tracked in git |
| `make cost-estimate` | Prints hourly and 24-hour GPU cost estimate from `pricing.json` |
| `make init` | Initializes OpenTofu/Terraform providers and modules |
| `make fmt` / `make fmt-check` | Formats or checks `.tf` formatting recursively |
| `make validate` | Validates HCL syntax and provider schemas |
| `make plan` | Prints cost estimate + budget guard, then writes `tfplan.out` |
| `make apply HOURS=<n> [BUDGET_USD=100]` | Enforces `HOURS` and `BUDGET_USD` cap before running apply, then schedules `nebius-customer-zero-autodestroy.timer` |
| `make status` | Shows current cost estimate, pending auto-destroy timer, and user systemd linger state |
| `make cancel-timer` | Cancels any pending `nebius-customer-zero-autodestroy.timer` |
| `make destroy` | Tears down all cloud resources and cancels any pending auto-destroy timer |
| `make kubeconfig` | Prints the `nebius mk8s cluster get-credentials` command |
| `make clean` | Removes local `tfplan.out` |

## Quickstart

```bash
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your project_id and bucket_name
# Export NEBIUS_SA_CREDENTIALS_FILE (chmod 600) or Option B env vars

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

## References

- Official Nebius Terraform Provider Docs: https://docs.nebius.com/terraform-provider
- Nebius CLI Billing Reference: https://docs.nebius.com/cli/reference/billing
- Provider Registry: `registry.terraform.io/nebius/nebius`
- Nebius Solutions Library (MK8s recipes): https://github.com/nebius/nebius-solutions-library
