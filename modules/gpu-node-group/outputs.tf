output "node_group_id" {
  description = "ID of the GPU Managed Kubernetes node group."
  value       = nebius_mk8s_v1_node_group.this.id
}

output "node_group_name" {
  description = "Name of the GPU Managed Kubernetes node group."
  value       = nebius_mk8s_v1_node_group.this.name
}

output "gpu_cluster_id" {
  description = "ID of the InfiniBand GPU cluster (null when enable_gpu_cluster = false)."
  value       = try(nebius_compute_v1_gpu_cluster.this[0].id, null)
}

output "spot_pricing_policy_id" {
  description = "ID of the Billing PricingPolicy capping spot max price (null unless preemptible = true and preemptible_max_price_usd is set)."
  value       = try(nebius_billing_v1_pricing_policy.spot[0].id, null)
}

output "preset" {
  description = "Configured GPU node preset."
  value       = var.preset
}
