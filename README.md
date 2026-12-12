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

## Budget Guard

> **H200 GPUs bill continuously while nodes exist.** Treat every demo session as ephemeral.

1. **Start at 1x H200** (`gpu_preset = "1gpu-16vcpu-200gb"`, `gpu_node_count = 1`) until the cluster, storage, and workloads are verified.
2. **Switch to 8x H200 + InfiniBand** only when running multi-GPU or multi-node benchmarks (`gpu_preset = "8gpu-128vcpu-1600gb"`, `enable_infiniband_gpu_cluster = true`).
3. **Use Preemptible + Max Price** for non-critical runs: set `gpu_preemptible = true` and `gpu_preemptible_max_price_usd = "2.500"` (adjust to current `us-central1` spot rate; Nebius requires 3 decimal places).
4. **Object Storage Cap**: `bucket_max_size_bytes` defaults to 500 GiB (`536870912000`) to prevent runaway artifact uploads.
5. **Tear down immediately after demos**: run `make destroy` and verify zero running GPU nodes in the Nebius Console.
6. **Set a Nebius Billing Alert** in the Nebius Console before your first `make apply`.

## Credentials & Required IDs

Authentication uses a Nebius **Service Account** key (never commit keys or `terraform.tfvars`; both are in `.gitignore`).

Choose **Option A** (single credentials JSON file) or **Option B** (separate env vars):

```bash
# Option A: credentials JSON file
export NEBIUS_SA_CREDENTIALS_FILE="$HOME/.nebius/customer-zero-sa.json"

# Option B: individual service account fields
export NEBIUS_SA_ID="serviceaccount-u00..."
export NEBIUS_SA_PUBLIC_KEY_ID="publickey-u00..."
export NEBIUS_SA_PRIVATE_KEY_FILE="$HOME/.nebius/customer-zero-sa-private.pem"
```

Then copy `terraform.tfvars.example` to `terraform.tfvars` and set:
- `project_id`: Your Nebius Project ID in `us-central1` (`nebius iam project list`).
- `bucket_name`: A globally unique bucket name.

## Quickstart

```bash
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your project_id and bucket_name
# Export NEBIUS_SA_CREDENTIALS_FILE (or Option B env vars)

make init
make validate
make plan
make apply

# Fetch kubeconfig via Nebius CLI
eval "$(make kubeconfig)"
kubectl get nodes

# Tear down when done
make destroy
```

## References

- Official Nebius Terraform Provider Docs: https://docs.nebius.com/terraform-provider
- Provider Registry: `registry.terraform.io/nebius/nebius`
- Nebius Solutions Library (MK8s recipes): https://github.com/nebius/nebius-solutions-library
