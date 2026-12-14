"""
Verified primary proofs and official vendor documentation sources for /fg/.
Every external URL below was live-checked HTTP 200 on 2026-12-14.
Zero em-dashes or en-dashes. Customer / Customers capitalized.
"""

SOURCES = {
    # Tier A: Live Primary Proofs (This Repo & Dec 10 Official Video)
    "nebius_sa_video": {
        "tier": "A",
        "label": "Nebius Official Video: What does a Solutions Architect do at Nebius? (Dec 10, 2026)",
        "url": "https://www.youtube.com/watch?v=_38ygwMRjIQ",
        "note": "Primary transcript source for the 5 Nebius SA traits, 350 -> 700+ tok/s decode optimization story, and Token Factory momentum.",
    },
    "proof_nvidia_smi": {
        "tier": "A",
        "label": "Customer Zero Live Proof: Verbatim nvidia-smi inside vllm-h200 pod (Dec 12, 2026)",
        "url": "/proofs/nvidia-smi-h200.txt",
        "note": "Primary live silicon capture: NVIDIA H200 SXM, Driver 580.196.07, CUDA 13.0, 127,739 / 143,771 MiB VRAM, PID 80 vLLM.",
    },
    "proof_kubectl": {
        "tier": "A",
        "label": "Customer Zero Live Proof: Verbatim kubectl cluster snapshot (Dec 12, 2026)",
        "url": "/proofs/cluster-snapshot.txt",
        "note": "Primary live MK8s capture: K8s v1.36.6, Ubuntu 24.04.5 LTS, allocatable nvidia.com/gpu=1, 1m54s boot.",
    },
    "proof_telemetry": {
        "tier": "A",
        "label": "Customer Zero Live Proof: 5,631-Byte H200 Telemetry & Benchmark JSON (Dec 12, 2026)",
        "url": "/proofs/h200-full-telemetry.json",
        "note": "Primary live benchmark dataset: c=1 (79 tok/s, 489W) to c=32 (1,505.2 tok/s, 587W, $0.997/1M GPU-only), mean TTFT 195.2ms.",
    },
    "proof_slides": {
        "tier": "A",
        "label": "Customer Zero Architecture & Findings Deck (v2.2, 22 Slides)",
        "url": "https://docs.google.com/presentation/d/1daNcwxuPh1UmN8UwgKjiLuijY-aBkepfqLxaO39V-og/edit?usp=sharing",
        "note": "Full architecture infographics and dedicated engineering deep-dive slides for Findings F1-F8.",
    },
    "proof_sheet": {
        "tier": "A",
        "label": "Customer Zero 8-Findings Product Feedback Sheet (F1-F8)",
        "url": "https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit?usp=sharing",
        "note": "3-tab engineering handoff ledger with exact repro steps, workarounds, and Go/Protobuf/HCL PR patch specs.",
    },
    "proof_grafana": {
        "tier": "A",
        "label": "Live Observability Stack (graf.nixnet.dev)",
        "url": "https://graf.nixnet.dev/",
        "note": "Live Prometheus, Loki, Tempo, and Pyroscope telemetry stack scraping Customer Zero hybrid routing metrics.",
    },

    # Tier B: Live-Verified Official Vendor & Standards Documentation (HTTP 200 on 2026-12-14)
    "nebius_docs": {
        "tier": "B",
        "label": "Nebius AI Cloud Official Documentation",
        "url": "https://docs.nebius.com/",
        "note": "Canonical platform reference for Nebius AI Cloud services, IAM, regions, and quotas.",
    },
    "nebius_mk8s": {
        "tier": "B",
        "label": "Nebius Managed Service for Kubernetes (MK8s) Docs",
        "url": "https://docs.nebius.com/kubernetes",
        "note": "Official MK8s cluster, GPU node group, Cilium CNI, and NVIDIA operator documentation.",
    },
    "nebius_compute": {
        "tier": "B",
        "label": "Nebius Compute & GPU Platforms Docs",
        "url": "https://docs.nebius.com/compute",
        "note": "Official documentation for gpu-h200-sxm, gpu-b200-sxm, InfiniBand fabrics, and preemptible VMs.",
    },
    "nebius_storage": {
        "tier": "B",
        "label": "Nebius Object Storage (S3-Compatible) Docs",
        "url": "https://docs.nebius.com/object-storage",
        "note": "Official S3-compatible object storage, SigV4 endpoints, bucket policies, and quota documentation.",
    },
    "nebius_fs": {
        "tier": "B",
        "label": "Nebius Compute Storage & Shared Filesystems (VirtioFS) Docs",
        "url": "https://docs.nebius.com/compute/storage/types",
        "note": "Official documentation for local NVMe scratch, network disks, and VirtioFS Shared Filesystems.",
    },
    "nebius_cli": {
        "tier": "B",
        "label": "Nebius CLI Reference Docs",
        "url": "https://docs.nebius.com/cli",
        "note": "Official CLI installation, authentication profiles, and resource commands.",
    },
    "nebius_obs": {
        "tier": "B",
        "label": "Nebius Observability Documentation",
        "url": "https://docs.nebius.com/observability",
        "note": "Official Nebius platform metrics, monitoring, and log collection documentation.",
    },
    "nebius_tf_prov": {
        "tier": "B",
        "label": "GitHub: nebius/terraform-provider-nebius",
        "url": "https://github.com/nebius/terraform-provider-nebius",
        "note": "Official Terraform / OpenTofu provider source (registry.terraform.io/nebius/nebius).",
    },
    "nebius_soperator": {
        "tier": "B",
        "label": "GitHub: nebius/soperator (Open-Source Slurm on Kubernetes)",
        "url": "https://github.com/nebius/soperator",
        "note": "Official Nebius open-source operator for running Slurm training clusters natively on MK8s.",
    },
    "nebius_token_factory": {
        "tier": "B",
        "label": "Nebius Token Factory Service Page",
        "url": "https://nebius.com/services/token-factory",
        "note": "Official overview of serverless & dedicated open-source inference (Base/Fast flavors) and SFT/LoRA post-training.",
    },
    "nvidia_h200": {
        "tier": "B",
        "label": "NVIDIA H200 Tensor Core GPU Official Datasheet",
        "url": "https://www.nvidia.com/en-us/data-center/h200/",
        "note": "Official H200 hardware specs: 141 GB HBM3e, 4.8 TB/s memory bandwidth, Hopper FP8 Tensor Cores.",
    },
    "nvidia_b200": {
        "tier": "B",
        "label": "NVIDIA Blackwell Architecture (B200 / GB200 NVL72)",
        "url": "https://www.nvidia.com/en-us/data-center/technologies/blackwell-architecture/",
        "note": "Official Blackwell architecture, NVLink 5 (1.8 TB/s), and FP4/FP8 Tensor Core specifications.",
    },
    "nvidia_mig": {
        "tier": "B",
        "label": "NVIDIA Multi-Instance GPU (MIG) User Guide",
        "url": "https://docs.nvidia.com/datacenter/tesla/mig-user-guide/latest/",
        "note": "Official hardware GPU partitioning guide for multi-tenant isolation.",
    },
    "nvidia_dcgm": {
        "tier": "B",
        "label": "NVIDIA DCGM (Data Center GPU Manager) User Guide",
        "url": "https://docs.nvidia.com/datacenter/dcgm/latest/user-guide/index.html",
        "note": "Official GPU health checks, SM/VRAM/power telemetry, and XID error monitoring.",
    },
    "nvidia_cuquantum": {
        "tier": "B",
        "label": "NVIDIA cuQuantum SDK Official Page",
        "url": "https://developer.nvidia.com/cuquantum-sdk",
        "note": "Official GPU-accelerated state-vector and tensor-network quantum circuit simulation SDK.",
    },
    "nvidia_cudaq": {
        "tier": "B",
        "label": "NVIDIA CUDA-Q Platform Official Page",
        "url": "https://developer.nvidia.com/cuda-q",
        "note": "Official open-source hybrid quantum-classical programming platform for GPU clusters.",
    },
    "vllm_docs": {
        "tier": "B",
        "label": "vLLM Official Documentation",
        "url": "https://docs.vllm.ai/en/latest/",
        "note": "Official PagedAttention, continuous batching, chunked prefill, and OpenAI-compatible serving docs.",
    },
    "vllm_fp8_kv": {
        "tier": "B",
        "label": "vLLM FP8 Quantized KV-Cache Docs",
        "url": "https://docs.vllm.ai/en/latest/features/quantization/quantized_kvcache/",
        "note": "Official --kv-cache-dtype fp8 (fp8_e4m3 / fp8_e5m2) configuration and calibration reference.",
    },
    "vllm_apc": {
        "tier": "B",
        "label": "vLLM Automatic Prefix Caching (APC) Design Docs",
        "url": "https://docs.vllm.ai/en/latest/design/prefix_caching/",
        "note": "Official --enable-prefix-caching KV block reuse reference for system prompts and RAG.",
    },
    "vllm_spec": {
        "tier": "B",
        "label": "vLLM Speculative Decoding Docs",
        "url": "https://docs.vllm.ai/en/latest/features/spec_decode/",
        "note": "Official --speculative-config reference (draft models, EAGLE, N-gram, MTP).",
    },
    "vllm_metrics": {
        "tier": "B",
        "label": "vLLM Production Prometheus Metrics Docs",
        "url": "https://docs.vllm.ai/en/latest/design/metrics/",
        "note": "Official /metrics definitions: TTFT, inter_token_latency_seconds, kv_cache_usage_perc, num_requests_waiting.",
    },
    "cilium_np": {
        "tier": "B",
        "label": "Cilium eBPF Network Policy Documentation",
        "url": "https://docs.cilium.io/en/stable/security/policy/",
        "note": "Official L3/L4/L7 CiliumNetworkPolicy reference for multi-tenant Kubernetes isolation.",
    },
    "cfr_hipaa": {
        "tier": "B",
        "label": "45 CFR Part 164 (HIPAA Security & Privacy Rule, Cornell LII)",
        "url": "https://www.law.cornell.edu/cfr/text/45/part-164",
        "note": "Federal regulatory text for ePHI security safeguards and Business Associate Agreements (BAAs).",
    },
    "cfr_part2": {
        "tier": "B",
        "label": "42 CFR Part 2 (SUD Patient Records Confidentiality, Cornell LII)",
        "url": "https://www.law.cornell.edu/cfr/text/42/part-2",
        "note": "Federal regulatory text governing substance use disorder patient record segmentation and consent.",
    },
    "opentofu_docs": {
        "tier": "B",
        "label": "OpenTofu Official Documentation",
        "url": "https://opentofu.org/docs/",
        "note": "Official IaC documentation for state management, provider registry pinning, and lifecycle rules.",
    },
    "infisical_docs": {
        "tier": "B",
        "label": "Infisical Secrets Management Documentation",
        "url": "https://infisical.com/docs/documentation/getting-started/introduction",
        "note": "Official documentation for centralized vault secret storage and zero-secret Git workflows.",
    },
}

