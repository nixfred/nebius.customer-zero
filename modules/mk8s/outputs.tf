output "cluster_id" {
  description = "ID of the Managed Kubernetes cluster."
  value       = nebius_mk8s_v1_cluster.this.id
}

output "cluster_name" {
  description = "Name of the Managed Kubernetes cluster."
  value       = nebius_mk8s_v1_cluster.this.name
}

output "control_plane_public_endpoint" {
  description = "Public Kubernetes API endpoint (DNS/IP without scheme)."
  value       = try(nebius_mk8s_v1_cluster.this.status.control_plane.endpoints.public_endpoint, null)
}

output "control_plane_private_endpoint" {
  description = "Private VPC Kubernetes API endpoint (DNS/IP without scheme)."
  value       = try(nebius_mk8s_v1_cluster.this.status.control_plane.endpoints.private_endpoint, null)
}

output "cluster_ca_certificate" {
  description = "PEM-encoded Cluster CA certificate for TLS verification."
  value       = try(nebius_mk8s_v1_cluster.this.status.control_plane.auth.cluster_ca_certificate, null)
  sensitive   = true
}

output "kubernetes_version" {
  description = "Observed Kubernetes control plane version."
  value       = try(nebius_mk8s_v1_cluster.this.status.control_plane.version, null)
}
