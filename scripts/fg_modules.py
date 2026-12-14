"""
10 Deep Core Modules for the Nebius Solutions Architect Field Guide (/fg/modules/*).
Built for the Nebius SA team (Dec 10, 2026 "What does a Solutions Architect do at Nebius?")
and Fred Nix (@nixfred) as an active, hands-on SA operating manual.
Zero em-dashes or en-dashes. Customer / Customers capitalized.
"""

SVG_SA_LOOP = """<svg viewBox="0 0 820 175" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="159" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10.5" fill="#e2e8f0">
    <rect x="24" y="34" width="168" height="104" rx="10" fill="#0f1b33" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="108" y="58" text-anchor="middle" fill="#38bdf8" font-weight="700">1. DISCOVER</text>
    <text x="108" y="80" text-anchor="middle" font-size="9.5">Token Vol &amp; SLAs</text>
    <text x="108" y="98" text-anchor="middle" font-size="9.5">Privacy &amp; TCO</text>
    <text x="108" y="120" text-anchor="middle" fill="#5ef2c0" font-size="9.5">Right-Size Day 1</text>

    <path d="M196 86 L220 86" stroke="#a3e635" stroke-width="2"/>
    <rect x="224" y="34" width="168" height="104" rx="10" fill="#0e2214" stroke="#a3e635" stroke-width="1.5"/>
    <text x="308" y="58" text-anchor="middle" fill="#a3e635" font-weight="700">2. PROVE (48h)</text>
    <text x="308" y="80" text-anchor="middle" font-size="9.5">OpenTofu + MK8s</text>
    <text x="308" y="98" text-anchor="middle" font-size="9.5">Live H200 Silicon</text>
    <text x="308" y="120" text-anchor="middle" fill="#a3e635" font-size="9.5">Budget Guarded</text>

    <path d="M396 86 L420 86" stroke="#ffb347" stroke-width="2"/>
    <rect x="424" y="34" width="168" height="104" rx="10" fill="#1e1509" stroke="#ffb347" stroke-width="1.5"/>
    <text x="508" y="58" text-anchor="middle" fill="#ffb347" font-weight="700">3. OPTIMIZE 2x</text>
    <text x="508" y="80" text-anchor="middle" font-size="9.5">Inside Customer Code</text>
    <text x="508" y="98" text-anchor="middle" font-size="9.5">350 -&gt; 700+ tok/s</text>
    <text x="508" y="120" text-anchor="middle" fill="#ffb347" font-size="9.5">Proactive Profiling</text>

    <path d="M596 86 L620 86" stroke="#c084fc" stroke-width="2"/>
    <rect x="624" y="34" width="172" height="104" rx="10" fill="#170f28" stroke="#c084fc" stroke-width="1.5"/>
    <text x="710" y="58" text-anchor="middle" fill="#c084fc" font-weight="700">4. PRODUCT LOOP</text>
    <text x="710" y="80" text-anchor="middle" font-size="9.5">Repro + Workaround</text>
    <text x="710" y="98" text-anchor="middle" font-size="9.5">PR Specs to PM/Eng</text>
    <text x="710" y="120" text-anchor="middle" fill="#c084fc" font-size="9.5">Compound Trust</text>
  </g>
</svg>"""

SVG_SECURITY_LAYERS = """<svg viewBox="0 0 820 205" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="189" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10" fill="#e2e8f0">
    <rect x="24" y="22" width="772" height="36" rx="8" fill="#1e1509" stroke="#ffb347" stroke-width="1.3"/>
    <text x="38" y="44" fill="#ffb347" font-weight="700">LAYER 1 // INLINE POLICY GATEWAY:</text>
    <text x="276" y="44" font-size="9.5">Local-first Tier 0 routing for ePHI/MNPI (Prod: Audited DLP + Signed BAA)</text>

    <rect x="24" y="66" width="772" height="36" rx="8" fill="#0f1b33" stroke="#38bdf8" stroke-width="1.3"/>
    <text x="38" y="88" fill="#38bdf8" font-weight="700">LAYER 2 // CILIUM eBPF NETWORK:</text>
    <text x="276" y="88" font-size="9.5">Default-deny CiliumNetworkPolicy per tenant namespace; allow-listed egress</text>

    <rect x="24" y="110" width="772" height="36" rx="8" fill="#170f28" stroke="#c084fc" stroke-width="1.3"/>
    <text x="38" y="132" fill="#c084fc" font-weight="700">LAYER 3 // GPU COMPUTE &amp; WEIGHTS:</text>
    <text x="276" y="132" font-size="9.5">NVIDIA MIG slices or isolated LoRA adapters + encrypted read-only S3</text>

    <rect x="24" y="154" width="772" height="34" rx="8" fill="#0e2214" stroke="#a3e635" stroke-width="1.4"/>
    <text x="38" y="175" fill="#a3e635" font-weight="700">LAYER 4 // SECRET HYGIENE:</text>
    <text x="276" y="175" font-size="9.5">Zero secrets in Git, chmod 600 creds, Infisical or Vault runtime injection</text>
  </g>
</svg>"""

SVG_OBSERVABILITY_FLOW = """<svg viewBox="0 0 820 190" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="174" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10.5" fill="#e2e8f0">
    <rect x="24" y="24" width="218" height="42" rx="8" fill="#0f1b33" stroke="#38bdf8"/>
    <text x="133" y="49" text-anchor="middle" fill="#38bdf8" font-weight="700">vLLM /metrics (TTFT, ITL, KV%)</text>
    <rect x="24" y="74" width="218" height="42" rx="8" fill="#0e2214" stroke="#a3e635"/>
    <text x="133" y="99" text-anchor="middle" fill="#a3e635" font-weight="700">NVIDIA DCGM (SM%, W, Temp, XID)</text>
    <rect x="24" y="124" width="218" height="42" rx="8" fill="#170f28" stroke="#c084fc"/>
    <text x="133" y="149" text-anchor="middle" fill="#c084fc" font-weight="700">InfiniBand + Cilium Hubble</text>

    <path d="M246 45 L312 95 M246 95 L312 95 M246 145 L312 95" stroke="#5ef2c0" stroke-width="1.8"/>

    <rect x="316" y="54" width="166" height="82" rx="10" fill="#0c2524" stroke="#5ef2c0" stroke-width="1.6"/>
    <text x="399" y="88" text-anchor="middle" fill="#5ef2c0" font-weight="700">GRAFANA ALLOY</text>
    <text x="399" y="108" text-anchor="middle" font-size="9.5">15s Scrape + OTLP</text>

    <path d="M486 95 L532 95" stroke="#a3e635" stroke-width="2"/>

    <rect x="536" y="34" width="260" height="122" rx="10" fill="#121c33" stroke="#ffb347" stroke-width="1.5"/>
    <text x="666" y="58" text-anchor="middle" fill="#ffb347" font-weight="700">LGTM+P STACK (graf.nixnet.dev)</text>
    <text x="666" y="82" text-anchor="middle" font-size="9.5">Prometheus: Golden Signal Alerts</text>
    <text x="666" y="100" text-anchor="middle" font-size="9.5">Loki: Pod &amp; NCCL Failure Logs</text>
    <text x="666" y="118" text-anchor="middle" font-size="9.5">Tempo: Request Trace Spans</text>
    <text x="666" y="138" text-anchor="middle" fill="#a3e635" font-size="9.5">Catch KV thrash before SLA breach</text>
  </g>
</svg>"""

