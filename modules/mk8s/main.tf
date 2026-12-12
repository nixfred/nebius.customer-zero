resource "nebius_mk8s_v1_cluster" "this" {
  parent_id = var.parent_id
  name      = var.cluster_name
  labels    = var.labels

  control_plane = {
    subnet_id         = var.subnet_id
    version           = var.kubernetes_version
    etcd_cluster_size = var.etcd_cluster_size

    endpoints = var.enable_public_endpoint ? {
      public_endpoint = {
        allowed_cidrs = length(var.control_plane_allowed_cidrs) > 0 ? var.control_plane_allowed_cidrs : null
      }
    } : null
  }

  kube_network = var.service_cidrs != null ? {
    service_cidrs = var.service_cidrs
  } : null
}
