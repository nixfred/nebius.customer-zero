#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
PRICING_FILE="${PRICING_FILE:-$REPO_DIR/pricing.json}"
TFVARS_FILE="${TFVARS_FILE:-$REPO_DIR/terraform.tfvars}"
UNIT_NAME="nebius-customer-zero-autodestroy"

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
  # Strip key=, inline comments (# or //), quotes, and surrounding whitespace.
  val="${line#*=}"
  val="$(printf '%s' "$val" | sed -E 's/[[:space:]]*(#|\/\/).*$//; s/^[[:space:]]+//; s/[[:space:]]+$//; s/^"(.*)"$/\1/')"
  if [[ -z "$val" || "$val" == "null" ]]; then
    printf '%s' "$default_val"
  else
    printf '%s' "$val"
  fi
}

# Compute current hourly estimate into global variables.
compute_estimate() {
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
  GPU_NODE_COUNT="$(read_tfvar "gpu_node_count" "1")"
  GPU_PREEMPTIBLE="$(read_tfvar "gpu_preemptible" "false")"
  GPU_SPOT_MAX="$(read_tfvar "gpu_preemptible_max_price_usd" "")"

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
  echo "  Node count    : $GPU_NODE_COUNT ($TOTAL_GPUS total GPU(s))"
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
  local path="$2"
  # Expand leading ~ if present
  path="${path/#\~/$HOME}"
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

cmd_preflight() {
  local errors=0
  echo "=== Nebius Customer Zero Preflight ==="

  # 1. Service account credentials check
  local sa_file="${NEBIUS_SA_CREDENTIALS_FILE:-}"
  if [[ -z "$sa_file" && -f "$TFVARS_FILE" ]]; then
    sa_file="$(read_tfvar "sa_credentials_file" "")"
  fi

  if [[ -n "$sa_file" ]]; then
    if ! check_file_600 "NEBIUS_SA_CREDENTIALS_FILE" "$sa_file"; then
      errors=$((errors + 1))
    fi
  elif [[ -n "${NEBIUS_SA_ID:-}" || -n "${NEBIUS_SA_PUBLIC_KEY_ID:-}" || -n "${NEBIUS_SA_PRIVATE_KEY_FILE:-}" ]]; then
    if [[ -z "${NEBIUS_SA_ID:-}" ]]; then
      echo "FAIL: NEBIUS_SA_ID is not set." >&2
      errors=$((errors + 1))
    else
      echo "OK  : NEBIUS_SA_ID is set"
    fi
    if [[ -z "${NEBIUS_SA_PUBLIC_KEY_ID:-}" ]]; then
      echo "FAIL: NEBIUS_SA_PUBLIC_KEY_ID is not set." >&2
      errors=$((errors + 1))
    else
      echo "OK  : NEBIUS_SA_PUBLIC_KEY_ID is set"
    fi
    if [[ -z "${NEBIUS_SA_PRIVATE_KEY_FILE:-}" ]]; then
      echo "FAIL: NEBIUS_SA_PRIVATE_KEY_FILE is not set." >&2
      errors=$((errors + 1))
    elif ! check_file_600 "NEBIUS_SA_PRIVATE_KEY_FILE" "$NEBIUS_SA_PRIVATE_KEY_FILE"; then
      errors=$((errors + 1))
    fi
  else
    echo "FAIL: No Nebius service account credentials configured." >&2
    echo "      Set NEBIUS_SA_CREDENTIALS_FILE (chmod 600) OR the trio:" >&2
    echo "      NEBIUS_SA_ID + NEBIUS_SA_PUBLIC_KEY_ID + NEBIUS_SA_PRIVATE_KEY_FILE (chmod 600)." >&2
    errors=$((errors + 1))
  fi

  # 2. terraform.tfvars check
  if [[ -f "$TFVARS_FILE" ]]; then
    echo "OK  : terraform.tfvars exists ($TFVARS_FILE)"
    if grep -q "REPLACE_ME" "$TFVARS_FILE"; then
      echo "WARN: terraform.tfvars still contains REPLACE_ME placeholder." >&2
      errors=$((errors + 1))
    fi
  else
    echo "FAIL: terraform.tfvars is missing. Run: cp terraform.tfvars.example terraform.tfvars" >&2
    errors=$((errors + 1))
  fi

  # 3. Git tracked secrets/state/plans/tfvars check
  if git -C "$REPO_DIR" rev-parse --is-inside-work-tree >/dev/null 2>&1; then
    local tracked_bad
    tracked_bad="$(git -C "$REPO_DIR" ls-files | grep -E \
      '(\.tfstate($|\.)|\.tfplan$|^tfplan\.out$|\.tfvars($|\.json$)|\.pem$|\.key$|credentials.*\.json$|service-account.*\.json$|sa-key.*\.json$|^\.env($|\.)|kubeconfig)' \
      | grep -Ev '^(terraform\.tfvars\.example|\.env\.example)$' || true)"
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

  local secs
  secs="$(awk -v h="$hours" 'BEGIN { printf "%d", (h * 3600) + 0.5 }')"
  if [[ "$secs" -lt 60 ]]; then
    secs=60
  fi

  # Clear any prior timer with the same unit name before scheduling a new one.
  systemctl --user stop "${UNIT_NAME}.timer" "${UNIT_NAME}.service" >/dev/null 2>&1 || true
  systemctl --user reset-failed "${UNIT_NAME}.timer" "${UNIT_NAME}.service" >/dev/null 2>&1 || true

  local env_args=()
  for var_name in NEBIUS_SA_CREDENTIALS_FILE NEBIUS_SA_ID NEBIUS_SA_PUBLIC_KEY_ID NEBIUS_SA_PRIVATE_KEY_FILE; do
    if [[ -n "${!var_name:-}" ]]; then
      env_args+=("--setenv=${var_name}=${!var_name}")
    fi
  done

  systemd-run --user \
    --unit="$UNIT_NAME" \
    --description="Auto-destroy Nebius Customer Zero stack after ${hours}h" \
    --on-active="${secs}s" \
    --timer-property=AccuracySec=1s \
    --working-directory="$REPO_DIR" \
    "${env_args[@]}" \
    -- "$tf_bin" destroy -auto-approve -no-color

  echo "Auto-destroy scheduled: unit=${UNIT_NAME}.timer (fires in ${hours}h / ${secs}s)."
  echo "Inspect with 'make status' or cancel with 'make cancel-timer'."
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
  status)
    cmd_status
    ;;
  cancel-timer)
    cmd_cancel_timer
    ;;
  *)
    echo "Usage: $0 {estimate|check-budget <HOURS> [BUDGET_USD]|preflight|schedule-destroy <HOURS> <TF_BIN>|status|cancel-timer}" >&2
    exit 1
    ;;
esac