SVG_FINDINGS_QUADRANT = """<svg viewBox="0 0 820 225" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="209" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10" fill="#e2e8f0">
    <!-- Quick Wins Highlight Zone (Top-Left) -->
    <rect x="68" y="24" width="352" height="90" rx="8" fill="rgba(163,230,53,0.08)" stroke="rgba(163,230,53,0.45)" stroke-dasharray="4 4"/>
    <text x="80" y="42" fill="#a3e635" font-weight="700">5 QUICK WINS (HIGH IMPACT / LOW EFFORT)</text>

    <!-- Strategic Zone (Top-Right) -->
    <rect x="430" y="24" width="364" height="90" rx="8" fill="rgba(56,189,248,0.06)" stroke="rgba(56,189,248,0.32)" stroke-dasharray="4 4"/>
    <text x="442" y="42" fill="#38bdf8" font-weight="700">STRATEGIC PRODUCT INVESTMENTS (HIGH IMPACT)</text>

    <!-- Axes -->
    <line x1="68" y1="192" x2="794" y2="192" stroke="#64748b" stroke-width="1.4"/>
    <line x1="68" y1="24" x2="68" y2="192" stroke="#64748b" stroke-width="1.4"/>
    <text x="430" y="209" text-anchor="middle" fill="#94a3b8" font-size="9.5">ENGINEERING EFFORT (LOW -&gt; HIGH)</text>
    <text x="34" y="112" fill="#94a3b8" font-size="9.5" transform="rotate(-90 34 112)" text-anchor="middle">CUSTOMER IMPACT</text>

    <!-- Quick Wins Beacons -->
    <circle cx="130" cy="70" r="14" fill="#0e2214" stroke="#a3e635" stroke-width="2"/><text x="130" y="74" text-anchor="middle" fill="#a3e635" font-weight="700">F1</text>
    <circle cx="195" cy="92" r="14" fill="#0e2214" stroke="#a3e635" stroke-width="2"/><text x="195" y="96" text-anchor="middle" fill="#a3e635" font-weight="700">F5</text>
    <circle cx="260" cy="64" r="14" fill="#0e2214" stroke="#a3e635" stroke-width="2"/><text x="260" y="68" text-anchor="middle" fill="#a3e635" font-weight="700">F6</text>
    <circle cx="325" cy="92" r="14" fill="#0e2214" stroke="#a3e635" stroke-width="2"/><text x="325" y="96" text-anchor="middle" fill="#a3e635" font-weight="700">F7</text>
    <circle cx="382" cy="66" r="14" fill="#0e2214" stroke="#a3e635" stroke-width="2"/><text x="382" y="70" text-anchor="middle" fill="#a3e635" font-weight="700">F8</text>

    <!-- Strategic Beacons -->
    <circle cx="545" cy="66" r="15" fill="#1e1509" stroke="#ffb347" stroke-width="2"/><text x="545" y="70" text-anchor="middle" fill="#ffb347" font-weight="700">F2</text>
    <circle cx="655" cy="56" r="16" fill="#2d1010" stroke="#f87171" stroke-width="2"/><text x="655" y="60" text-anchor="middle" fill="#f87171" font-weight="700">F3</text>
    <circle cx="595" cy="146" r="14" fill="#0f1b33" stroke="#38bdf8" stroke-width="2"/><text x="595" y="150" text-anchor="middle" fill="#38bdf8" font-weight="700">F4</text>
    <text x="655" y="88" text-anchor="middle" fill="#fca5a5" font-size="9">Cloud TTL</text>
    <text x="545" y="96" text-anchor="middle" fill="#fde68a" font-size="9">Spot Lock</text>
    <text x="595" y="174" text-anchor="middle" fill="#bae6fd" font-size="9">TF Billing</text>
  </g>
</svg>"""

SVG_INFERENCE_PIPE = """<svg viewBox="0 0 820 190" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="10" width="808" height="170" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">
    <rect x="24" y="48" width="150" height="86" rx="10" fill="#0f1b33" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="99" y="76" text-anchor="middle" fill="#38bdf8" font-weight="700">BASELINE vLLM</text>
    <text x="99" y="96" text-anchor="middle" font-size="10">FP16 / Default Batch</text>
    <text x="99" y="114" text-anchor="middle" fill="#ffb347" font-weight="700">~350 tok/s</text>

    <path d="M178 91 L212 91" stroke="#a3e635" stroke-width="2"/>
    <rect x="216" y="34" width="176" height="114" rx="10" fill="#0f1b33" stroke="#a3e635" stroke-width="1.5"/>
    <text x="304" y="58" text-anchor="middle" fill="#a3e635" font-weight="700">STEP 1: WEIGHTS + KV</text>
    <text x="304" y="78" text-anchor="middle" font-size="10">FP8 / AWQ Quantization</text>
    <text x="304" y="96" text-anchor="middle" font-size="10">Prefix Caching + FP8 KV</text>
    <text x="304" y="114" text-anchor="middle" font-size="10">Chunked Prefill Enabled</text>
    <text x="304" y="134" text-anchor="middle" fill="#5ef2c0" font-weight="700">+1.4x to 1.7x</text>

    <path d="M396 91 L430 91" stroke="#a3e635" stroke-width="2"/>
    <rect x="434" y="34" width="176" height="114" rx="10" fill="#0f1b33" stroke="#c084fc" stroke-width="1.5"/>
    <text x="522" y="58" text-anchor="middle" fill="#c084fc" font-weight="700">STEP 2: KERNELS + SPEC</text>
    <text x="522" y="78" text-anchor="middle" font-size="10">FlashInfer / CUDA Graphs</text>
    <text x="522" y="96" text-anchor="middle" font-size="10">Speculative Decoding</text>
    <text x="522" y="114" text-anchor="middle" font-size="10">NVLink TP / Disagg Prefill</text>
    <text x="522" y="134" text-anchor="middle" fill="#5ef2c0" font-weight="700">2x+ Decode Speed</text>

    <path d="M614 91 L648 91" stroke="#a3e635" stroke-width="2"/>
    <rect x="652" y="48" width="144" height="86" rx="10" fill="#0e2214" stroke="#a3e635" stroke-width="1.8"/>
    <text x="724" y="74" text-anchor="middle" fill="#a3e635" font-weight="700">TUNED H200</text>
    <text x="724" y="94" text-anchor="middle" font-size="10">700+ tok/s decode</text>
    <text x="724" y="114" text-anchor="middle" fill="#a3e635" font-weight="700">1,505 tok/s c=32</text>
  </g>
</svg>"""

SVG_FABRIC_TOPO = """<svg viewBox="0 0 820 210" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="10" width="808" height="190" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">
    <rect x="26" y="34" width="230" height="142" rx="10" fill="#0f1b33" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="141" y="58" text-anchor="middle" fill="#38bdf8" font-weight="700">SINGLE-NODE PoC (1x H200)</text>
    <text x="141" y="80" text-anchor="middle" font-size="10">1gpu-16vcpu-200gb (~$5.40/hr)</text>
    <text x="141" y="100" text-anchor="middle" font-size="10">141 GB HBM3e @ 4.8 TB/s</text>
    <text x="141" y="120" text-anchor="middle" font-size="10">VPC / PCIe (No IB needed)</text>
    <text x="141" y="146" text-anchor="middle" fill="#a3e635" font-weight="700">32B-70B Inference &amp; LoRA</text>

    <path d="M262 105 L306 105" stroke="#a3e635" stroke-width="2"/>
    <text x="284" y="96" text-anchor="middle" fill="#a3e635" font-size="9">3-line</text>
    <text x="284" y="120" text-anchor="middle" fill="#a3e635" font-size="9">Tofu</text>

    <rect x="312" y="34" width="230" height="142" rx="10" fill="#131630" stroke="#c084fc" stroke-width="1.5"/>
    <text x="427" y="58" text-anchor="middle" fill="#c084fc" font-weight="700">8x H200 HGX NODE</text>
    <text x="427" y="80" text-anchor="middle" font-size="10">8gpu-128vcpu-1600gb (~$43.20/hr)</text>
    <text x="427" y="100" text-anchor="middle" font-size="10">1,128 GB HBM3e Pool</text>
    <text x="427" y="120" text-anchor="middle" font-size="10">900 GB/s NVSwitch Intra-Node</text>
    <text x="427" y="146" text-anchor="middle" fill="#c084fc" font-weight="700">405B / 671B MoE Serving</text>

    <path d="M548 105 L586 105" stroke="#ffb347" stroke-width="2"/>
    <rect x="592" y="34" width="202" height="142" rx="10" fill="#1f150a" stroke="#ffb347" stroke-width="1.5"/>
    <text x="693" y="58" text-anchor="middle" fill="#ffb347" font-weight="700">MULTI-NODE IB FABRIC</text>
    <text x="693" y="80" text-anchor="middle" font-size="10">8x 400 Gb/s Quantum-2 IB</text>
    <text x="693" y="100" text-anchor="middle" font-size="10">3.2 Tb/s RDMA per Node</text>
    <text x="693" y="120" text-anchor="middle" font-size="10">Rail-Optimized Non-Blocking</text>
    <text x="693" y="146" text-anchor="middle" fill="#ffb347" font-weight="700">Pre-Training &amp; Soperator</text>
  </g>
</svg>"""

SVG_MK8S_SOPERATOR = """<svg viewBox="0 0 820 205" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="189" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">
    <rect x="24" y="24" width="372" height="72" rx="9" fill="#0f1b33" stroke="#38bdf8" stroke-width="1.4"/>
    <text x="210" y="48" text-anchor="middle" fill="#38bdf8" font-weight="700">INFERENCE &amp; APPS (KUBERNETES NATIVE)</text>
    <text x="210" y="68" text-anchor="middle" font-size="10">vLLM / SGLang + Multi-LoRA + Cilium Policies</text>
    <text x="210" y="84" text-anchor="middle" font-size="10" fill="#5ef2c0">MIG / DRA Multi-Tenant GPU Slicing</text>

    <rect x="424" y="24" width="372" height="72" rx="9" fill="#181028" stroke="#c084fc" stroke-width="1.4"/>
    <text x="610" y="48" text-anchor="middle" fill="#c084fc" font-weight="700">TRAINING &amp; HPC (NEBIUS SOPERATOR)</text>
    <text x="610" y="68" text-anchor="middle" font-size="10">Native Slurm UX: sbatch / srun / Enroot / Pyxis</text>
    <text x="610" y="84" text-anchor="middle" font-size="10" fill="#ffb347">Auto GPU Health Checks + Node Self-Healing</text>

    <rect x="24" y="114" width="772" height="66" rx="9" fill="#0e2214" stroke="#a3e635" stroke-width="1.6"/>
    <text x="410" y="138" text-anchor="middle" fill="#a3e635" font-weight="700">COMMON SUBSTRATE: NEBIUS MANAGED SERVICE FOR KUBERNETES (MK8s v1.36+)</text>
    <text x="410" y="158" text-anchor="middle" font-size="10">CPU System Pool + H200/B200 GPU Node Groups + NVIDIA GPU/Network Operators + 400G Quantum-2 IB</text>
  </g>
</svg>"""

