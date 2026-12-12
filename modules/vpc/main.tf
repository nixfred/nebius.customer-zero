resource "nebius_vpc_v1_network" "this" {
  parent_id = var.parent_id
  name      = var.network_name
  labels    = var.labels
}

resource "nebius_vpc_v1_subnet" "this" {
  parent_id  = var.parent_id
  name       = var.subnet_name
  network_id = nebius_vpc_v1_network.this.id
  labels     = var.labels

  ipv4_private_pools = var.subnet_cidr == null ? null : {
    use_network_pools = false
    pools = [
      {
        cidrs = [
          {
            cidr = var.subnet_cidr
          }
        ]
      }
    ]
  }
}
