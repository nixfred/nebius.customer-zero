# --- VPC ---

output "vpc_network_id" {
  description = "VPC network ID."
  value       = module.vpc.network_id
}

output "vpc_subnet_id" {
  description = "VPC subnet ID."
  value       = module.vpc.subnet_id
}

# --- Managed Kubernetes & Kubeconfig ---

output "cluster_id" {
  description = "Managed Kubernetes cluster ID."
  value       = module.mk8s.cluster_id
}

output "cluster_public_endpoint" {
  description = "Public Kubernetes API server endpoint (host/IP)."
  value       = module.mk8s.control_plane_public_endpoint
}

output "cluster_private_endpoint" {
  description = "Private VPC Kubernetes API server endpoint (host/IP)."
  value       = module.mk8s.control_plane_private_endpoint
}

output "cluster_ca_certificate" {
  description = "PEM-encoded Cluster CA certificate."
  value       = module.mk8s.cluster_ca_certificate
  sensitive   = true
}

output "kubeconfig_command" {
  description = "Recommended Nebius CLI command to merge cluster credentials into ~/.kube/config."
  value       = "nebius mk8s cluster get-credentials --id ${module.mk8s.cluster_id} --external"
}

output "kubeconfig_yaml" {
  description = "Ready-to-use kubeconfig YAML template (replace token with `nebius iam get-access-token` or use kubeconfig_command)."
  sensitive   = true
  value = module.mk8s.control_plane_public_endpoint != null && module.mk8s.cluster_ca_certificate != null ? yamlencode({
    apiVersion = "v1"
    kind       = "Config"
    clusters = [
      {
        name = module.mk8s.cluster_name
        cluster = {
          server                     = startswith(module.mk8s.control_plane_public_endpoint, "https://") ? module.mk8s.control_plane_public_endpoint : "https://${module.mk8s.control_plane_public_endpoint}"
          certificate-authority-data = base64encode(module.mk8s.cluster_ca_certificate)
        }
      }
    ]
    contexts = [
      {
        name = module.mk8s.cluster_name
        context = {
          cluster = module.mk8s.cluster_name
          user    = "${module.mk8s.cluster_name}-user"
        }
      }
    ]
    "current-context" = module.mk8s.cluster_name
    users = [
      {
        name = "${module.mk8s.cluster_name}-user"
        user = {
          token = "<RUN: nebius iam get-access-token>"
        }
      }
    ]
  }) : null
}

# --- GPU Node Group ---

output "gpu_node_group_id" {
  description = "GPU node group ID."
  value       = module.gpu_node_group.node_group_id
}

output "gpu_preset" {
  description = "Active H200 GPU preset."
  value       = module.gpu_node_group.preset
}

output "gpu_cluster_id" {
  description = "InfiniBand GPU cluster ID (null when running 1x H200 without InfiniBand)."
  value       = module.gpu_node_group.gpu_cluster_id
}

output "spot_pricing_policy_id" {
  description = "Billing PricingPolicy ID for preemptible max price (null unless preemptible + max price are enabled)."
  value       = module.gpu_node_group.spot_pricing_policy_id
}

# --- Object Storage ---

output "bucket_id" {
  description = "Object Storage bucket ID."
  value       = module.object_storage.bucket_id
}

output "bucket_name" {
  description = "Object Storage bucket name."
  value       = module.object_storage.bucket_name
}

output "bucket_s3_endpoint" {
  description = "S3-compatible endpoint URL for the bucket."
  value       = module.object_storage.s3_endpoint
}
