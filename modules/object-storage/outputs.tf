output "bucket_id" {
  description = "ID of the Nebius Object Storage bucket."
  value       = nebius_storage_v1_bucket.this.id
}

output "bucket_name" {
  description = "Name of the Nebius Object Storage bucket."
  value       = nebius_storage_v1_bucket.this.name
}

output "bucket_domain_name" {
  description = "FQDN endpoint of the bucket (without scheme)."
  value       = try(nebius_storage_v1_bucket.this.status.domain_name, null)
}

output "bucket_region" {
  description = "Observed S3 region of the bucket."
  value       = try(nebius_storage_v1_bucket.this.status.region, var.region)
}

output "s3_endpoint" {
  description = "S3-compatible endpoint URL for the bucket's region."
  value       = "https://storage.${var.region}.nebius.cloud:443"
}
