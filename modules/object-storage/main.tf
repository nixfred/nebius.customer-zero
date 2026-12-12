resource "nebius_storage_v1_bucket" "this" {
  parent_id             = var.parent_id
  name                  = var.bucket_name
  default_storage_class = var.default_storage_class
  versioning_policy     = var.versioning_policy
  max_size_bytes        = var.max_size_bytes
  object_audit_logging  = var.object_audit_logging
  labels                = var.labels
}
