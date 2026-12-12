variable "parent_id" {
  description = "Nebius Project ID where the Managed Kubernetes cluster will be created."
  type        = string
}

variable "cluster_name" {
  description = "Name of the Managed Kubernetes cluster."
  type        = string
}

variable "subnet_id" {
  description = "VPC subnet ID for the cluster control plane."
  type        = string
}

variable "kubernetes_version" {
  description = "Desired Kubernetes minor version (e.g., \"1.31\"). Leave null to use Nebius default."
  type        = string
  default     = null
}

variable "etcd_cluster_size" {
  description = "Number of etcd instances in the control plane (1 for dev/demo, 3 for HA)."
  type        = number
  default     = 1

  validation {
    condition     = contains([1, 3], var.etcd_cluster_size)
    error_message = "etcd_cluster_size must be 1 or 3."
  }
}

variable "enable_public_endpoint" {
  description = "Expose a public Kubernetes API endpoint for external kubectl access."
  type        = bool
  default     = true
}

variable "control_plane_allowed_cidrs" {
  description = "Optional CIDR allowlist for the public Kubernetes API endpoint. Empty list allows all IPs."
  type        = list(string)
  default     = []
}

variable "service_cidrs" {
  description = "Optional CIDR blocks for Kubernetes Services (e.g., [\"10.96.0.0/16\"]). Leave null for Nebius default."
  type        = list(string)
  default     = null
}

variable "labels" {
  description = "Additional labels for the Managed Kubernetes cluster."
  type        = map(string)
  default     = {}
}
