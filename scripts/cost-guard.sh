#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PRICING_FILE="${PRICING_FILE:-$REPO_DIR/pricing.json}"
TFVARS_FILE="${TFVARS_FILE:-$REPO_DIR/terraform.tfvars}"
AUTODESTROY_ENV_DIR="${AUTODESTROY_ENV_DIR:-$HOME/.nebius}"
AUTODESTROY_ENV_FILE="$AUTODESTROY_ENV_DIR/customer-zero-autodestroy.env"
UNIT_NAME="${AUTODESTROY_UNIT_NAME:-nebius-customer-zero-autodestroy}"

expand_tilde() {
  local p="$1"
  if [[ "$p" == "~" ]]; then
    printf '%s' "$HOME"
  elif [[ "$p" == "~/"* ]]; then
    printf '%s' "$HOME/${p#\~/}"
  else
    printf '%s' "$p"
  fi
}

# Parse a simple top-level HCL assignment from terraform.tfvars (ignores comments).
read_tfvar() {
  local key="$1"
  local default_val="$2"
  if [[ ! -f "$TFVARS_FILE" ]]; then
    printf '%s' "$default_val"
    return 0
  fi
  local line val
  line="$(grep -E "^[[:space:]]*${key}[[:space:]]*=" "$TFVARS_FILE" | tail -n 1 || true)"
  if [[ -z "$line" ]]; then
    printf '%s' "$default_val"
    return 0
  fi
  val="${line#*=}"
  val="$(printf '%s' "$val" | sed -E 's/[[:space:]]*(#|\/\/).*$//; s/^[[:space:]]+//; s/[[:space:]]+$//; s/^"(.*)"$/\1/')"
  if [[ -z "$val" || "$val" == "null" ]]; then
    printf '%s' "$default_val"
  else
    printf '%s' "$val"
  fi
}

