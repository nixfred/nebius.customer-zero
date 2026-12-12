module "vpc" {
  source = "./modules/vpc"

  parent_id    = var.project_id
  network_name = "${var.name_prefix}-vpc"
  subnet_name  = "${var.name_prefix}-subnet"
  subnet_cidr  = var.subnet_cidr
}

module "mk8s" {
  source = "./modules/mk8s"

  parent_id                   = var.project_id
  cluster_name                = "${var.name_prefix}-mk8s"
  subnet_id                   = module.vpc.subnet_id
  kubernetes_version          = var.kubernetes_version
  etcd_cluster_size           = var.etcd_cluster_size
  enable_public_endpoint      = var.enable_public_endpoint
  control_plane_allowed_cidrs = var.control_plane_allowed_cidrs
  service_cidrs               = var.service_cidrs
}

module "gpu_node_group" {
  source = "./modules/gpu-node-group"

  parent_id                 = var.project_id
  cluster_id                = module.mk8s.cluster_id
  subnet_id                 = module.vpc.subnet_id
  name                      = "${var.name_prefix}-h200"
  platform                  = var.gpu_platform
  preset                    = var.gpu_preset
  fixed_node_count          = var.gpu_node_count
  autoscaling               = var.gpu_autoscaling
  kubernetes_version        = var.kubernetes_version
  enable_gpu_cluster        = var.enable_infiniband_gpu_cluster
  infiniband_fabric         = var.infiniband_fabric
  preemptible               = var.gpu_preemptible
  preemptible_max_price_usd = var.gpu_preemptible_max_price_usd
  gpu_drivers_preset        = var.gpu_drivers_preset
  enable_dra                = var.gpu_enable_dra
  boot_disk_size_gib        = var.gpu_boot_disk_size_gib
  enable_public_ip          = var.gpu_enable_public_ip
}

module "object_storage" {
  source = "./modules/object-storage"

  parent_id         = var.project_id
  region            = var.region
  bucket_name       = var.bucket_name
  max_size_bytes    = var.bucket_max_size_bytes
  versioning_policy = var.bucket_versioning_policy
}
