# Auto-detect terraform or tofu (OpenTofu)
TF ?= $(shell command -v terraform 2>/dev/null || command -v tofu 2>/dev/null)
PLAN_FILE ?= tfplan.out

.PHONY: help check-tf budget-guard init fmt validate plan apply destroy kubeconfig clean

help:
	@echo "Nebius Customer Zero - Terraform / OpenTofu targets:"
	@echo "  make init         Initialize provider plugins and modules"
	@echo "  make fmt          Format all .tf files recursively"
	@echo "  make validate     Validate configuration syntax and provider schemas"
	@echo "  make plan         Generate execution plan (requires Nebius SA credentials)"
	@echo "  make apply        Apply changes (prints Budget Guard reminder first)"
	@echo "  make destroy      Tear down all cloud resources to stop GPU billing"
	@echo "  make kubeconfig   Print the nebius CLI command to fetch kubeconfig"
	@echo "  make clean        Remove local plan file ($(PLAN_FILE))"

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
	@echo "  - Set a billing alert in the Nebius Console before applying."
	@echo "  - Run 'make destroy' as soon as your demo session ends."
	@echo "=================================================================="

init: check-tf
	$(TF) init

fmt: check-tf
	$(TF) fmt -recursive

validate: check-tf
	$(TF) validate

plan: check-tf budget-guard
	$(TF) plan -out=$(PLAN_FILE)

apply: check-tf budget-guard
	@if [ -f "$(PLAN_FILE)" ]; then \
		$(TF) apply $(PLAN_FILE); \
	else \
		$(TF) apply; \
	fi

destroy: check-tf
	$(TF) destroy

kubeconfig: check-tf
	@$(TF) output -raw kubeconfig_command && echo ""

clean:
	rm -f $(PLAN_FILE)
