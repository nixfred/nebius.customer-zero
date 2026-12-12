variable "parent_id" {
  description = "Nebius Project ID (scoped to the target region, e.g., us-central1)."
  type        = string
}

variable "network_name" {
  description = "Name of the VPC network."
  type        = string
}

variable "subnet_name" {
  description = "Name of the VPC subnet."
  type        = string
}

variable "subnet_cidr" {
  description = "Optional custom private IPv4 CIDR block for the subnet (e.g., \"10.20.0.0/20\"). Leave null to inherit the network's default private pools."
  type        = string
  default     = null
}

variable "labels" {
  description = "Additional labels to apply to VPC resources."
  type        = map(string)
  default     = {}
}