SVG_LATENCY_WATERFALL = """<svg viewBox="0 0 820 190" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="174" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10.5" fill="#e2e8f0">
    <text x="24" y="34" fill="#f87171" font-weight="700">BEFORE (DEFAULT FP16 vLLM | ~350 tok/s | LONG PROMPT STALLS)</text>
    <rect x="24" y="44" width="180" height="28" rx="5" fill="#7f1d1d" stroke="#f87171"/>
    <text x="114" y="62" text-anchor="middle" font-size="10">Queue Wait: 420ms</text>
    <rect x="208" y="44" width="210" height="28" rx="5" fill="#78350f" stroke="#ffb347"/>
    <text x="313" y="62" text-anchor="middle" font-size="10">Unchunked Prefill: 510ms</text>
    <rect x="422" y="44" width="370" height="28" rx="5" fill="#1e293b" stroke="#94a3b8"/>
    <text x="607" y="62" text-anchor="middle" font-size="10">BF16 Decode (HBM Bottlenecked): ~2.85ms/tok</text>

    <text x="24" y="106" fill="#a3e635" font-weight="700">AFTER (SA TUNED: FP8 + PREFIX CACHE + CHUNKED PREFILL + SPEC DECODE | 700+ tok/s)</text>
    <rect x="24" y="116" width="52" height="28" rx="5" fill="#0c2a3a" stroke="#38bdf8"/>
    <text x="50" y="134" text-anchor="middle" font-size="9">Q:35ms</text>
    <rect x="80" y="116" width="118" height="28" rx="5" fill="#0e2a1e" stroke="#5ef2c0"/>
    <text x="139" y="134" text-anchor="middle" font-size="10">Cached TTFT: 160ms</text>
    <rect x="202" y="116" width="248" height="28" rx="5" fill="#1a2e0b" stroke="#a3e635" stroke-width="1.5"/>
    <text x="326" y="134" text-anchor="middle" fill="#a3e635" font-weight="700">FP8 + Spec Decode: 2x+ Faster</text>
    <text x="466" y="134" fill="#a3e635" font-weight="700">&lt;- 54% less wall time on same H200</text>
    <text x="24" y="166" fill="#94a3b8" font-size="9.5">Illustrative SA profiling breakdown matching Nebius SA 350 -&gt; 700+ tok/s optimization pattern.</text>
  </g>
</svg>"""

SVG_DATALOADER_PIPE = """<svg viewBox="0 0 820 185" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="169" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10.5" fill="#e2e8f0">
    <text x="24" y="34" fill="#f87171" font-weight="700">STARVED H200 (22% AVG UTIL): TINY POSIX FILES + SYNC CHECKPOINTS</text>
    <polyline points="24,84 70,84 85,46 115,46 130,84 220,84 235,46 265,46 280,84 390,84 405,46 435,46 450,84 580,84 595,46 625,46 640,84 790,84" fill="none" stroke="#f87171" stroke-width="2.2"/>
    <text x="665" y="64" fill="#f87171" font-size="9.5">Idle waiting on I/O</text>

    <text x="24" y="116" fill="#a3e635" font-weight="700">SATURATED H200 (93% AVG UTIL): WEBDATASET SHARDS + ASYNC PREFETCH + NVMe CACHE</text>
    <polyline points="24,158 45,128 790,128" fill="none" stroke="#a3e635" stroke-width="2.5"/>
    <text x="615" y="148" fill="#a3e635" font-size="9.5">Sustained 91-95% SM utilization</text>
  </g>
</svg>"""

SVG_FINOPS_CURVE = """<svg viewBox="0 0 820 185" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="169" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10.5" fill="#e2e8f0">
    <text x="24" y="32" fill="#38bdf8" font-weight="700">LIVE H200 SXM UNIT-COST COLLAPSE ($5.40/HR GPU-ONLY | QWEN2.5-32B-AWQ)</text>
    <rect x="24" y="48" width="520" height="28" rx="6" fill="#3b1616" stroke="#f87171"/>
    <text x="36" y="66" fill="#fecaca">c=1 (79 tok/s @ 489W)</text>
    <text x="556" y="66" fill="#f87171" font-weight="700">$18.99 / 1M out</text>

    <rect x="24" y="88" width="120" height="28" rx="6" fill="#2c210b" stroke="#ffb347"/>
    <text x="156" y="106" fill="#ffb347" font-weight="700">c=8 (~540 tok/s) -&gt; ~$2.78 / 1M out</text>

    <rect x="24" y="128" width="38" height="28" rx="6" fill="#172c0c" stroke="#a3e635" stroke-width="1.6"/>
    <text x="74" y="146" fill="#a3e635" font-weight="700">c=32 (1,505.2 tok/s @ 587W) -&gt; $0.997 / 1M out (19x cheaper!)</text>
  </g>
</svg>"""

SVG_HYBRID_ROUTER = """<svg viewBox="0 0 820 200" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="10" width="808" height="180" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10.5" fill="#e2e8f0">
    <rect x="20" y="64" width="168" height="72" rx="10" fill="#0f1b33" stroke="#5ef2c0" stroke-width="1.6"/>
    <text x="104" y="92" text-anchor="middle" fill="#5ef2c0" font-weight="700">OPENAI GATEWAY</text>
    <text x="104" y="114" text-anchor="middle" font-size="9.5">Policy + DLP + Logs</text>

    <path d="M192 82 L248 44" stroke="#ffb347" stroke-width="1.8"/>
    <path d="M192 100 L248 100" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="5 4"/>
    <path d="M192 118 L248 156" stroke="#a3e635" stroke-width="2"/>

    <rect x="252" y="22" width="544" height="44" rx="8" fill="#1e1409" stroke="#ffb347" stroke-width="1.3"/>
    <text x="268" y="48" fill="#ffb347" font-weight="700">TIER 0 LOCAL</text>
    <text x="394" y="48" font-size="9.5">Sensitive ePHI/MNPI routed locally (Prod: Audited DLP + BAA)</text>

    <rect x="252" y="78" width="544" height="44" rx="8" fill="#0c1a2e" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="5 4"/>
    <text x="268" y="104" fill="#38bdf8" font-weight="700">TIER 1 BURST</text>
    <text x="394" y="104" font-size="9.5">Nebius Token Factory ($0 idle, pay-per-token spiky traffic)</text>

    <rect x="252" y="134" width="544" height="44" rx="8" fill="#0e2214" stroke="#a3e635" stroke-width="1.5"/>
    <text x="268" y="160" fill="#a3e635" font-weight="700">TIER 2 DEDICATED</text>
    <text x="394" y="160" font-size="9.5">Nebius MK8s H200 SXM (1,505 tok/s c=32 | $0.997/1M GPU-only)</text>
  </g>
</svg>"""

