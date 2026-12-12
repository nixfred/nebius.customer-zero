output "network_id" {
  description = "ID of the created Nebius VPC network."
  value       = nebius_vpc_v1_network.this.id
}

output "network_name" {
  description = "Name of the created Nebius VPC network."
  value       = nebius_vpc_v1_network.this.name
}

output "subnet_id" {
  description = "ID of the created Nebius VPC subnet."
  value       = nebius_vpc_v1_subnet.this.id
}

output "subnet_name" {
  description = "Name of the created Nebius VPC subnet."
  value       = nebius_vpc_v1_subnet.this.name
}
