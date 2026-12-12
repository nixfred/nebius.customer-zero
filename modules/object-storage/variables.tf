variable "parent_id" {
  description = "Nebius Project ID where the object storage bucket will be created."
  type        = string
}

variable "region" {
  description = "Nebius region (used to build the S3-compatible endpoint URL)."
  type        = string
  default     = "us-central1"
}

variable "bucket_name" {
  description = "Globally unique bucket name (lowercase letters, digits, hyphens)."
  type        = string
}

variable "default_storage_class" {
  description = "Default storage class for objects: STANDARD, ENHANCED_THROUGHPUT, or INTELLIGENT."
  type        = string
  default     = "STANDARD"

  validation {
    condition     = contains(["STANDARD", "ENHANCED_THROUGHPUT", "INTELLIGENT"], var.default_storage_class)
    error_message = "default_storage_class must be STANDARD, ENHANCED_THROUGHPUT, or INTELLIGENT."
  }
}

variable "versioning_policy" {
  description = "Bucket versioning policy: DISABLED, ENABLED, or SUSPENDED."
  type        = string
  default     = "DISABLED"

  validation {
    condition     = contains(["DISABLED", "ENABLED", "SUSPENDED"], var.versioning_policy)
    error_message = "versioning_policy must be DISABLED, ENABLED, or SUSPENDED."
  }
}

variable "max_size_bytes" {
  description = "Optional hard size cap for the bucket in bytes (0 = unlimited). Defaults to 500 GiB as a demo budget guard."
  type        = number
  default     = 536870912000
}

variable "object_audit_logging" {
  description = "Object audit logging mode: NONE, MUTATE_ONLY, or ALL."
  type        = string
  default     = "NONE"

  validation {
    condition     = contains(["NONE", "MUTATE_ONLY", "ALL"], var.object_audit_logging)
    error_message = "object_audit_logging must be NONE, MUTATE_ONLY, or ALL."
  }
}

variable "labels" {
  description = "Additional labels for the storage bucket."
  type        = map(string)
  default     = {}
}