MODULE_SOURCES = {
    "01-sa-culture": ["nebius_sa_video", "proof_telemetry", "proof_sheet"],
    "02-architecture-silicon": ["nebius_compute", "nvidia_h200", "nvidia_b200", "proof_nvidia_smi", "proof_kubectl"],
    "03-mk8s-soperator": ["nebius_mk8s", "nebius_soperator", "nebius_tf_prov", "nvidia_mig", "cilium_np", "proof_kubectl"],
    "04-inference-tuning": ["nebius_sa_video", "vllm_docs", "vllm_fp8_kv", "vllm_apc", "vllm_spec", "nvidia_h200", "proof_telemetry"],
    "05-token-factory": ["nebius_sa_video", "nebius_token_factory", "nebius_docs", "proof_sheet"],
    "06-storage-data-pipelines": ["nebius_storage", "nebius_fs", "nebius_cli", "proof_telemetry"],
    "07-multitenant-security": ["cilium_np", "nvidia_mig", "cfr_hipaa", "cfr_part2", "infisical_docs"],
    "08-finops-economics": ["nebius_compute", "nebius_tf_prov", "opentofu_docs", "proof_telemetry", "proof_sheet"],
    "09-observability-ops": ["nebius_obs", "vllm_metrics", "nvidia_dcgm", "proof_grafana"],
    "10-product-feedback": ["nebius_sa_video", "nebius_tf_prov", "proof_slides", "proof_sheet"],
}

APPENDIX_SOURCES = {
    "a-glossary": ["nvidia_h200", "nebius_mk8s", "nebius_soperator", "nebius_token_factory", "vllm_docs", "nvidia_cuquantum", "cfr_part2"],
    "b-competitive-matrix": ["nebius_docs", "nebius_compute", "nebius_soperator", "nebius_token_factory", "nebius_sa_video"],
    "c-discovery-questions": ["nebius_sa_video", "nebius_mk8s", "nebius_token_factory", "cfr_hipaa"],
    "d-objections": ["nebius_soperator", "nebius_token_factory", "proof_telemetry", "cfr_hipaa"],
    "e-sizing-rules": ["nvidia_h200", "vllm_fp8_kv", "proof_telemetry"],
    "f-cli-opentofu": ["nebius_cli", "nebius_tf_prov", "opentofu_docs", "proof_kubectl", "proof_nvidia_smi"],
    "g-reference-architectures": ["nebius_mk8s", "nebius_soperator", "nebius_token_factory", "nvidia_cuquantum", "nvidia_cudaq", "cilium_np"],
    "h-poc-playbook": ["nebius_mk8s", "nebius_storage", "opentofu_docs", "proof_telemetry", "proof_slides"],
}