MODULES = [
    {
        "num": "01",
        "slug": "01-sa-culture",
        "title": "The Nebius SA Craft & Proactive Optimization",
        "short": "SA Culture & Craft",
        "desc": "How Nebius Solutions Architects operate: digging into Customer code, chasing 2x inference speedups, bridging accounts to Product, and staying humble in a fast-moving AI field.",
        "tags": "solutions architect culture proactive optimization 350 700 tok/s hands-on customer obsessed cross-functional",
        "read": "8 min read",
        "body": f"""
<p>In Nebius's own words from the Solutions Architect team (<em>"What does a Solutions Architect do at Nebius?"</em>), the line between a generic cloud pre-sales role and a Nebius Solutions Architect is sharp: <strong>Nebius SAs do not stop when the cluster is green.</strong> Platform uptime is table stakes. The job is finished only when the Customer's actual AI workload is running fast, reliably, and economically in production.</p>

<div class="fg-callout lime">
  <div class="fg-callout-title">Core Principle from the Nebius SA Team</div>
  <p style="margin:0;">"At Nebius, we don't only care that our platform is working perfectly. We need to make sure that the Customer is solving their problem. And if an inefficiency is rooted inside their workloads or how their code is running on top of the platform, we are first to proactively come and help them solve this problem."</p>
</div>

<div class="fg-diagram">
  {SVG_SA_LOOP}
  <div class="fg-diagram-cap">The 4-stage Nebius SA operating loop: from Day-1 discovery to proactive 2x code optimization and Product PR handoff.</div>
</div>

<h2>1. The Five Operating Traits of a Nebius SA</h2>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Trait</th><th>What Generic Cloud SAs Do</th><th>How Nebius SAs Operate</th></tr></thead>
  <tbody>
    <tr><td><strong>Hands-On Depth</strong></td><td>Focus primarily on high-level reference architectures and ticket escalation.</td><td>Jump into Customer vLLM flags, PyTorch dataloaders, OpenTofu modules, and NCCL profiles directly.</td></tr>
    <tr><td><strong>Proactive Optimization</strong></td><td>Wait for a Customer to complain about latency.</td><td>Audit already-happy Customers and find 2x decode wins (e.g., 350 tok/s -> 700+ tok/s).</td></tr>
    <tr><td><strong>Cross-Functional Bridge</strong></td><td>Relay vague feature requests to Product.</td><td>Pair account context with minimal reproducible bug specs, workarounds, and concrete PR/API proposals.</td></tr>
    <tr><td><strong>Production Maturity</strong></td><td>Build toy notebooks that stall in security or FinOps review.</td><td>Ship SLAs, multi-tenant isolation, Prometheus/Grafana observability, and hard GPU spend guardrails from Day 1.</td></tr>
    <tr><td><strong>Humble Velocity</strong></td><td>Stick strictly to familiar legacy playbooks.</td><td>Admit what you do not know yet, learn in public, tinker relentlessly, and pick a deep corner to own.</td></tr>
  </tbody>
</table>
</div>

<h2>2. The Proactive 2x Mindset: Why Happy Customers Still Need You</h2>
<p>One of the most revealing stories from the Nebius SA team is taking a Customer who was <em>already happy</em> with their service and doubling their decode speed from <strong>350 tok/s to over 700 tok/s</strong>. Every successive optimization in GPU inference gets harder than the last, which is exactly why proactive SA engineering creates massive Customer loyalty and expands GPU footprint:</p>
<ul>
  <li><strong>Half the GPU cost per token</strong> lets the Customer unlock new internal use cases (agents, RAG, multi-turn copilots) that previously failed ROI review.</li>
  <li><strong>Faster decode (TPOT) and time-to-first-token (TTFT)</strong> directly improve end-user retention in Customer-facing AI products.</li>
  <li><strong>Trust compounds:</strong> When an SA shows up unprompted with a profiled flamegraph and a 2x patch, Nebius stops looking like a GPU landlord and becomes the Customer's AI engineering partner.</li>
</ul>

<h2>3. Weekly Operating Rhythm of an Enterprise AI SA</h2>
<ol>
  <li><strong>Discovery &amp; Architecture Framing:</strong> Translate vague "we want AI" goals into concrete token volumes, latency budgets (TTFT/TPOT), privacy boundaries, and 3-tier economics.</li>
  <li><strong>48-Hour Customer Zero Proof:</strong> Stand up a real, budget-capped OpenTofu + MK8s + vLLM environment on live silicon instead of arguing over hypotheticals.</li>
  <li><strong>Workload Profiling &amp; Tuning:</strong> Inspect GPU SM utilization, HBM3e bandwidth, KV-cache pressure, and data-loader stalls inside the Customer's actual container.</li>
  <li><strong>Closing the Loop to Product:</strong> Document every Day-1 friction point (registry gaps, taint behavior, billing locks, OS/CUDA coupling) so Product eliminates the friction for the next 100 Customers.</li>
</ol>

<div class="fg-callout cyan">
  <div class="fg-callout-title">Field Check for Your Next Customer Call</div>
  <p style="margin:0;">Never ask only "Are your GPUs online?" Ask: <em>"What is your current P95 TTFT, decode tok/s, and GPU utilization at peak concurrency, and can we profile one container together for 30 minutes?"</em></p>
</div>
""",
    },
    {
        "num": "02",
        "slug": "02-architecture-silicon",
        "title": "Nebius AI Cloud Architecture & NVIDIA Silicon",
        "short": "Architecture & Silicon",
        "desc": "Regions, availability zones, NVIDIA H200 SXM vs 8x HGX vs B200/GB200, 141 GB HBM3e bandwidth, NVSwitch, and 400 Gb/s Quantum-2 InfiniBand fabric topology.",
        "tags": "h200 sxm hgx b200 gb200 hbm3e infiniband quantum-2 nvlink nvswitch us-central1-a us-central1-b silicon",
        "read": "10 min read",
        "body": f"""
<p>Nebius AI Cloud is engineered from the ground up as an AI-native cloud: bare-metal-grade NVIDIA GPU servers, non-blocking Quantum-2 InfiniBand fabrics, and a clean control plane without 15 years of legacy general-purpose cloud cruft. Understanding the physical silicon and interconnect boundaries is how an SA right-sizes every Customer workload on the first call.</p>

<div class="fg-diagram">
  {SVG_FABRIC_TOPO}
  <div class="fg-diagram-cap">Scaling path from a single-GPU H200 SXM proof-of-concept to 8x HGX NVSwitch and multi-node 400 Gb/s Quantum-2 InfiniBand.</div>
</div>

<h2>1. NVIDIA GPU Lineup &amp; Memory Bandwidth Physics</h2>
<p>Modern LLM inference decode is almost always <strong>memory-bandwidth bound</strong>, not FLOPS bound. Every generated token must stream the entire model's active weights from HBM into the GPU compute cores. That makes HBM capacity and HBM bandwidth the two most important hardware numbers an SA carries in their head:</p>

<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>GPU Tier</th><th>VRAM / GPU</th><th>HBM Bandwidth</th><th>Intra-Node Link</th><th>Sweet-Spot Workloads</th></tr></thead>
  <tbody>
    <tr><td><strong>1x H200 SXM</strong></td><td>141 GB HBM3e</td><td>4.8 TB/s</td><td>Single GPU (PCIe/VPC)</td><td>7B-70B FP8/AWQ serving, LoRA multi-tenancy, rapid PoCs (proven 1,505 tok/s @ c=32 on 32B AWQ).</td></tr>
    <tr><td><strong>8x H200 HGX</strong></td><td>1,128 GB pool</td><td>38.4 TB/s agg</td><td>900 GB/s NVSwitch</td><td>70B BF16, 405B FP8, 671B MoE, high-concurrency production inference, medium fine-tuning.</td></tr>
    <tr><td><strong>8x B200 HGX</strong></td><td>1,440 GB pool</td><td>64 TB/s agg</td><td>1.8 TB/s NVLink 5</td><td>Ultra-low-latency FP4/FP8 serving, heavy RLHF/post-training, next-gen reasoning models.</td></tr>
    <tr><td><strong>GB200 NVL72</strong></td><td>Rack-scale coherent</td><td>Coherent NVLink</td><td>Rack-scale NVLink Switch</td><td>Frontier pre-training, trillion-parameter MoE expert parallelism, massive disaggregated inference.</td></tr>
  </tbody>
</table>
</div>

<h2>2. Availability Zones &amp; Fabric Quotas (Real Field Gotcha)</h2>
<div class="fg-callout amber">
  <div class="fg-callout-title">Real Field Detail: us-central1 Fabric Placement</div>
  <p style="margin:0;">In Nebius <code>us-central1</code>, H200 NVLink/InfiniBand fabrics live in specific zones (e.g., <code>us-central1-a</code> for H200 fabrics vs <code>us-central1-b</code> for B200). Always verify active project fabric quota and GPU cluster placement before writing multi-node OpenTofu presets.</p>
</div>

<h2>3. When Does a Customer Actually Need InfiniBand?</h2>
<ul>
  <li><strong>Single-node inference (1x or 8x H200):</strong> Traffic stays inside one GPU or across the 900 GB/s NVSwitch backplane. Standard VPC networking is plenty for HTTP/gRPC ingress.</li>
  <li><strong>Multi-node distributed training (FSDP / Megatron / DeepSpeed):</strong> Gradient AllReduce across nodes saturates Ethernet instantly. You need <strong>8x 400 Gb/s Quantum-2 InfiniBand (3.2 Tb/s RDMA per node)</strong> with GPUDirect RDMA so GPUs stay above 85% MFU.</li>
  <li><strong>Multi-node disaggregated prefill-decode &amp; huge MoE inference:</strong> Passing KV-cache pages between prefill nodes and decode nodes at millisecond latency requires RDMA over InfiniBand (NIXL / Mooncake / LMCache patterns).</li>
</ul>

<h2>4. Live Silicon Proof from Customer Zero</h2>
<p>On December 12, 2026 in Project NixNet (<code>us-central1</code>), a single <code>1gpu-16vcpu-200gb</code> H200 SXM node booted Ready in <strong>1m54s</strong> with Driver <code>580.196.07</code>, CUDA <code>13.0</code>, and <code>143,771 MiB</code> HBM3e visible inside the vLLM pod. You can inspect the verbatim logs at <a href="/proofs/nvidia-smi-h200.txt" target="_blank" rel="noopener">/proofs/nvidia-smi-h200.txt</a> and <a href="/proofs/cluster-snapshot.txt" target="_blank" rel="noopener">/proofs/cluster-snapshot.txt</a>.</p>
""",
    },
    {
        "num": "03",
        "slug": "03-mk8s-soperator",
        "title": "MK8s, GPU Operator & Soperator (Slurm-on-K8s)",
        "short": "MK8s & Soperator",
        "desc": "Running Managed Service for Kubernetes (MK8s) with Cilium, NVIDIA GPU Operator, MIG/DRA multi-tenancy, and Nebius Soperator for Slurm-native ML teams.",
        "tags": "mk8s kubernetes soperator slurm cilium gpu operator mig dra taint ubuntu cuda opentofu",
        "read": "10 min read",
        "body": """
<p>Enterprise AI teams split cleanly into two camps: <strong>Platform/Inference teams</strong> who live in Kubernetes, and <strong>Research/Training teams</strong> who live in Slurm. Nebius's architectural superpower is using <strong>Managed Service for Kubernetes (MK8s)</strong> as the common cloud substrate and running <strong>Soperator</strong> (Nebius's open-source Slurm-on-Kubernetes operator) directly on top when Customers want Slurm.</p>

<div class="fg-diagram">
  """ + SVG_MK8S_SOPERATOR + """
  <div class="fg-diagram-cap">One MK8s control plane running both Kubernetes-native vLLM inference and Slurm-native Soperator training.</div>
</div>

<h2>1. MK8s Control Plane &amp; Node Group Anatomy</h2>
<ul>
  <li><strong>Managed Control Plane:</strong> Nebius manages etcd, API server, and upgrades (v1.36.6 verified in our live run) with Cilium eBPF CNI for high-performance pod networking and Layer-3/4/7 NetworkPolicies.</li>
  <li><strong>Separation of System vs GPU Node Pools:</strong> Always deploy a small CPU-only system pool alongside GPU node groups in production. On a 1-node GPU PoC (see Finding F6), applying the <code>nvidia.com/gpu=present:NoSchedule</code> taint will stall CoreDNS, Cilium operator, and metrics pods unless you omit the taint for the PoC or add a CPU system node.</li>
  <li><strong>OS + CUDA Coupling (Finding F8):</strong> Pin the exact validated Ubuntu + CUDA image preset (e.g., <code>ubuntu24.04</code> + <code>cuda13.0</code>) in OpenTofu so driver/kernel mismatches never surface mid-apply.</li>
</ul>

<div class="fg-code-wrap">
  <div class="fg-code-head"><span>hcl // modules/gpu-node-group/main.tf (verified pattern)</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>resource "nebius_mk8s_v1_node_group" "h200" {
  parent_id = var.cluster_id
  name      = "h200-sxm-pool"
  fixed_node_count = var.node_count

  template {
    resources {
      platform = "gpu-h200-sxm"
      preset   = var.gpu_preset # "1gpu-16vcpu-200gb" or "8gpu-128vcpu-1600gb"
    }
    gpu_settings {
      drivers_preset = "cuda13.0"
    }
    os = "ubuntu24.04"
    network_interfaces {
      subnet_id = var.subnet_id
    }
  }
}</code></pre>
</div>

<h2>2. Soperator: Winning Slurm-Native ML Teams Without Bare-Metal Headaches</h2>
<p>When a research lab or frontier model team says <em>"We use Slurm, not Kubernetes,"</em> Soperator is the killer answer:</p>
<ul>
  <li><strong>Real Slurm UX:</strong> Researchers keep their exact <code>sbatch</code>, <code>srun</code>, <code>squeue</code>, and PyTorch/Enroot/Pyxis workflows.</li>
  <li><strong>Kubernetes Self-Healing Underneath:</strong> Automated GPU health checks (DCGM + NCCL sanity checks), automatic cordoning/draining of unhealthy nodes, and unified Prometheus/Grafana observability.</li>
  <li><strong>Elastic Fleet Sharing:</strong> One MK8s substrate can run Slurm training via Soperator overnight and scale up vLLM inference pools during business hours, alongside Ray, SkyPilot, or Kueue.</li>
</ul>

<h2>3. Multi-Tenant GPU Sharing: MIG &amp; DRA</h2>
<ul>
  <li><strong>MIG (Multi-Instance GPU):</strong> Hardware-level SM and HBM3e partitioning on H200 (e.g., up to 7 isolated 1g.18gb slices or 2x 3g.71gb slices) when tenants need strict hardware fault and memory isolation.</li>
  <li><strong>DRA (Dynamic Resource Allocation):</strong> Modern Kubernetes resource claims that let schedulers allocate exact GPU slices, NVLink topologies, and InfiniBand devices declaratively without brittle extended-resource hacks.</li>
</ul>

<div class="fg-callout cyan">
  <div class="fg-callout-title">SA Verification Commands After MK8s Boot</div>
  <p style="margin:0;">Run <code>kubectl get nodes -o custom-columns=NAME:.metadata.name,STATUS:.status.conditions[-1].type,GPU:.status.allocatable.nvidia\\.com/gpu</code> and verify <code>nvidia-smi</code> inside a test pod before handing kubeconfig to the Customer.</p>
</div>
""",
    },
    {
        "num": "04",
        "slug": "04-inference-tuning",
        "title": "Blazing-Fast Inference Tuning: The 350 -> 700+ tok/s Playbook",
        "short": "Inference Tuning (2x)",
        "desc": "The exact engineering playbook behind doubling Customer decode speeds: vLLM, SGLang, FP8/AWQ, KV-cache math, chunked prefill, prefix caching, speculative decoding, and disaggregated prefill-decode.",
        "tags": "inference tuning vllm sglang tensorrt-llm fp8 awq kv-cache pagedattention speculative decoding prefix caching chunked prefill ttft tpot 350 700 1505",
        "read": "12 min read",
        "body": f"""
<p>This is the signature module of a Nebius Solutions Architect. In the Dec 10 SA video, the team shared how they took an already-happy Customer from <strong>350 tok/s to 700+ tok/s</strong> decode speed. Doubling inference throughput on the same GPU silicon is not magic; it is disciplined bottleneck diagnosis across memory bandwidth, KV-cache utilization, batching, and kernel efficiency.</p>

<div class="fg-diagram">
  {SVG_INFERENCE_PIPE}
  <div class="fg-diagram-cap">Systematic 2x+ inference acceleration pipeline on NVIDIA H200 SXM (141 GB HBM3e @ 4.8 TB/s).</div>
</div>

<h2>1. Know the Two Regimes: Prefill (Compute-Bound) vs Decode (Bandwidth-Bound)</h2>
<ul>
  <li><strong>Prefill (TTFT - Time to First Token):</strong> Processes all prompt tokens in parallel via large matrix multiplications. Bottlenecked by Tensor Core FLOPS. Long RAG prompts (16k-64k tokens) can stall decode for every other user in the batch unless <strong>chunked prefill</strong> is enabled.</li>
  <li><strong>Decode (TPOT - Time Per Output Token):</strong> Generates 1 token per forward pass per active sequence. Bottlenecked by <strong>HBM3e memory bandwidth (4.8 TB/s on H200)</strong>. Batching multiple concurrent requests amortizes weight reads across users, unlocking massive aggregate throughput.</li>
</ul>

<h2>2. Our Live H200 SXM Benchmark Proof (Qwen2.5-32B-AWQ on vLLM)</h2>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Concurrency</th><th>Aggregate Throughput</th><th>GPU Power</th><th>GPU-Only Cost ($5.40/hr)</th><th>Takeaway</th></tr></thead>
  <tbody>
    <tr><td><code>c=1</code></td><td>79.0 tok/s</td><td>489W</td><td>$18.99 / 1M out</td><td>Single user barely scratches H200 compute; bandwidth-limited.</td></tr>
    <tr><td><code>c=8</code></td><td>530.9 tok/s</td><td>527W</td><td>$2.83 / 1M out</td><td>Continuous batching amortizes weight reads ~6.7x.</td></tr>
    <tr><td><code>c=32</code></td><td><strong>1,505.2 tok/s</strong></td><td><strong>587W</strong></td><td><strong>$0.997 / 1M out</strong></td><td><strong>19x throughput jump for only +98W power draw.</strong></td></tr>
  </tbody>
</table>
</div>

<h2>3. The 7 Highest-Leverage Tuning Knobs (In Order)</h2>
<ol>
  <li><strong>FP8 / AWQ Weight Quantization:</strong> Dropping a 32B-70B model from BF16 (2 bytes/param) to FP8 (1 byte/param) or AWQ INT4 (0.5 bytes/param) cuts HBM weight-read traffic 2x-4x immediately, boosting both decode speed and free KV-cache headroom. H200 has native FP8 Tensor Cores with negligible accuracy loss.</li>
  <li><strong>FP8 KV-Cache (<code>--kv-cache-dtype fp8</code>):</strong> Doubles the number of concurrent long-context sessions that fit in 141 GB HBM3e before preemption/eviction kicks in.</li>
  <li><strong>Automatic Prefix Caching (<code>--enable-prefix-caching</code>):</strong> For system prompts, agent loops, and RAG templates, reusing cached KV blocks slashes TTFT by 50-80% and eliminates redundant prefill compute.</li>
  <li><strong>Chunked Prefill (<code>--enable-chunked-prefill</code>):</strong> Breaks long prompts into bounded chunks interleaved with decode steps so one 32k-token prompt never freezes TPOT for 30 other users.</li>
  <li><strong>CUDA Graphs + FlashInfer Backend:</strong> Eliminates Python/CPU launch overhead on small-batch decode steps (critical when chasing 500-700+ tok/s per stream).</li>
  <li><strong>Speculative Decoding (<code>--speculative-config</code>):</strong> Uses a tiny draft head (draft model, EAGLE, N-gram, or MTP) to propose 3-5 tokens and verifies them in a single H200 forward pass. Ideal for code generation and structured JSON where acceptance rates exceed 70%, delivering 1.6x-2.3x single-stream decode speedups.</li>
  <li><strong>Disaggregated Prefill &amp; Decode (Multi-Node / Multi-GPU):</strong> Separates prefill-heavy GPUs from decode-heavy GPUs over NVLink or 400G InfiniBand so TTFT and TPOT SLAs never fight each other.</li>
</ol>

<div class="fg-code-wrap">
  <div class="fg-code-head"><span>bash // Production H200 SXM vLLM Launch Profile</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>vllm serve Qwen/Qwen2.5-32B-Instruct-AWQ \
  --dtype auto \
  --quantization awq_marlin \
  --kv-cache-dtype fp8 \
  --gpu-memory-utilization 0.92 \
  --max-model-len 32768 \
  --enable-prefix-caching \
  --enable-chunked-prefill \
  --max-num-batched-tokens 8192 \
  --max-num-seqs 128 \
  --port 8000</code></pre>
</div>

<div class="fg-diagram">
  {SVG_LATENCY_WATERFALL}
  <div class="fg-diagram-cap">Latency waterfall: how prefix caching, chunked prefill, FP8, and speculative decoding cut wall time over 50%.</div>
</div>

<h2>4. Customer Code Triage: Illustrative Before vs After SA Diff</h2>
<div class="fg-code-wrap">
  <div class="fg-code-head"><span>diff // Customer vLLM Launch Config (350 tok/s -&gt; 700+ tok/s)</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>- vllm serve Qwen/Qwen2.5-32B-Instruct --dtype bfloat16 --max-model-len 32768
+ vllm serve Qwen/Qwen2.5-32B-Instruct-FP8 \
+   --quantization fp8 \
+   --kv-cache-dtype fp8 \
+   --gpu-memory-utilization 0.92 \
+   --enable-prefix-caching \
+   --enable-chunked-prefill \
+   --max-num-batched-tokens 8192 \
+   --speculative-config '{{"method": "ngram", "num_speculative_tokens": 5, "prompt_lookup_max": 4}}'</code></pre>
</div>

<div class="fg-callout lime">
  <div class="fg-callout-title">Try It Live in Lab 2</div>
  <p style="margin:0;">Open the <a href="/fg/labs/#lab-diagnoser">350 -> 700+ tok/s Bottleneck Diagnoser</a> to plug in a Customer's observed TTFT, TPOT, GPU util, and VRAM % and get tailored vLLM/SGLang tuning flags instantly.</p>
</div>
""",
    },
    {
        "num": "05",
        "slug": "05-token-factory",
        "title": "Nebius Token Factory & Open-Source Models",
        "short": "Token Factory",
        "desc": "When to route traffic to serverless Nebius Token Factory vs dedicated MK8s H200s, open-weight model selection, fine-tuning + LoRA adapters, and crossover economics.",
        "tags": "token factory serverless open source models qwen llama deepseek nemotron lora fine-tuning burst crossover f4",
        "read": "8 min read",
        "body": f"""
<p>As the Nebius SA team highlighted in their Dec 10 video, <strong>Token Factory</strong> is seeing rapid product and partnership momentum. For an enterprise SA, Token Factory is not a replacement for dedicated MK8s H200 clusters: it is the <strong>serverless Tier 1 complement</strong> that removes idle GPU burn for spiky, experimental, and low-duty-cycle workloads.</p>

<div class="fg-diagram">
  {SVG_HYBRID_ROUTER}
  <div class="fg-diagram-cap">3-Tier Hybrid AI routing: Tier 0 local policy route, Tier 1 Token Factory serverless burst, Tier 2 dedicated MK8s H200.</div>
</div>

<h2>1. The Decision Matrix: Token Factory vs Dedicated H200 SXM</h2>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Workload Signal</th><th>Use Nebius Token Factory (Tier 1)</th><th>Use Dedicated MK8s H200 (Tier 2)</th></tr></thead>
  <tbody>
    <tr><td><strong>Traffic Pattern</strong></td><td>Spiky, bursty, off-hours quiet, pilot/eval runs.</td><td>Steady production concurrency (c=8 to c=32+).</td></tr>
    <tr><td><strong>Idle Economics</strong></td><td><strong>$0 idle</strong> (strictly pay-per-token).</td><td>~$5.40/hr on-demand (~$2.50/hr spot cap) while lit.</td></tr>
    <tr><td><strong>Unit Cost at Scale</strong></td><td>Fixed per-1M token list rate.</td><td>Collapses down to <strong>$0.997/1M</strong> (GPU-only) at c=32.</td></tr>
    <tr><td><strong>Customization</strong></td><td>Base &amp; low-latency Fast flavors (speculative decoding, PagedAttention) + hosted SFT &amp; LoRA post-training.</td><td>Full kernel control, custom LoRA routers, Cilium isolation, Soperator.</td></tr>
  </tbody>
</table>
</div>

<h2>2. The First-Mover Moat: Fine-Tune Once -> Serve Many Securely</h2>
<p>Outside hyperscaler anchor commitments, building a private single-tenant datacenter for one enterprise traps CapEx on idle GPUs (the dark-fiber lesson of 2000). The winning enterprise business model is:</p>
<ol>
  <li>Start on <strong>Token Factory</strong> to benchmark open-weight families (Qwen2.5/3, Llama 3.3, DeepSeek, Nemotron) against the Customer's real eval set in 48 hours with zero idle burn.</li>
  <li>Fine-tune a compact 14B-32B domain model (or per-Customer <strong>LoRA adapters</strong>) on proprietary domain data.</li>
  <li>Graduate steady volume onto shared multi-tenant <strong>Nebius MK8s H200s</strong> with Cilium isolation + vLLM multi-LoRA serving for compounding software-grade gross margin.</li>
</ol>

<div class="fg-callout amber">
  <div class="fg-callout-title">Customer Zero Field Note (Finding F4)</div>
  <p style="margin:0;">Nebius Token Factory currently uses a separate billing onboarding flow from core Nebius AI Cloud prepaid credits. Flag this early in discovery so Customer procurement sets up both billing scopes cleanly instead of hitting a surprise wall on Day 1.</p>
</div>
""",
    },
    {
        "num": "06",
        "slug": "06-storage-data-pipelines",
        "title": "Storage & High-Throughput AI Data Pipelines",
        "short": "Storage & Data",
        "desc": "Nebius S3-compatible Object Storage, Shared Filesystems, checkpoint bandwidth, preventing GPU data-loader starvation, and verified SigV4 round-trip patterns.",
        "tags": "storage s3 object storage shared filesystem lustre weka nvme checkpoints dataloader throughput sigv4",
        "read": "8 min read",
        "body": f"""
<p>A $43/hr 8x H200 HGX node sitting at 18% GPU utilization because its Python dataloader is waiting on storage I/O is the fastest way to burn a Customer's AI budget. Storage architecture is where hands-on SAs quietly save Customers hundreds of thousands of dollars.</p>

<h2>1. Choosing the Right Nebius Storage Tier</h2>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Storage Layer</th><th>Best Used For</th><th>SA Design Rule</th></tr></thead>
  <tbody>
    <tr><td><strong>Local NVMe Scratch</strong></td><td>Model weights cache, active training shards, fast temp scratch.</td><td>Pre-warm weights from S3 into local NVMe via initContainer so vLLM cold-start drops from minutes to seconds.</td></tr>
    <tr><td><strong>Nebius Shared Filesystem (VirtioFS)</strong></td><td>Multi-node POSIX checkpoints, shared datasets, Soperator home dirs.</td><td>Backed by VirtioFS for concurrent multi-node access; size throughput tier to match aggregate checkpoint burst and write 70B+ checkpoints asynchronously.</td></tr>
    <tr><td><strong>Nebius Object Storage (S3)</strong></td><td>Durable datasets, raw telemetry artifacts, model registry, audit logs.</td><td>Always set explicit bucket quota caps (e.g., 500 GiB in PoCs) and verify SigV4 SHA-256 round-trips.</td></tr>
  </tbody>
</table>
</div>

<h2>2. Eliminating GPU Starvation in Customer Workloads</h2>
<div class="fg-diagram">
  {SVG_DATALOADER_PIPE}
  <div class="fg-diagram-cap">Sawtooth GPU starvation from synchronous tiny-file POSIX reads vs sustained 93% SM utilization with sharded async prefetch.</div>
</div>
<ul>
  <li><strong>Symptom:</strong> Sawtooth GPU utilization (95% -> 0% -> 95%) in Grafana/DCGM every few seconds.</li>
  <li><strong>Root Cause:</strong> Synchronous checkpoint writes, unsharded tiny files (millions of 5 KB JPEGs over POSIX), or under-provisioned PyTorch <code>num_workers</code> / <code>prefetch_factor</code>.</li>
  <li><strong>Fix:</strong> Pack small files into WebDataset/Parquet shards in Nebius S3, stream with async prefetch, pin host memory (<code>pin_memory=True</code>), and offload checkpoints to a background thread.</li>
</ul>

<div class="fg-code-wrap">
  <div class="fg-code-head"><span>diff // Customer PyTorch DataLoader Triage (22% -&gt; 93% H200 Util)</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>- loader = DataLoader(PosixImageFolder("/mnt/shared/raw_jpegs"), batch_size=32, num_workers=1)
+ # Sharded WebDataset streaming from Nebius S3 / local NVMe cache with pinned memory + prefetch
+ dataset = wds.WebDataset("pipe:aws s3 cp s3://bucket/shards/train-{{0000..0255}}.tar -").shuffle(1000)
+ loader = DataLoader(dataset, batch_size=64, num_workers=8, pin_memory=True, prefetch_factor=4, persistent_workers=True)</code></pre>
</div>

<div class="fg-code-wrap">
  <div class="fg-code-head"><span>bash // Verified Nebius S3 Endpoint &amp; SigV4 Round-Trip Check (Finding F5)</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code># Always include https:// scheme explicitly (Finding F5)
export AWS_ENDPOINT_URL="https://storage.us-central1.nebius.cloud"
aws s3 cp telemetry.json s3://nixnet-customer-zero-2026/proofs/telemetry.json
aws s3 cp s3://nixnet-customer-zero-2026/proofs/telemetry.json /tmp/roundtrip.json
sha256sum telemetry.json /tmp/roundtrip.json
aws s3 rm s3://nixnet-customer-zero-2026/proofs/telemetry.json</code></pre>
</div>
""",
    },
    {
        "num": "07",
        "slug": "07-multitenant-security",
        "title": "Multi-Tenant Security & Regulated AI Patterns",
        "short": "Security & Governance",
        "desc": "Designing honest, CISO-ready multi-tenant AI architectures: Cilium network policy, LoRA isolation, local-first hybrid routing patterns for HIPAA / 42 CFR Part 2 / FSI, and blind-vault secret hygiene.",
        "tags": "security multi-tenant cilium hipaa 42 cfr part 2 baa dlp infisical vault compliance regulated ai",
        "read": "9 min read",
        "body": f"""
<p>In Healthcare, Behavioral Health, Financial Services, and Defense, the CISO and General Counsel can veto an AI project in 5 minutes. A credible Solutions Architect never overpromises compliance with hand-waving; instead, you separate <strong>architectural reference patterns</strong> from <strong>audited production controls</strong>.</p>

<div class="fg-callout amber">
  <div class="fg-callout-title">SA Credibility Rule: Never Confuse a Demo Pattern with an Audited Guarantee</div>
  <p style="margin:0;">A regex classifier in a PoC router is an <strong>illustrative local-first routing pattern</strong>, not an audited HIPAA or 42 CFR Part 2 compliance boundary. In production, regulated Customers pair that gateway pattern with enterprise DLP, signed BAAs/QSOAs, immutable audit logging, and formal security validation.</p>
</div>

<h2>1. Four Layers of Multi-Tenant Isolation on Nebius MK8s</h2>
<div class="fg-diagram">
  {SVG_SECURITY_LAYERS}
  <div class="fg-diagram-cap">Defense-in-depth multi-tenant isolation stack on Nebius MK8s for regulated Healthcare and FSI Customers.</div>
</div>
<ol>
  <li><strong>Network Isolation (Cilium eBPF):</strong> Default-deny <code>CiliumNetworkPolicy</code> per tenant namespace; allow egress only to approved inference endpoints and object storage buckets.</li>
  <li><strong>Compute Isolation (MIG / Dedicated Pools):</strong> Use NVIDIA MIG hardware partitions or dedicated node groups for strict tenants; use vLLM multi-LoRA adapters with stateless zero-retention serving for shared commercial tiers.</li>
  <li><strong>Hybrid Data Segmentation (Tier 0 Local -> Tier 2 Cloud):</strong> Route payloads flagged with sensitive identifiers (ePHI, MRNs, 42 CFR Part 2 substance-use records, FSI MNPI) to an on-prem local AI box, while sending de-identified or public workloads to Nebius H200s.</li>
  <li><strong>Secret &amp; Key Hygiene:</strong> Zero credentials in Git, <code>chmod 600</code> local key material, automated pre-commit/preflight secret scanners, and centralized secret vaults (e.g., Infisical or HashiCorp Vault) with short-lived IAM tokens.</li>
</ol>

<h2>2. Answering the CISO's Top 4 Questions Honestly</h2>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>CISO Question</th><th>Credible SA Answer</th></tr></thead>
  <tbody>
    <tr><td>"Do our prompts train Nebius models?"</td><td>No. On dedicated MK8s H200s, you control the container, weights, network policy, and zero-retention logging end-to-end.</td></tr>
    <tr><td>"How do we keep ePHI off cloud GPUs?"</td><td>Place an inline policy gateway in front of the OpenAI-compatible API; pair with audited DLP + BAA before production go-live.</td></tr>
    <tr><td>"How are tenant weights isolated?"</td><td>Separate encrypted S3 prefixes + IAM service accounts per tenant, mounted read-only into isolated namespaces.</td></tr>
    <tr><td>"What proves zero secrets leaked?"</td><td>Automated <code>make preflight</code> scans + Infisical blind-vault injection + RBAC-scoped service accounts.</td></tr>
  </tbody>
</table>
</div>
""",
    },
    {
        "num": "08",
        "slug": "08-finops-economics",
        "title": "FinOps, Preemptible Spot & TCO Economics",
        "short": "FinOps & TCO",
        "desc": "Unit economics ($/1M tokens vs $/GPU-hr), 19x batch concurrency leverage, PricingPolicy spot caps (Finding F2), 4-layer cost guards, and cloud-side GPU TTL (Finding F3).",
        "tags": "finops tco economics spot preemptible pricingpolicy cost guard ttl budget cap $100 $0.997",
        "read": "9 min read",
        "body": f"""
<p>CFOs do not buy GPUs; they buy <strong>unit economics per million output tokens</strong> and <strong>predictable downside protection</strong>. Treating a $100 prepaid PoC balance with the exact same guardrail discipline as a $100K enterprise GPU budget immediately sets a Nebius SA apart.</p>

<h2>1. The Core Unit Economics Formula</h2>
<div class="fg-diagram">
  {SVG_FINOPS_CURVE}
  <div class="fg-diagram-cap">Measured live on Nebius H200 SXM (us-central1): batching cuts GPU-only output token cost 19x on the same silicon.</div>
</div>
<div class="fg-code-wrap">
  <div class="fg-code-head"><span>math // GPU-Only Cost per 1M Output Tokens</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>Cost_per_1M_tokens = (Hourly_GPU_Rate / (Aggregate_Tokens_Per_Sec * 3600)) * 1,000,000

# Live H200 SXM Proof ($5.40/hr GPU-only):
# At c=1  (79.0 tok/s)    -> $18.99 / 1M output tokens
# At c=32 (1,505.2 tok/s) -> $0.997 / 1M output tokens  (19x cheaper on the exact same GPU!)</code></pre>
</div>

<h2>2. Preemptible Spot + Max-Price Caps (and Finding F2)</h2>
<ul>
  <li><strong>Spot Economics:</strong> Nebius Preemptible VMs with <code>nebius_billing_v1_pricing_policy</code> let Customers cap max GPU spend (e.g., <code>$2.50/GPU-hr</code>) for batch inference, eval sweeps, and fault-tolerant checkpointed training.</li>
  <li><strong>Finding F2 Gotcha:</strong> A <code>PricingPolicy</code> cannot be edited or deleted while active VMs reference it. Always create immutable versioned policy names in OpenTofu (<code>create_before_destroy = true</code>) so price-cap updates never deadlock a live cluster.</li>
</ul>

<h2>3. Four-Layer Pre-Apply Guardrails &amp; Finding F3</h2>
<ol>
  <li><strong>Mandatory <code>HOURS</code> + <code>BUDGET_USD</code> Preflight:</strong> Refuse <code>tofu apply</code> before touching the cloud if <code>hourly_rate * hours &gt; budget</code> (verified live: a $108 run against a $100 cap was refused cleanly).</li>
  <li><strong>Anti-Bypass Lock:</strong> Block raw <code>TF_VAR_gpu_*</code> and <code>-var</code> overrides that could sneak past the cost estimator.</li>
  <li><strong>Failure-Safe Auto-Destroy:</strong> Arm the teardown timer even if a partial apply fails halfway through with non-empty state.</li>
  <li><strong>Cloud-Side TTL (Finding F3):</strong> Local workstation timers vanish if the engineer's laptop reboots. Production deployments must enforce auto-shutdown from a cloud-hosted controller (or native <code>max_lifetime_hours</code> on node groups).</li>
</ol>
""",
    },
    {
        "num": "09",
        "slug": "09-observability-ops",
        "title": "Production AI Ops, Observability & Troubleshooting",
        "short": "AI Ops & Observability",
        "desc": "Why AI Ops is not Cloud Ops: scraping vLLM metrics, DCGM GPU telemetry, InfiniBand counters into Prometheus/Grafana, and diagnosing real latency and memory failures.",
        "tags": "observability ai ops grafana prometheus loki tempo dcgm vllm metrics troubleshooting nccl kv-cache",
        "read": "9 min read",
        "body": f"""
<p>Traditional Cloud Ops manages general-purpose CPU workloads and 200 OK uptime. <strong>AI Ops manages silicon physics, KV-cache state, and non-deterministic output quality.</strong> A vLLM pod can return HTTP 200 all day while TTFT degrades from ~195ms mean to 8 seconds because KV-cache hit 99% and started swapping requests.</p>

<h2>1. The Four Telemetry Streams Every Nebius Production Cluster Needs</h2>
<div class="fg-diagram">
  {SVG_OBSERVABILITY_FLOW}
  <div class="fg-diagram-cap">End-to-end AI Ops observability pipeline from vLLM, DCGM, and InfiniBand into Grafana Alloy and LGTM+P.</div>
</div>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Layer</th><th>Exporter / Endpoint</th><th>Must-Alert Golden Signals</th></tr></thead>
  <tbody>
    <tr><td><strong>Serving Engine</strong></td><td>vLLM / SGLang <code>/metrics</code></td><td><code>vllm:time_to_first_token_seconds</code>, <code>vllm:inter_token_latency_seconds</code>, <code>vllm:gpu_cache_usage_perc</code>, <code>vllm:num_requests_waiting</code></td></tr>
    <tr><td><strong>GPU Silicon</strong></td><td>NVIDIA DCGM Exporter</td><td>SM utilization, HBM3e memory used, power draw (W), temperature (C), XID hardware errors, PCIe/NVLink throughput.</td></tr>
    <tr><td><strong>Interconnect</strong></td><td>InfiniBand / Cilium Hubble</td><td>RDMA port transmit/receive wait counters, packet drops, symbol errors, DNS/eBPF policy drops.</td></tr>
    <tr><td><strong>Gateway &amp; Traces</strong></td><td>Grafana Alloy -> LGTM+P</td><td>Per-tier routing ratios (Tier 0 vs 1 vs 2), token burn per tenant, end-to-end trace spans (see <a href="https://graf.nixnet.dev/" target="_blank" rel="noopener">graf.nixnet.dev</a>).</td></tr>
  </tbody>
</table>
</div>

<h2>2. Rapid Troubleshooting Triage Table</h2>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Observed Symptom</th><th>Likely Root Cause</th><th>First Diagnostic Command</th></tr></thead>
  <tbody>
    <tr><td>TTFT spikes &gt; 2s under load</td><td>Long prompts blocking decode or queue buildup.</td><td>Check <code>vllm:num_requests_waiting</code> + enable <code>--enable-chunked-prefill</code>.</td></tr>
    <tr><td>Decode drops &lt; 30 tok/s</td><td>KV-cache preemption thrashing or CPU-bound tokenizer.</td><td>Check <code>vllm:num_preemptions_total</code> and <code>vllm:gpu_cache_usage_perc</code>.</td></tr>
    <tr><td>GPU Util flat at 0% on multi-node</td><td>NCCL hang or IB rail mismatch.</td><td>Run <code>NCCL_DEBUG=INFO</code> + <code>ibstat</code> / <code>nccl-tests all_reduce_perf</code>.</td></tr>
    <tr><td>Pods stuck Pending on 1-node PoC</td><td>GPU node taint blocking system/app pods (Finding F6).</td><td><code>kubectl describe pod</code> -> inspect <code>Tolerations</code> vs node taints.</td></tr>
  </tbody>
</table>
</div>
""",
    },
    {
        "num": "10",
        "slug": "10-product-feedback",
        "title": "Customer Zero -> Product Feedback Loop (F1-F8)",
        "short": "Product Feedback Loop",
        "desc": "How great Solutions Architects turn Day-1 onboarding friction into crisp, mergeable engineering PR specs and high-signal Product proposals, walked through live F1-F8 examples.",
        "tags": "product feedback loop customer zero f1 f2 f3 f4 f5 f6 f7 f8 opentofu engineering handoff",
        "read": "8 min read",
        "body": f"""
<p>In the Dec 10 SA video, the team emphasized how SAs sit cross-functionally between Customer accounts and internal Product/Engineering teams. The fastest way to earn respect from Nebius Product Managers and core engineers is to never file vague complaints like <em>"Terraform was confusing."</em> Instead, file <strong>Customer Zero Findings</strong>: exact reproduction steps, the verified workaround you shipped to unblock the Customer, and a concrete API/CLI/Docs diff ready to merge.</p>

<h2>1. Anatomy of a High-Signal SA Finding</h2>
<ul>
  <li><strong>Exact Repro:</strong> Provider version, region, resource HCL, and verbatim error string.</li>
  <li><strong>Customer Impact:</strong> How many minutes or dollars of friction this costs every new Customer.</li>
  <li><strong>Unblocking Workaround:</strong> The clean patch you used so the Customer never stalls.</li>
  <li><strong>Concrete Product Proposal:</strong> Specific schema field, CLI flag, or doc table change with acceptance criteria.</li>
</ul>

<h2>2. Live Customer Zero Findings Summary (F1-F8)</h2>
<div class="fg-diagram">
  {SVG_FINDINGS_QUADRANT}
  <div class="fg-diagram-cap">Customer Zero F1-F8 prioritization matrix: 5 fast Quick Wins ready this sprint + 3 strategic platform investments.</div>
</div>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>ID</th><th>Finding</th><th>Impact</th><th>Effort</th><th>Proposed Product Fix</th></tr></thead>
  <tbody>
    <tr><td><strong>F1</strong></td><td>OpenTofu Registry Resolution Gap</td><td>High</td><td>Low (Quick Win)</td><td>Mirror <code>nebius/nebius</code> to <code>registry.opentofu.org</code> + document explicit source pin.</td></tr>
    <tr><td><strong>F2</strong></td><td>Spot PricingPolicy Mutability Lock</td><td>High</td><td>Medium</td><td>Support atomic policy rotation or surface plan-time dependency warnings.</td></tr>
    <tr><td><strong>F3</strong></td><td>No Native Cloud-Side GPU Spend Cap / TTL</td><td>Critical</td><td>High</td><td>Add native <code>max_lifetime_hours</code> on MK8s node groups + prepaid hard-stop webhook.</td></tr>
    <tr><td><strong>F4</strong></td><td>Token Factory Separate Billing Flow</td><td>Medium</td><td>Medium</td><td>Unify prepaid credit pools across AI Cloud and Token Factory accounts.</td></tr>
    <tr><td><strong>F5</strong></td><td>MK8s Control Plane Endpoint Includes <code>https://</code></td><td>Medium</td><td>Low (Quick Win)</td><td>Document full HTTPS URL format in <code>mk8s_v1_cluster</code> schema so kubeconfig templates never double-prefix.</td></tr>
    <tr><td><strong>F6</strong></td><td>Single-Node GPU Taint Deadlock</td><td>High</td><td>Low (Quick Win)</td><td>Add a one-click 1-node PoC toleration template or warn when 0 CPU pools exist.</td></tr>
    <tr><td><strong>F7</strong></td><td>Unset <code>drivers_preset</code> DX Default Surprise</td><td>High</td><td>Low (Quick Win)</td><td>Emit a plan-time warning when unset on GPU node groups, or require explicit <code>drivers_preset = "none"</code> for custom GPU Operator installs.</td></tr>
    <tr><td><strong>F8</strong></td><td>Ubuntu OS to CUDA Coupling</td><td>High</td><td>Low (Quick Win)</td><td>Validate OS + CUDA compatibility at <code>tofu plan</code> time instead of failing mid-apply.</td></tr>
  </tbody>
</table>
</div>

<div class="fg-callout lime">
  <div class="fg-callout-title">Full Engineering Handoff Artifacts</div>
  <p style="margin:0;">Every finding above has a dedicated dark technical deep-dive slide in the <a href="https://docs.google.com/presentation/d/1daNcwxuPh1UmN8UwgKjiLuijY-aBkepfqLxaO39V-og/edit?usp=sharing" target="_blank" rel="noopener">Google Slides Deck (v2.2)</a> and full Go/Protobuf/HCL patch specs in the <a href="https://docs.google.com/spreadsheets/d/1eTj9jzIPm7sbjkqJwLuT9fexKyJF-WnCitjo4sHHZiU/edit?usp=sharing" target="_blank" rel="noopener">3-Tab Findings Google Sheet</a>.</p>
</div>
""",
    },
]
