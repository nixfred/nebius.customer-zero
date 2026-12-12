provider "nebius" {
  parent_id = var.project_id

  # Service Account authentication:
  # Prefer a credentials JSON file via NEBIUS_SA_CREDENTIALS_FILE (or var.sa_credentials_file),
  # OR export the three individual env vars:
  #   NEBIUS_SA_ID, NEBIUS_SA_PUBLIC_KEY_ID, NEBIUS_SA_PRIVATE_KEY_FILE
  # Never commit key files or credentials JSON to git (.gitignore blocks them).
  service_account = {
    credentials_file     = var.sa_credentials_file
    credentials_file_env = "NEBIUS_SA_CREDENTIALS_FILE"
    account_id_env       = "NEBIUS_SA_ID"
    public_key_id_env    = "NEBIUS_SA_PUBLIC_KEY_ID"
    private_key_file_env = "NEBIUS_SA_PRIVATE_KEY_FILE"
  }

  default_labels = merge(
    {
      project    = "customer-zero"
      managed-by = "terraform"
      region     = var.region
    },
    var.default_labels,
  )
}