# Extract max_node_count from a gpu_autoscaling = { ... } block if set (non-null).
read_autoscaling_max() {
  if [[ ! -f "$TFVARS_FILE" ]]; then
    return 0
  fi
  awk '
    /^[[:space:]]*(#|\/\/)/ { next }
    /^[[:space:]]*gpu_autoscaling[[:space:]]*=[[:space:]]*null([[:space:]]*(#|\/\/).*)?$/ {
      in_block = 0
      max_val = ""
      next
    }
    /^[[:space:]]*gpu_autoscaling[[:space:]]*=[[:space:]]*\{/ {
      in_block = 1
      line = $0
      sub(/#.*$/, "", line)
      sub(/\/\/.*$/, "", line)
      if (match(line, /max_node_count[[:space:]]*=[[:space:]]*[0-9]+/)) {
        s = substr(line, RSTART, RLENGTH)
        sub(/^.*=[[:space:]]*/, "", s)
        max_val = s
      }
      if (line ~ /\}/) { in_block = 0 }
      next
    }
    in_block {
      line = $0
      sub(/#.*$/, "", line)
      sub(/\/\/.*$/, "", line)
      if (match(line, /max_node_count[[:space:]]*=[[:space:]]*[0-9]+/)) {
        s = substr(line, RSTART, RLENGTH)
        sub(/^.*=[[:space:]]*/, "", s)
        max_val = s
      }
      if (line ~ /\}/) { in_block = 0 }
    }
    END {
      if (max_val != "") print max_val
    }
  ' "$TFVARS_FILE"
}

# Reject overrides that could silently bypass the cost estimator.
check_no_overrides() {
  local extra_args="${1:-}"
  local tf_args="${2:-}"

  # 1. Block any TF_VAR_gpu_* environment variable.
  local bad_env=()
  local v
  while IFS= read -r v; do
    [[ -n "$v" ]] && bad_env+=("$v")
  done < <(compgen -v TF_VAR_gpu_ 2>/dev/null || true)

  if [[ "${#bad_env[@]}" -gt 0 ]]; then
    echo "REFUSED: Found TF_VAR_gpu_* environment override(s): ${bad_env[*]}" >&2
    echo "         Put all GPU configuration in terraform.tfvars so the cost estimator cannot be bypassed." >&2
    exit 1
  fi

  # 2. Block -var / -var-file in EXTRA_ARGS or TF_ARGS.
  local combined_args="${extra_args} ${tf_args}"
  if printf '%s' "$combined_args" | grep -Eq '(^|[[:space:]])-var(-file)?(=|[[:space:]]|$)'; then
    echo "REFUSED: -var / -var-file flags are not allowed in EXTRA_ARGS or TF_ARGS." >&2
    echo "         Put all configuration in terraform.tfvars so the cost estimator cannot be bypassed." >&2
    exit 1
  fi

  # 3. Block *.auto.tfvars and *.auto.tfvars.json in the repo root.
  local auto_files=()
  shopt -s nullglob
  auto_files=("$REPO_DIR"/*.auto.tfvars "$REPO_DIR"/*.auto.tfvars.json)
  shopt -u nullglob
  if [[ "${#auto_files[@]}" -gt 0 ]]; then
    echo "REFUSED: Found auto-loaded tfvars file(s) in repo root: ${auto_files[*]}" >&2
    echo "         OpenTofu/Terraform auto-loads *.auto.tfvars* which can bypass the cost estimator." >&2
    echo "         Move all settings into terraform.tfvars and remove *.auto.tfvars* files." >&2
    exit 1
  fi
}

# Compute current hourly estimate into global variables.
compute_estimate() {
  check_no_overrides "${EXTRA_ARGS:-}" "${TF_ARGS:-}"

  if [[ ! -f "$PRICING_FILE" ]]; then
    echo "ERROR: Pricing table not found at $PRICING_FILE" >&2
    exit 1
  fi
  if ! command -v jq >/dev/null 2>&1; then
    echo "ERROR: jq is required for cost-guard." >&2
    exit 1
  fi

  GPU_PLATFORM="$(read_tfvar "gpu_platform" "gpu-h200-sxm")"
  GPU_PRESET="$(read_tfvar "gpu_preset" "1gpu-16vcpu-200gb")"
  GPU_PREEMPTIBLE="$(read_tfvar "gpu_preemptible" "false")"
  GPU_SPOT_MAX="$(read_tfvar "gpu_preemptible_max_price_usd" "")"

  local autoscaling_max
  autoscaling_max="$(read_autoscaling_max)"
  if [[ -n "$autoscaling_max" ]]; then
    GPU_NODE_COUNT="$autoscaling_max"
    NODE_COUNT_NOTE="autoscaling max_node_count"
  else
    GPU_NODE_COUNT="$(read_tfvar "gpu_node_count" "1")"
    NODE_COUNT_NOTE="fixed gpu_node_count"
  fi

  if [[ -f "$TFVARS_FILE" ]]; then
    CONFIG_SOURCE="$(basename "$TFVARS_FILE")"
  else
    CONFIG_SOURCE="variables.tf defaults (terraform.tfvars not found)"
  fi

  local preset_json
  preset_json="$(jq -e --arg plat "$GPU_PLATFORM" --arg preset "$GPU_PRESET" \
    '.platforms[$plat].presets[$preset]' "$PRICING_FILE" 2>/dev/null || true)"
  if [[ -z "$preset_json" ]]; then
    echo "ERROR: Unknown platform/preset (${GPU_PLATFORM} / ${GPU_PRESET}) in $PRICING_FILE" >&2
    exit 1
  fi

  GPUS_PER_NODE="$(printf '%s' "$preset_json" | jq -r '.gpus')"
  ON_DEMAND_NODE_HR="$(printf '%s' "$preset_json" | jq -r '.on_demand_usd_per_hour')"
  DISCLAIMER="$(jq -r '.disclaimer' "$PRICING_FILE")"

  if [[ "$GPU_PREEMPTIBLE" == "true" && -n "$GPU_SPOT_MAX" ]]; then
    PRICING_MODE="preemptible max-price cap (\$${GPU_SPOT_MAX}/GPU-hr)"
    HOURLY_USD="$(awk -v cap="$GPU_SPOT_MAX" -v g="$GPUS_PER_NODE" -v n="$GPU_NODE_COUNT" \
      'BEGIN { printf "%.2f", cap * g * n }')"
  elif [[ "$GPU_PREEMPTIBLE" == "true" ]]; then
    PRICING_MODE="preemptible live spot (bounded by on-demand estimate)"
    HOURLY_USD="$(awk -v rate="$ON_DEMAND_NODE_HR" -v n="$GPU_NODE_COUNT" \
      'BEGIN { printf "%.2f", rate * n }')"
  else
    PRICING_MODE="on-demand"
    HOURLY_USD="$(awk -v rate="$ON_DEMAND_NODE_HR" -v n="$GPU_NODE_COUNT" \
      'BEGIN { printf "%.2f", rate * n }')"
  fi

  DAILY_USD="$(awk -v h="$HOURLY_USD" 'BEGIN { printf "%.2f", h * 24 }')"
  TOTAL_GPUS=$(( GPUS_PER_NODE * GPU_NODE_COUNT ))
}

cmd_estimate() {
  compute_estimate
  echo "=================================================================="
  echo "  COST ESTIMATE (Static Table: pricing.json - VERIFY IN CONSOLE)"
  echo "=================================================================="
  echo "  Config source : $CONFIG_SOURCE"
  echo "  Platform      : $GPU_PLATFORM"
  echo "  Preset        : $GPU_PRESET ($GPUS_PER_NODE GPU/node)"
  echo "  Node count    : $GPU_NODE_COUNT ($NODE_COUNT_NOTE, $TOTAL_GPUS total GPU(s))"
  echo "  Pricing mode  : $PRICING_MODE"
  echo "  Hourly est.   : \$${HOURLY_USD} USD / hour"
  echo "  Daily est.    : \$${DAILY_USD} USD / 24 hours"
  echo "  Note          : $DISCLAIMER"
  echo "=================================================================="
}

cmd_check_budget() {
  local hours="${1:-}"
  local budget="${2:-100}"

  if [[ -z "$hours" ]]; then
    echo "ERROR: make apply requires HOURS=<n> (e.g., 'make apply HOURS=2')." >&2
    echo "       Refusing to run without an explicit runtime cap and auto-destroy timer." >&2
    exit 1
  fi

  if ! [[ "$hours" =~ ^[0-9]+([.][0-9]+)?$ ]] || ! awk -v h="$hours" 'BEGIN { exit !(h > 0) }'; then
    echo "ERROR: HOURS must be a positive number (got: '$hours')." >&2
    exit 1
  fi

  if ! [[ "$budget" =~ ^[0-9]+([.][0-9]+)?$ ]] || ! awk -v b="$budget" 'BEGIN { exit !(b > 0) }'; then
    echo "ERROR: BUDGET_USD must be a positive number (got: '$budget')." >&2
    exit 1
  fi

  compute_estimate
  local projected
  projected="$(awk -v h="$HOURLY_USD" -v hrs="$hours" 'BEGIN { printf "%.2f", h * hrs }')"

  cmd_estimate
  echo "  Planned window: ${hours} hour(s)"
  echo "  Projected cost: \$${projected} USD  (Budget cap: \$${budget} USD)"
  echo "=================================================================="

  if awk -v p="$projected" -v b="$budget" 'BEGIN { exit !(p > b) }'; then
    echo "REFUSED: Projected cost (\$${projected}) exceeds BUDGET_USD (\$${budget})." >&2
    echo "         Lower HOURS, switch to 1x H200 / preemptible, or override BUDGET_USD explicitly." >&2
    exit 1
  fi
}

check_file_600() {
  local label="$1"
  local raw_path="$2"
  local path
  path="$(expand_tilde "$raw_path")"
  if [[ ! -f "$path" ]]; then
    echo "FAIL: $label file does not exist: $path" >&2
    return 1
  fi
  local perms
  perms="$(stat -c '%a' "$path")"
  if [[ "$perms" != "600" ]]; then
    echo "FAIL: $label file $path has permissions $perms (expected 600). Fix with: chmod 600 \"$path\"" >&2
    return 1
  fi
  echo "OK  : $label exists with perms 600 ($path)"
  return 0
}

# Validate auth configuration and populate AUTH_MODE / AUTH_* vars for preflight and timer env file.
# Never reads private key contents.
resolve_auth() {
  AUTH_MODE=""
  AUTH_ERRORS=0
  AUTH_CREDENTIALS_FILE=""
  AUTH_SA_ID=""
  AUTH_PUBLIC_KEY_ID=""
  AUTH_PRIVATE_KEY_FILE=""

  local sa_file="${NEBIUS_SA_CREDENTIALS_FILE:-}"
  if [[ -z "$sa_file" && -f "$TFVARS_FILE" ]]; then
    sa_file="$(read_tfvar "sa_credentials_file" "")"
  fi

  if [[ -n "$sa_file" ]]; then
    AUTH_MODE="credentials_file"
    AUTH_CREDENTIALS_FILE="$(expand_tilde "$sa_file")"
    if ! check_file_600 "NEBIUS_SA_CREDENTIALS_FILE" "$sa_file"; then
      AUTH_ERRORS=$((AUTH_ERRORS + 1))
    fi
    return 0
  fi

  if [[ -n "${NEBIUS_SA_ID:-}" || -n "${NEBIUS_SA_PUBLIC_KEY_ID:-}" || -n "${NEBIUS_SA_PRIVATE_KEY_FILE:-}" ]]; then
    AUTH_MODE="3var"
    if [[ -z "${NEBIUS_SA_ID:-}" || "${NEBIUS_SA_ID}" == *PENDING* || "${NEBIUS_SA_ID}" == *REPLACE_ME* ]]; then
      echo "FAIL: NEBIUS_SA_ID is missing or still a placeholder." >&2
      AUTH_ERRORS=$((AUTH_ERRORS + 1))
    else
      AUTH_SA_ID="$NEBIUS_SA_ID"
      echo "OK  : NEBIUS_SA_ID is set"
    fi

    if [[ -z "${NEBIUS_SA_PUBLIC_KEY_ID:-}" || "${NEBIUS_SA_PUBLIC_KEY_ID}" == *PENDING* || "${NEBIUS_SA_PUBLIC_KEY_ID}" == *REPLACE_ME* ]]; then
      echo "FAIL: NEBIUS_SA_PUBLIC_KEY_ID is missing or still a placeholder." >&2
      AUTH_ERRORS=$((AUTH_ERRORS + 1))
    else
      AUTH_PUBLIC_KEY_ID="$NEBIUS_SA_PUBLIC_KEY_ID"
      echo "OK  : NEBIUS_SA_PUBLIC_KEY_ID is set"
    fi

    if [[ -z "${NEBIUS_SA_PRIVATE_KEY_FILE:-}" ]]; then
      echo "FAIL: NEBIUS_SA_PRIVATE_KEY_FILE is not set." >&2
      AUTH_ERRORS=$((AUTH_ERRORS + 1))
    else
      AUTH_PRIVATE_KEY_FILE="$(expand_tilde "$NEBIUS_SA_PRIVATE_KEY_FILE")"
      if ! check_file_600 "NEBIUS_SA_PRIVATE_KEY_FILE" "$NEBIUS_SA_PRIVATE_KEY_FILE"; then
        AUTH_ERRORS=$((AUTH_ERRORS + 1))
      fi
    fi
    return 0
  fi

  echo "FAIL: No Nebius service account credentials configured." >&2
  echo "      Set the 3-var method (see env.example):" >&2
  echo "        NEBIUS_SA_ID + NEBIUS_SA_PUBLIC_KEY_ID + NEBIUS_SA_PRIVATE_KEY_FILE (chmod 600)" >&2
  echo "      OR set NEBIUS_SA_CREDENTIALS_FILE (chmod 600)." >&2
  AUTH_ERRORS=$((AUTH_ERRORS + 1))
}

cmd_preflight() {
  local errors=0
  echo "=== Nebius Customer Zero Preflight ==="

  # 1. Service account credentials check
  resolve_auth
  errors=$((errors + AUTH_ERRORS))

  # 2. terraform.tfvars check
  if [[ -f "$TFVARS_FILE" ]]; then
    echo "OK  : terraform.tfvars exists ($TFVARS_FILE)"
    if grep -q "REPLACE_ME" "$TFVARS_FILE"; then
      echo "FAIL: terraform.tfvars still contains REPLACE_ME placeholder." >&2
      errors=$((errors + 1))
    fi
  else
    echo "FAIL: terraform.tfvars is missing. Run: cp terraform.tfvars.example terraform.tfvars" >&2
    errors=$((errors + 1))
  fi

  # 3. Optional S3-compatible Object Storage credentials check (WARN only, never prints values)
  local s3_file s3_dir
  s3_file="$(expand_tilde "${S3_ENV_FILE:-~/.nebius/s3-access-key.env}")"
  s3_dir="$(dirname "$s3_file")"
  if [[ ! -f "$s3_file" ]]; then
    echo "WARN: S3 credentials file not found at $s3_file (only required for Object Storage / S3 usage)."
  else
    local s3_warn=0
    local s3_dir_perms s3_file_perms
    s3_dir_perms="$(stat -c '%a' "$s3_dir")"
    s3_file_perms="$(stat -c '%a' "$s3_file")"
    if [[ "$s3_dir_perms" != "700" ]]; then
      echo "WARN: S3 credentials directory $s3_dir has permissions $s3_dir_perms (expected 700)."
      s3_warn=1
    fi
    if [[ "$s3_file_perms" != "600" ]]; then
      echo "WARN: S3 credentials file $s3_file has permissions $s3_file_perms (expected 600)."
      s3_warn=1
    fi
    local missing_s3_vars=()
    local s3_var
    for s3_var in NEBIUS_S3_ACCESS_KEY_ID NEBIUS_S3_SECRET_ACCESS_KEY AWS_ACCESS_KEY_ID AWS_SECRET_ACCESS_KEY; do
      if ! grep -Eq "^[[:space:]]*(export[[:space:]]+)?${s3_var}=" "$s3_file"; then
        missing_s3_vars+=("$s3_var")
      fi
    done
    if [[ "${#missing_s3_vars[@]}" -gt 0 ]]; then
      echo "WARN: S3 credentials file $s3_file is missing expected variable name(s): ${missing_s3_vars[*]}"
      s3_warn=1
    fi
    if [[ "$s3_warn" -eq 0 ]]; then
      echo "OK  : S3 credentials file verified ($s3_file, dir 700, file 600, 4 var names present)"
    fi
  fi

  # 4. Git tracked secrets/state/plans/tfvars check
  if git -C "$REPO_DIR" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    local tracked_bad
    tracked_bad="$(git -C "$REPO_DIR" ls-files | grep -E \
      '(\.tfstate($|\.)|\.tfplan$|^tfplan\.out$|\.tfvars($|\.json$)|\.pem$|\.key$|credentials.*\.json$|service-account.*\.json$|sa-key.*\.json$|^\.env($|\.)|kubeconfig)' \
      | grep -Ev '^(terraform\.tfvars\.example|\.env\.example|env\.example)$' || true)"
    if [[ -n "$tracked_bad" ]]; then
      echo "FAIL: Sensitive or state files are tracked in git:" >&2
      printf '      %s\n' $tracked_bad >&2
      errors=$((errors + 1))
    else
      echo "OK  : No state, plans, tfvars, or credential files are tracked in git"
    fi
  else
    echo "WARN: Not inside a git work tree; skipping tracked-file check."
  fi

  if [[ "$errors" -gt 0 ]]; then
    echo "PREFLIGHT FAILED ($errors issue(s)). Fix the errors above before running plan/apply." >&2
    exit 1
  fi
  echo "PREFLIGHT PASSED."
}

# Write auth variable names and file paths (NEVER key contents) to ~/.nebius/customer-zero-autodestroy.env
write_autodestroy_env_file() {
  resolve_auth
  if [[ "$AUTH_ERRORS" -gt 0 || -z "$AUTH_MODE" ]]; then
    echo "ERROR: Incomplete Nebius auth configuration; refusing to schedule a broken auto-destroy timer." >&2
    return 1
  fi

  mkdir -p "$AUTODESTROY_ENV_DIR"
  chmod 700 "$AUTODESTROY_ENV_DIR"

  (
    umask 077
    if [[ "$AUTH_MODE" == "credentials_file" ]]; then
      printf 'NEBIUS_SA_CREDENTIALS_FILE=%s\n' "$AUTH_CREDENTIALS_FILE" > "$AUTODESTROY_ENV_FILE"
    else
      {
        printf 'NEBIUS_SA_ID=%s\n' "$AUTH_SA_ID"
        printf 'NEBIUS_SA_PUBLIC_KEY_ID=%s\n' "$AUTH_PUBLIC_KEY_ID"
        printf 'NEBIUS_SA_PRIVATE_KEY_FILE=%s\n' "$AUTH_PRIVATE_KEY_FILE"
      } > "$AUTODESTROY_ENV_FILE"
    fi
  )
  chmod 600 "$AUTODESTROY_ENV_FILE"
  echo "Wrote timer EnvironmentFile (paths/IDs only, perms 600): $AUTODESTROY_ENV_FILE"
}

cmd_schedule_destroy() {
  local hours="${1:-}"
  local tf_bin="${2:-}"

  if [[ -z "$hours" || -z "$tf_bin" ]]; then
    echo "ERROR: schedule-destroy requires <HOURS> <TF_BIN>." >&2
    exit 1
  fi

  if ! command -v systemd-run >/dev/null 2>&1; then
    echo "ERROR: systemd-run not found; cannot schedule auto-destroy timer." >&2
    exit 1
  fi

  # Verify auth is complete and write EnvironmentFile (chmod 600 in dir chmod 700) before scheduling.
  write_autodestroy_env_file

  local secs
  secs="$(awk -v h="$hours" 'BEGIN { printf "%d", (h * 3600) + 0.5 }')"
  if [[ "$secs" -lt 60 ]]; then
    secs=60
  fi

  # Clear any prior timer with the same unit name before scheduling a new one.
  systemctl --user stop "${UNIT_NAME}.timer" "${UNIT_NAME}.service" >/dev/null 2>&1 || true
  systemctl --user reset-failed "${UNIT_NAME}.timer" "${UNIT_NAME}.service" >/dev/null 2>&1 || true

  systemd-run --user \
    --unit="$UNIT_NAME" \
    --description="Auto-destroy Nebius Customer Zero stack after ${hours}h" \
    --on-active="${secs}s" \
    --timer-property=AccuracySec=1s \
    --working-directory="$REPO_DIR" \
    --property="EnvironmentFile=$AUTODESTROY_ENV_FILE" \
    -- "$tf_bin" destroy -auto-approve -no-color

  echo "Auto-destroy scheduled: unit=${UNIT_NAME}.timer (fires in ${hours}h / ${secs}s)."
  echo "Inspect with 'make status' or cancel with 'make cancel-timer'."
}

cmd_guarded_apply() {
  local hours="${1:-}"
  local tf_bin="${2:-}"
  local plan_file="${3:-tfplan.out}"

  if [[ -z "$hours" || -z "$tf_bin" ]]; then
    echo "ERROR: guarded-apply requires <HOURS> <TF_BIN> [PLAN_FILE]." >&2
    exit 1
  fi

  local apply_args=()
  if [[ -f "$REPO_DIR/$plan_file" ]]; then
    if [[ -f "$TFVARS_FILE" && "$TFVARS_FILE" -nt "$REPO_DIR/$plan_file" ]]; then
      echo "REFUSED: $plan_file is older than $(basename "$TFVARS_FILE")!" >&2
      echo "         Re-run 'make plan' so the saved plan matches your current tfvars and cost estimate." >&2
      return 1
    fi
    apply_args+=("$plan_file")
  fi
  if [[ -n "${EXTRA_ARGS:-}" ]]; then
    # shellcheck disable=SC2206
    apply_args+=(${EXTRA_ARGS})
  fi
  if [[ -n "${TF_ARGS:-}" ]]; then
    # shellcheck disable=SC2206
    apply_args+=(${TF_ARGS})
  fi

  local apply_rc=0
  set +e
  (cd "$REPO_DIR" && "$tf_bin" apply "${apply_args[@]}")
  apply_rc=$?
  set -e

  if [[ "$apply_rc" -eq 0 ]]; then
    cmd_schedule_destroy "$hours" "$tf_bin"
    return 0
  fi

  # Apply failed: check whether state is non-empty (partial resources may exist and bill!).
  local state_resources=""
  set +e
  state_resources="$(cd "$REPO_DIR" && "$tf_bin" state list 2>/dev/null)"
  set -e

  if [[ -n "$state_resources" ]]; then
    local res_count
    res_count="$(printf '%s\n' "$state_resources" | wc -l | tr -d ' ')"
    echo "==================================================================" >&2
    echo "  WARNING: apply FAILED (exit $apply_rc) WITH NON-EMPTY STATE!" >&2
    echo "  $res_count resource(s) exist in state and may already be billing." >&2
    echo "  Scheduling ${UNIT_NAME}.timer for ${hours}h as a safety net..." >&2
    echo "==================================================================" >&2
    cmd_schedule_destroy "$hours" "$tf_bin" || echo "ERROR: Failed to schedule auto-destroy timer after partial apply! Destroy manually ASAP." >&2
  else
    echo "apply FAILED (exit $apply_rc) with empty state; no resources recorded, auto-destroy timer not scheduled." >&2
  fi

  return "$apply_rc"
}

cmd_status() {
  cmd_estimate
  echo ""
  echo "=== Auto-Destroy Timer (${UNIT_NAME}.timer) ==="
  if command -v systemctl >/dev/null 2>&1; then
    if systemctl --user is-active --quiet "${UNIT_NAME}.timer" 2>/dev/null; then
      systemctl --user list-timers "${UNIT_NAME}.timer" --all --no-pager
    else
      echo "No active auto-destroy timer scheduled."
    fi
  else
    echo "systemctl not available on this host."
  fi
  if [[ -f "$AUTODESTROY_ENV_FILE" ]]; then
    echo "Timer EnvironmentFile: $AUTODESTROY_ENV_FILE (perms $(stat -c '%a' "$AUTODESTROY_ENV_FILE"))"
  fi
  if command -v loginctl >/dev/null 2>&1; then
    echo -n "User systemd linger: "
    loginctl show-user "$USER" -p Linger --value 2>/dev/null || echo "unknown"
  fi
}

cmd_cancel_timer() {
  if ! command -v systemctl >/dev/null 2>&1; then
    echo "systemctl not available on this host." >&2
    exit 1
  fi
  if systemctl --user is-active --quiet "${UNIT_NAME}.timer" 2>/dev/null || \
     systemctl --user is-active --quiet "${UNIT_NAME}.service" 2>/dev/null; then
    systemctl --user stop "${UNIT_NAME}.timer" "${UNIT_NAME}.service" 2>/dev/null || true
    systemctl --user reset-failed "${UNIT_NAME}.timer" "${UNIT_NAME}.service" 2>/dev/null || true
    echo "Cancelled ${UNIT_NAME}.timer."
  else
    systemctl --user reset-failed "${UNIT_NAME}.timer" "${UNIT_NAME}.service" 2>/dev/null || true
    echo "No active ${UNIT_NAME}.timer found."
  fi
  if [[ -f "$AUTODESTROY_ENV_FILE" ]]; then
    rm -f "$AUTODESTROY_ENV_FILE"
    echo "Removed timer EnvironmentFile: $AUTODESTROY_ENV_FILE"
  fi
}

case "${1:-}" in
  estimate)
    cmd_estimate
    ;;
  check-budget)
    cmd_check_budget "${2:-}" "${3:-100}"
    ;;
  preflight)
    cmd_preflight
    ;;
  schedule-destroy)
    cmd_schedule_destroy "${2:-}" "${3:-}"
    ;;
  guarded-apply)
    cmd_guarded_apply "${2:-}" "${3:-}" "${4:-tfplan.out}"
    ;;
  status)
    cmd_status
    ;;
  cancel-timer)
    cmd_cancel_timer
    ;;
  *)
    echo "Usage: $0 {estimate|check-budget <HOURS> [BUDGET_USD]|preflight|schedule-destroy <HOURS> <TF_BIN>|guarded-apply <HOURS> <TF_BIN> [PLAN_FILE]|status|cancel-timer}" >&2
    exit 1
    ;;
esac
