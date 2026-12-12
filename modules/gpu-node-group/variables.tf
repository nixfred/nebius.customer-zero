variable "parent_id" {
  description = "Nebius Project ID (used for the optional InfiniBand GPU cluster and spot pricing policy)."
  type        = string
}

variable "cluster_id" {
  description = "Managed Kubernetes cluster ID (used as parent_id for nebius_mk8s_v1_node_group)."
  type        = string
}

variable "subnet_id" {
  description = "VPC subnet ID for the GPU worker nodes."
  type        = string
}

variable "name" {
  description = "Name of the GPU node group."
  type        = string
}

variable "platform" {
  description = "Nebius Compute GPU platform."
  type        = string
  default     = "gpu-h200-sxm"
}

variable "preset" {
  description = "GPU node preset. Start with \"1gpu-16vcpu-200gb\" (1x H200); switch to \"8gpu-128vcpu-1600gb\" (8x H200) for full HGX + InfiniBand."
  type        = string
  default     = "1gpu-16vcpu-200gb"

  validation {
    condition = contains([
      "1gpu-16vcpu-200gb",
      "8gpu-128vcpu-1600gb",
    ], var.preset)
    error_message = "preset must be \"1gpu-16vcpu-200gb\" (1x H200) or \"8gpu-128vcpu-1600gb\" (8x H200)."
  }
}

variable "fixed_node_count" {
  description = "Fixed number of GPU nodes when autoscaling is null."
  type        = number
  default     = 1

  validation {
    condition     = var.fixed_node_count >= 0
    error_message = "fixed_node_count must be >= 0."
  }
}

variable "autoscaling" {
  description = "Optional Cluster Autoscaler bounds. When set, overrides fixed_node_count."
  type = object({
    min_node_count     = number
    max_node_count     = number
    initial_node_count = optional(number)
  })
  default = null
}

variable "kubernetes_version" {
  description = "Optional Kubernetes minor version for the node group (matches cluster if omitted)."
  type        = string
  default     = null
}

variable "enable_gpu_cluster" {
  description = "Attach nodes to a Nebius Compute InfiniBand GPU cluster. Requires the 8x H200 preset (8gpu-128vcpu-1600gb)."
  type        = bool
  default     = false
}

variable "infiniband_fabric" {
  description = "Physical InfiniBand fabric identifier in the target region (e.g., \"us-central1-a\" for H200 NVLink in us-central1)."
  type        = string
  default     = "us-central1-a"
}

variable "preemptible" {
  description = "Run GPU worker nodes as preemptible (spot) instances to reduce demo cost."
  type        = bool
  default     = false
}

variable "preemptible_max_price_usd" {
  description = "Optional per-GPU hourly max price in USD with 3 decimal places (e.g., \"2.500\"). Only used when preemptible = true. Leave null to follow live spot market price without a cap."
  type        = string
  default     = null

  validation {
    condition     = var.preemptible_max_price_usd == null ? true : can(regex("^[0-9]+\\.[0-9]{3}$", var.preemptible_max_price_usd))
    error_message = "preemptible_max_price_usd must be a USD string with three decimal places, e.g. \"2.500\"."
  }
}

variable "gpu_drivers_preset" {
  description = "Preinstalled NVIDIA driver preset (e.g., \"cuda13.0\" or \"cuda12.8\" on ubuntu24.04)."
  type        = string
  default     = "cuda13.0"
}

variable "node_os" {
  description = "Node OS image identifier (e.g., \"ubuntu24.04\"). Required when gpu_drivers_preset is set."
  type        = string
  default     = "ubuntu24.04"
}

variable "enable_dra" {
  description = "Enable Kubernetes Dynamic Resource Allocation (DRA) for GPU nodes (and DRANet RDMA when attached to a GPU cluster)."
  type        = bool
  default     = false
}

variable "boot_disk_size_gib" {
  description = "Boot disk size in GiB for each GPU worker node."
  type        = number
  default     = 200
}

variable "boot_disk_type" {
  description = "Boot disk type: NETWORK_SSD, NETWORK_SSD_IO_M3, NETWORK_SSD_NON_REPLICATED, or NETWORK_HDD."
  type        = string
  default     = "NETWORK_SSD"
}

variable "enable_public_ip" {
  description = "Assign a public IPv4 address to each GPU node network interface."
  type        = bool
  default     = false
}

variable "node_labels" {
  description = "Kubernetes node labels applied to nodes in this group."
  type        = map(string)
  default     = {}
}

variable "taints" {
  description = "Kubernetes node taints applied to GPU nodes. Empty by default for single-node GPU-only demos (so cilium-operator and coredns can schedule); add nvidia.com/gpu=present:NO_SCHEDULE when pairing with a dedicated CPU system node group."
  type = list(object({
    key    = string
    value  = string
    effect = string
  }))
  default = []
}

variable "labels" {
  description = "Additional Nebius resource labels."
  type        = map(string)
  default     = {}
}
