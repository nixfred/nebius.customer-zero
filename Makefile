# Auto-detect terraform or tofu (OpenTofu)
TF ?= $(shell command -v terraform 2>/dev/null || command -v tofu 2>/dev/null)
PLAN_FILE ?= tfplan.out
BUDGET_USD ?= 100
EXTRA_ARGS ?=
TF_ARGS ?=
COST_GUARD := ./scripts/cost-guard.sh

export EXTRA_ARGS
export TF_ARGS

.PHONY: help check-tf budget-guard cost-estimate preflight init fmt fmt-check validate plan apply destroy status cancel-timer kubeconfig clean

help:
	@echo "Nebius Customer Zero - Terraform / OpenTofu targets:"
	@echo "  make preflight                      Verify SA credentials (chmod 600), terraform.tfvars, and clean git state"
	@echo "  make cost-estimate                  Print hourly and daily GPU cost estimate from pricing.json"
	@echo "  make init                           Initialize provider plugins and modules"
	@echo "  make fmt                            Format all .tf files recursively"
	@echo "  make fmt-check                      Check .tf formatting without modifying files"
	@echo "  make validate                       Validate configuration syntax and provider schemas"
	@echo "  make plan                           Print cost estimate (blocking overrides), then generate execution plan"
	@echo "  make apply HOURS=<n> [BUDGET_USD=100]"
	@echo "                                      Enforce HOURS + BUDGET_USD + preflight, apply, and schedule auto-destroy timer"
	@echo "  make status                         Show current cost estimate and pending auto-destroy timer"
	@echo "  make cancel-timer                   Cancel pending nebius-customer-zero-autodestroy timer"
	@echo "  make destroy                        Tear down all cloud resources and cancel any pending auto-destroy timer"
	@echo "  make kubeconfig                     Print the nebius CLI command to fetch kubeconfig"
	@echo "  make clean                          Remove local plan file ($(PLAN_FILE))"

check-tf:
	@if [ -z "$(TF)" ]; then \
		echo "ERROR: Neither 'terraform' nor 'tofu' found on PATH." >&2; \
		exit 1; \
	fi
	@echo "Using IaC binary: $(TF)"

budget-guard:
	@echo "=================================================================="
	@echo "  BUDGET GUARD: H200 GPUs BILL BY THE HOUR WHILE RUNNING"
	@echo "  - Start with 1x H200 (1gpu-16vcpu-200gb), not 8x H200."
	@echo "  - Consider gpu_preemptible = true + gpu_preemptible_max_price_usd."
	@echo "  - Default BUDGET_USD=$(BUDGET_USD). Auto-destroy fires after HOURS."
	@echo "  - Run 'make destroy' as soon as your demo session ends."
	@echo "=================================================================="

cost-estimate:
	@$(COST_GUARD) estimate

preflight:
	@$(COST_GUARD) preflight

init: check-tf
	$(TF) init

fmt: check-tf
	$(TF) fmt -recursive

fmt-check: check-tf
	$(TF) fmt -check -recursive

validate: check-tf
	$(TF) validate

plan: check-tf cost-estimate budget-guard
	$(TF) plan -out=$(PLAN_FILE) $(EXTRA_ARGS) $(TF_ARGS)

apply:
	@$(COST_GUARD) check-budget "$(HOURS)" "$(BUDGET_USD)"
	@$(MAKE) --no-print-directory preflight
	@$(MAKE) --no-print-directory check-tf budget-guard
	@$(COST_GUARD) guarded-apply "$(HOURS)" "$(TF)" "$(PLAN_FILE)"

status:
	@$(COST_GUARD) status

cancel-timer:
	@$(COST_GUARD) cancel-timer

destroy: check-tf
	$(TF) destroy
	@$(COST_GUARD) cancel-timer

kubeconfig: check-tf
	@$(TF) output -raw kubeconfig_command && echo ""

clean:
	rm -f $(PLAN_FILE)
