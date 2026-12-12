terraform {
  required_version = ">= 1.6.0"

  required_providers {
    nebius = {
      source  = "registry.terraform.io/nebius/nebius"
      version = "~> 0.6.96"
    }
  }
}
