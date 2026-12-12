locals {
  use_spot_max_price = var.preemptible && var.preemptible_max_price_usd != null
  use_spot_market    = var.preemptible && var.preemptible_max_price_usd == null
}

resource "nebius_compute_v1_gpu_cluster" "this" {
  count = var.enable_gpu_cluster ? 1 : 0

  parent_id         = var.parent_id
  name              = "${var.name}-ib-cluster"
  infiniband_fabric = var.infiniband_fabric
  labels            = var.labels

  lifecycle {
    precondition {
      condition     = startswith(var.preset, "8gpu-")
      error_message = "InfiniBand GPU clusters require an 8-GPU preset (8gpu-128vcpu-1600gb). Disable enable_gpu_cluster for 1x H200."
    }
  }
}

resource "nebius_billing_v1_pricing_policy" "spot" {
  count = local.use_spot_max_price ? 1 : 0

  parent_id = var.parent_id
  name      = "${var.name}-spot-max-price"
  labels    = var.labels

  compute_instance_spec = {
    v1 = {
      platform = var.platform
    }
  }

  pricing = {
    max_price_v1 = {
      max_price = var.preemptible_max_price_usd
    }
  }
}

resource "nebius_mk8s_v1_node_group" "this" {
  parent_id = var.cluster_id
  name      = var.name
  version   = var.kubernetes_version
  labels    = var.labels

  fixed_node_count = var.autoscaling == null ? var.fixed_node_count : null
  autoscaling      = var.autoscaling

  template = {
    os = var.node_os

    resources = {
      platform = var.platform
      preset   = var.preset
    }

    boot_disk = {
      size_gibibytes = var.boot_disk_size_gib
      type           = var.boot_disk_type
    }

    network_interfaces = [
      {
        subnet_id         = var.subnet_id
        public_ip_address = var.enable_public_ip ? {} : null
      }
    ]

    gpu_cluster = var.enable_gpu_cluster ? {
      id = nebius_compute_v1_gpu_cluster.this[0].id
    } : null

    gpu_settings = (var.gpu_drivers_preset != null || var.enable_dra) ? {
      drivers_preset = var.gpu_drivers_preset
      dra            = var.enable_dra
    } : null

    on_demand          = !var.preemptible ? {} : null
    follows_spot_price = local.use_spot_market ? {} : null
    spot_pricing_policy = local.use_spot_max_price ? {
      id = nebius_billing_v1_pricing_policy.spot[0].id
    } : null

    metadata = length(var.node_labels) > 0 ? {
      labels = var.node_labels
    } : null

    taints = length(var.taints) > 0 ? var.taints : null
  }
}
