variable "project_id" {
  description = "Nebius Project ID in us-central1 (format: project-u00...). Obtain via `nebius iam project list` or the Nebius Console."
  type        = string
}

variable "sa_credentials_file" {
  description = "Optional local path to a Nebius service account credentials JSON file. Leave null to read from NEBIUS_SA_CREDENTIALS_FILE or NEBIUS_SA_ID / NEBIUS_SA_PUBLIC_KEY_ID / NEBIUS_SA_PRIVATE_KEY_FILE env vars."
  type        = string
  default     = null
}

variable "region" {
  description = "Nebius Cloud region for Customer Zero."
  type        = string
  default     = "us-central1"
}

variable "name_prefix" {
  description = "Prefix applied to all created Nebius resources."
  type        = string
  default     = "customer-zero"
}

variable "default_labels" {
  description = "Extra labels merged onto all Nebius resources."
  type        = map(string)
  default     = {}
}

# --- VPC / Subnet ---

variable "subnet_cidr" {
  description = "Optional custom private IPv4 CIDR for the subnet (e.g., \"10.20.0.0/20\"). Leave null to inherit Nebius default VPC pools."
  type        = string
  default     = null
}

# --- Managed Kubernetes (MK8s) ---

variable "kubernetes_version" {
  description = "Kubernetes minor version (e.g., \"1.31\"). Leave null to use Nebius default."
  type        = string
  default     = null
}

variable "etcd_cluster_size" {
  description = "Control plane etcd size: 1 for demo, 3 for HA."
  type        = number
  default     = 1
}

variable "enable_public_endpoint" {
  description = "Expose a public Kubernetes API endpoint."
  type        = bool
  default     = true
}

variable "control_plane_allowed_cidrs" {
  description = "Optional CIDR allowlist for the public Kubernetes API endpoint (e.g., [\"YOUR_IP/32\"]). Empty allows all IPs."
  type        = list(string)
  default     = []
}

variable "service_cidrs" {
  description = "Optional Kubernetes Service CIDRs. Leave null for Nebius default."
  type        = list(string)
  default     = null
}

# --- GPU Node Group (H200) ---

variable "gpu_platform" {
  description = "Nebius GPU compute platform."
  type        = string
  default     = "gpu-h200-sxm"
}

variable "gpu_preset" {
  description = "GPU node preset: start with \"1gpu-16vcpu-200gb\" (1x H200); switch to \"8gpu-128vcpu-1600gb\" (8x H200) when enabling InfiniBand."
  type        = string
  default     = "1gpu-16vcpu-200gb"
}

variable "gpu_node_count" {
  description = "Fixed number of GPU worker nodes (ignored when gpu_autoscaling is set)."
  type        = number
  default     = 1
}

variable "gpu_autoscaling" {
  description = "Optional autoscaling configuration for the GPU node group."
  type = object({
    min_node_count     = number
    max_node_count     = number
    initial_node_count = optional(number)
  })
  default = null
}

variable "enable_infiniband_gpu_cluster" {
  description = "Create a Nebius Compute InfiniBand GPU cluster and attach the GPU node group to it. Requires gpu_preset = \"8gpu-128vcpu-1600gb\"."
  type        = bool
  default     = false
}

variable "infiniband_fabric" {
  description = "InfiniBand fabric identifier in us-central1 (e.g., \"us-central1-a\" for H200 NVLink)."
  type        = string
  default     = "us-central1-a"
}

variable "gpu_preemptible" {
  description = "Use preemptible (spot) GPU instances."
  type        = bool
  default     = false
}

variable "gpu_preemptible_max_price_usd" {
  description = "Optional per-GPU hourly max price cap in USD with 3 decimals (e.g., \"2.500\"). Applies when gpu_preemptible = true."
  type        = string
  default     = null
}

variable "gpu_drivers_preset" {
  description = "Preinstalled NVIDIA driver preset for the node image (e.g., \"cuda13.0\" or \"cuda12.8\" on ubuntu24.04). Set to null only if installing NVIDIA GPU Operator or DRA manually."
  type        = string
  default     = "cuda13.0"
}

variable "gpu_enable_dra" {
  description = "Enable Kubernetes Dynamic Resource Allocation (DRA) on the GPU node group."
  type        = bool
  default     = false
}

variable "gpu_boot_disk_size_gib" {
  description = "Boot disk size in GiB per GPU worker node."
  type        = number
  default     = 200
}

variable "gpu_enable_public_ip" {
  description = "Assign public IPv4 addresses to GPU worker nodes."
  type        = bool
  default     = false
}

# --- Object Storage ---

variable "bucket_name" {
  description = "Globally unique Object Storage bucket name (e.g., \"nixfred-customer-zero-artifacts\")."
  type        = string
}

variable "bucket_max_size_bytes" {
  description = "Hard size cap for the bucket in bytes (default 500 GiB budget guard; 0 = unlimited)."
  type        = number
  default     = 536870912000
}

variable "bucket_versioning_policy" {
  description = "Bucket versioning policy: DISABLED, ENABLED, or SUSPENDED."
  type        = string
  default     = "DISABLED"
}
