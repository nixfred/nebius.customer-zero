"""
8 Practical Field Appendices for the Nebius Solutions Architect Field Guide (/fg/appendices/*).
Zero em-dashes or en-dashes. Customer / Customers capitalized.
"""

SVG_COMPETITIVE_WEDGE = """<svg viewBox="0 0 820 170" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="154" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10.5" fill="#e2e8f0">
    <rect x="24" y="34" width="290" height="102" rx="10" fill="#0f1b33" stroke="#38bdf8" stroke-width="1.4"/>
    <text x="169" y="58" text-anchor="middle" fill="#38bdf8" font-weight="700">EXISTING HYPERSCALER</text>
    <text x="169" y="80" text-anchor="middle" font-size="9.5">AWS / Azure / GCP Core Apps</text>
    <text x="169" y="98" text-anchor="middle" font-size="9.5">Identity, ERP, Data Warehouse</text>
    <text x="169" y="118" text-anchor="middle" fill="#94a3b8" font-size="9.5">Keep what already works</text>

    <path d="M318 85 L432 85" stroke="#a3e635" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="375" y="75" text-anchor="middle" fill="#a3e635" font-size="9">OpenAI API / S3</text>
    <text x="375" y="102" text-anchor="middle" fill="#5ef2c0" font-size="9">Lower GPU TCO + IB</text>

    <rect x="436" y="28" width="360" height="114" rx="10" fill="#0e2214" stroke="#a3e635" stroke-width="1.6"/>
    <text x="616" y="52" text-anchor="middle" fill="#a3e635" font-weight="700">NEBIUS AI GPU LANDING ZONE</text>
    <text x="616" y="74" text-anchor="middle" font-size="9.5">H200/B200 + 400G Quantum-2 IB + MK8s</text>
    <text x="616" y="94" text-anchor="middle" font-size="9.5">Soperator (Slurm) + Token Factory ($0 idle)</text>
    <text x="616" y="114" text-anchor="middle" fill="#a3e635" font-size="9.5">+ Hands-On SA 2x Workload Optimization</text>
  </g>
</svg>"""

SVG_PERSONA_MAP = """<svg viewBox="0 0 820 175" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="159" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10" fill="#e2e8f0">
    <rect x="20" y="30" width="148" height="114" rx="9" fill="#0f1b33" stroke="#38bdf8"/>
    <text x="94" y="54" text-anchor="middle" fill="#38bdf8" font-weight="700">ML LEAD</text>
    <text x="94" y="78" text-anchor="middle" font-size="9">TTFT / TPOT</text>
    <text x="94" y="96" text-anchor="middle" font-size="9">Slurm / Soperator</text>
    <text x="94" y="122" text-anchor="middle" fill="#a3e635" font-size="9">2x Tuning Lab</text>

    <rect x="178" y="30" width="148" height="114" rx="9" fill="#0e2214" stroke="#a3e635"/>
    <text x="252" y="54" text-anchor="middle" fill="#a3e635" font-weight="700">PLATFORM</text>
    <text x="252" y="78" text-anchor="middle" font-size="9">OpenTofu IaC</text>
    <text x="252" y="96" text-anchor="middle" font-size="9">MK8s + MIG/DRA</text>
    <text x="252" y="122" text-anchor="middle" fill="#a3e635" font-size="9">1m54s Boot Proof</text>

    <rect x="336" y="30" width="148" height="114" rx="9" fill="#1e1509" stroke="#ffb347"/>
    <text x="410" y="54" text-anchor="middle" fill="#ffb347" font-weight="700">CISO / LEGAL</text>
    <text x="410" y="78" text-anchor="middle" font-size="9">ePHI / Part 2</text>
    <text x="410" y="96" text-anchor="middle" font-size="9">Cilium + DLP/BAA</text>
    <text x="410" y="122" text-anchor="middle" fill="#ffb347" font-size="9">3-Tier Hybrid</text>

    <rect x="494" y="30" width="148" height="114" rx="9" fill="#170f28" stroke="#c084fc"/>
    <text x="568" y="54" text-anchor="middle" fill="#c084fc" font-weight="700">CFO / FINOPS</text>
    <text x="568" y="78" text-anchor="middle" font-size="9">$/1M Tokens</text>
    <text x="568" y="96" text-anchor="middle" font-size="9">Spot + Cloud TTL</text>
    <text x="568" y="122" text-anchor="middle" fill="#c084fc" font-size="9">$100 Guardrail</text>

    <rect x="652" y="30" width="148" height="114" rx="9" fill="#0c2524" stroke="#5ef2c0"/>
    <text x="726" y="54" text-anchor="middle" fill="#5ef2c0" font-weight="700">CTO / CEO</text>
    <text x="726" y="78" text-anchor="middle" font-size="9">Fine-Tune Moat</text>
    <text x="726" y="96" text-anchor="middle" font-size="9">Multi-Tenant IaaS</text>
    <text x="726" y="122" text-anchor="middle" fill="#5ef2c0" font-size="9">Gross Margin</text>
  </g>
</svg>"""

SVG_OBJECTION_TREE = """<svg viewBox="0 0 820 185" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="169" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10" fill="#e2e8f0">
    <rect x="24" y="24" width="280" height="30" rx="6" fill="#2d1010" stroke="#f87171"/><text x="36" y="43" fill="#fecaca">"Legal blocks cloud GPUs"</text>
    <path d="M308 39 L378 39" stroke="#a3e635" stroke-width="1.6"/>
    <rect x="382" y="24" width="414" height="30" rx="6" fill="#0e2214" stroke="#a3e635"/><text x="394" y="43" fill="#a3e635">3-Tier Hybrid: Tier 0 local + de-identified H200 + prod DLP/BAA</text>

    <rect x="24" y="62" width="280" height="30" rx="6" fill="#2d1010" stroke="#f87171"/><text x="36" y="81" fill="#fecaca">"Our team refuses K8s (Slurm)"</text>
    <path d="M308 77 L378 77" stroke="#38bdf8" stroke-width="1.6"/>
    <rect x="382" y="62" width="414" height="30" rx="6" fill="#0f1b33" stroke="#38bdf8"/><text x="394" y="81" fill="#38bdf8">Nebius Soperator: real sbatch/srun UX on self-healing MK8s</text>

    <rect x="24" y="100" width="280" height="30" rx="6" fill="#2d1010" stroke="#f87171"/><text x="36" y="119" fill="#fecaca">"Traffic is spiky / idle burn"</text>
    <path d="M308 115 L378 115" stroke="#c084fc" stroke-width="1.6"/>
    <rect x="382" y="100" width="414" height="30" rx="6" fill="#170f28" stroke="#c084fc"/><text x="394" y="119" fill="#c084fc">Token Factory ($0 idle burst) + Dedicated H200 steady baseline</text>

    <rect x="24" y="138" width="280" height="30" rx="6" fill="#2d1010" stroke="#f87171"/><text x="36" y="157" fill="#fecaca">"Forgotten weekend GPUs"</text>
    <path d="M308 153 L378 153" stroke="#ffb347" stroke-width="1.6"/>
    <rect x="382" y="138" width="414" height="30" rx="6" fill="#1e1509" stroke="#ffb347"/><text x="394" y="157" fill="#ffb347">4-Layer Budget Guard ($108 vs $100 refused) + Cloud TTL</text>
  </g>
</svg>"""

SVG_VRAM_BUDGET = """<svg viewBox="0 0 820 190" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="174" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10" fill="#e2e8f0">
    <text x="24" y="30" fill="#38bdf8" font-weight="700">1x NVIDIA H200 SXM MEMORY MAP (141 GB HBM3e | 92% USABLE = 129.7 GB)</text>

    <text x="24" y="54" fill="#a3e635">Qwen2.5-32B AWQ (1,505 tok/s proven)</text>
    <rect x="24" y="60" width="112" height="24" rx="4" fill="#1e3a5f" stroke="#38bdf8"/><text x="80" y="76" text-anchor="middle" font-size="9">Weights 18 GB</text>
    <rect x="140" y="60" width="584" height="24" rx="4" fill="#172c0c" stroke="#a3e635"/><text x="432" y="76" text-anchor="middle" fill="#a3e635" font-weight="700">Free KV-Cache Pool: ~109 GB (Massive c=32+ Concurrency)</text>
    <rect x="728" y="60" width="64" height="24" rx="4" fill="#1e293b" stroke="#64748b"/><text x="760" y="76" text-anchor="middle" font-size="8.5">8% Safe</text>

    <text x="24" y="106" fill="#38bdf8">Qwen2.5-32B FP8 (Native H200)</text>
    <rect x="24" y="112" width="194" height="24" rx="4" fill="#1e3a5f" stroke="#38bdf8"/><text x="121" y="128" text-anchor="middle" font-size="9">Weights 36 GB</text>
    <rect x="222" y="112" width="502" height="24" rx="4" fill="#0e2a1e" stroke="#5ef2c0"/><text x="473" y="128" text-anchor="middle" fill="#5ef2c0">Free KV-Cache Pool: ~94 GB</text>
    <rect x="728" y="112" width="64" height="24" rx="4" fill="#1e293b" stroke="#64748b"/><text x="760" y="128" text-anchor="middle" font-size="8.5">8% Safe</text>

    <text x="24" y="156" fill="#ffb347">Llama-3.3-70B FP8 (Fits 1x H200!)</text>
    <rect x="24" y="162" width="420" height="14" rx="3" fill="#3b260b" stroke="#ffb347"/>
    <rect x="448" y="162" width="276" height="14" rx="3" fill="#172c0c" stroke="#a3e635"/>
    <rect x="728" y="162" width="64" height="14" rx="3" fill="#1e293b" stroke="#64748b"/>
    <text x="456" y="156" fill="#a3e635" font-size="9.5">Weights 78 GB | Free KV ~52 GB</text>
  </g>
</svg>"""

SVG_TOFU_LIFECYCLE = """<svg viewBox="0 0 820 140" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="124" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10" fill="#e2e8f0">
    <rect x="22" y="34" width="138" height="72" rx="8" fill="#0f1b33" stroke="#38bdf8"/><text x="91" y="64" text-anchor="middle" fill="#38bdf8" font-weight="700">1. PREFLIGHT</text><text x="91" y="84" text-anchor="middle" font-size="9">Secret + Cost</text>
    <path d="M164 70 L182 70" stroke="#a3e635" stroke-width="1.8"/>
    <rect x="186" y="34" width="138" height="72" rx="8" fill="#1e1509" stroke="#ffb347"/><text x="255" y="64" text-anchor="middle" fill="#ffb347" font-weight="700">2. GUARD</text><text x="255" y="84" text-anchor="middle" font-size="9">HOURS x CAP</text>
    <path d="M328 70 L346 70" stroke="#a3e635" stroke-width="1.8"/>
    <rect x="350" y="34" width="138" height="72" rx="8" fill="#0e2214" stroke="#a3e635"/><text x="419" y="64" text-anchor="middle" fill="#a3e635" font-weight="700">3. APPLY</text><text x="419" y="84" text-anchor="middle" font-size="9">1m54s H200</text>
    <path d="M492 70 L510 70" stroke="#a3e635" stroke-width="1.8"/>
    <rect x="514" y="34" width="138" height="72" rx="8" fill="#170f28" stroke="#c084fc"/><text x="583" y="64" text-anchor="middle" fill="#c084fc" font-weight="700">4. VERIFY</text><text x="583" y="84" text-anchor="middle" font-size="9">vLLM + S3</text>
    <path d="M656 70 L674 70" stroke="#5ef2c0" stroke-width="1.8"/>
    <rect x="678" y="34" width="120" height="72" rx="8" fill="#0c2524" stroke="#5ef2c0"/><text x="738" y="64" text-anchor="middle" fill="#5ef2c0" font-weight="700">5. DESTROY</text><text x="738" y="84" text-anchor="middle" font-size="9">$0 Audit</text>
  </g>
</svg>"""

SVG_POC_TIMELINE = """<svg viewBox="0 0 820 175" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="8" width="808" height="159" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="10" fill="#e2e8f0">
    <text x="24" y="30" fill="#a3e635" font-weight="700">48-HOUR CUSTOMER ZERO PoC EXECUTION TIMELINE</text>
    <rect x="24" y="44" width="140" height="24" rx="5" fill="#0f1b33" stroke="#38bdf8"/><text x="94" y="60" text-anchor="middle" fill="#38bdf8" font-size="9">Hr 0-4: Scope + Guard</text>
    <rect x="168" y="74" width="190" height="24" rx="5" fill="#1e1509" stroke="#ffb347"/><text x="263" y="90" text-anchor="middle" fill="#ffb347" font-size="9">Hr 4-16: Tofu + H200 Baseline</text>
    <rect x="362" y="104" width="250" height="24" rx="5" fill="#0e2214" stroke="#a3e635"/><text x="487" y="120" text-anchor="middle" fill="#a3e635" font-weight="700" font-size="9">Hr 16-36: Proactive 2x Tuning + Findings</text>
    <rect x="616" y="134" width="178" height="24" rx="5" fill="#170f28" stroke="#c084fc"/><text x="705" y="150" text-anchor="middle" fill="#c084fc" font-size="9">Hr 36-48: $0 Destroy + Readout</text>
  </g>
</svg>"""

SVG_REF_QUANTUM = """<svg viewBox="0 0 820 170" xmlns="http://www.w3.org/2000/svg">
  <rect x="6" y="10" width="808" height="150" rx="12" fill="#070c18" stroke="rgba(148,163,184,0.22)"/>
  <g font-family="JetBrains Mono, monospace" font-size="11" fill="#e2e8f0">
    <rect x="24" y="42" width="210" height="86" rx="10" fill="#0f1b33" stroke="#38bdf8" stroke-width="1.5"/>
    <text x="129" y="72" text-anchor="middle" fill="#38bdf8" font-weight="700">CUDA-Q / cuQuantum</text>
    <text x="129" y="94" text-anchor="middle" font-size="10">Standard K8s Containers</text>
    <text x="129" y="112" text-anchor="middle" font-size="10">30 to 40+ Qubit Circuits</text>

    <path d="M238 85 L286 85" stroke="#a3e635" stroke-width="2"/>

    <rect x="290" y="34" width="240" height="102" rx="10" fill="#0e2214" stroke="#a3e635" stroke-width="1.6"/>
    <text x="410" y="62" text-anchor="middle" fill="#a3e635" font-weight="700">NEBIUS MK8s 8x H200 HGX</text>
    <text x="410" y="84" text-anchor="middle" font-size="10">1.1 TB HBM3e Coherent Pool</text>
    <text x="410" y="102" text-anchor="middle" font-size="10">400G Quantum-2 IB Multi-Node</text>
    <text x="410" y="122" text-anchor="middle" fill="#5ef2c0" font-size="10">Noise-Free State-Vector Sim</text>

    <path d="M534 85 L580 85" stroke="#c084fc" stroke-width="2"/>

    <rect x="584" y="42" width="212" height="86" rx="10" fill="#181028" stroke="#c084fc" stroke-width="1.5"/>
    <text x="690" y="68" text-anchor="middle" fill="#c084fc" font-weight="700">VERTICAL USE CASES</text>
    <text x="690" y="88" text-anchor="middle" font-size="10">FSI Monte Carlo Pricing</text>
    <text x="690" y="104" text-anchor="middle" font-size="10">Pharma Molecular Docking</text>
    <text x="690" y="120" text-anchor="middle" font-size="10">Logistics Route Optimization</text>
  </g>
</svg>"""

APPENDICES = [
    {
        "code": "A",
        "slug": "a-glossary",
        "title": "Appendix A: Plain-English + Deep-Tech Nebius Glossary",
        "short": "A. Glossary",
        "desc": "Filterable reference translating every GPU, networking, inference, Kubernetes, and compliance acronym for both engineers and executive stakeholders.",
        "tags": "glossary sxm hbm3e ttft tpot kv-cache pagedattention mig dra soperator token factory infiniband cuquantum cuda-q awq fp8 hipaa 42 cfr part 2 baa",
        "body": """
<p>Type any acronym or concept below to filter instantaneously. Every entry gives both the <strong>plain-English executive translation</strong> and the <strong>engineering detail</strong>.</p>
<div class="lab-field" style="max-width:440px;">
  <label for="fg-filter-input"><span>FILTER GLOSSARY</span><span>LIVE SEARCH</span></label>
  <input id="fg-filter-input" type="text" placeholder="Type SXM, TTFT, Soperator, KV-Cache, Part 2...">
</div>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Term</th><th>Plain-English Translation</th><th>Engineering Detail</th></tr></thead>
  <tbody>
    <tr data-filter-item><td><strong>H200 SXM</strong></td><td>NVIDIA flagship datacenter AI GPU in a high-speed server module.</td><td>141 GB HBM3e @ 4.8 TB/s, 700W TDP, NVLink/NVSwitch capable (faster than PCIe cards).</td></tr>
    <tr data-filter-item><td><strong>HBM3e</strong></td><td>Ultra-fast on-chip GPU memory.</td><td>High-Bandwidth Memory gen 3e; primary bottleneck for LLM token decode speed (4.8 TB/s on H200).</td></tr>
    <tr data-filter-item><td><strong>TTFT</strong></td><td>Time to First Token: how fast AI starts replying.</td><td>Governed by prefill compute FLOPS and prompt length; proven 195.2 ms mean in our live H200 run.</td></tr>
    <tr data-filter-item><td><strong>TPOT</strong></td><td>Time Per Output Token: how fast words stream out.</td><td>Governed by HBM bandwidth and batch size; proven 14.71 ms/tok in our live H200 run.</td></tr>
    <tr data-filter-item><td><strong>MK8s</strong></td><td>Nebius Managed Service for Kubernetes.</td><td>Managed control plane (v1.36+) with Cilium eBPF CNI and GPU node groups.</td></tr>
    <tr data-filter-item><td><strong>Soperator</strong></td><td>Nebius's open-source Slurm-on-Kubernetes operator.</td><td>Gives HPC/research teams native <code>sbatch</code>/<code>srun</code> UX backed by K8s self-healing and observability.</td></tr>
    <tr data-filter-item><td><strong>Token Factory</strong></td><td>Nebius's serverless open-source model inference platform.</td><td>Pay-per-token ($0 idle) API for bursty workloads and hosted open-weight models.</td></tr>
    <tr data-filter-item><td><strong>vLLM / SGLang</strong></td><td>High-speed open-source LLM serving engines.</td><td>Use PagedAttention / RadixAttention, continuous batching, and FP8/AWQ kernels to maximize tok/s.</td></tr>
    <tr data-filter-item><td><strong>KV-Cache</strong></td><td>Short-term working memory for active user conversations.</td><td>Stores attention keys/values per token; scales linearly with context length and concurrency.</td></tr>
    <tr data-filter-item><td><strong>MIG / DRA</strong></td><td>Hardware GPU slicing and Kubernetes dynamic allocation.</td><td>Multi-Instance GPU partitions one H200 into isolated hardware slices; DRA schedules them cleanly.</td></tr>
    <tr data-filter-item><td><strong>Quantum-2 IB</strong></td><td>400 Gb/s ultra-low-latency InfiniBand fabric.</td><td>8x 400 Gb/s per HGX node (3.2 Tb/s RDMA) for non-blocking multi-node training and disaggregated inference.</td></tr>
    <tr data-filter-item><td><strong>FP8 / AWQ</strong></td><td>Smart weight compression that speeds up AI 2x-4x.</td><td>8-bit float (native on H200) or 4-bit Activation-Aware Weight Quantization with minimal quality drop.</td></tr>
    <tr data-filter-item><td><strong>Speculative Decoding</strong></td><td>Draft-and-verify trick to double single-stream decode speed.</td><td>Small draft head guesses 3-5 tokens; main model verifies all in one parallel H200 pass.</td></tr>
    <tr data-filter-item><td><strong>LoRA Adapter</strong></td><td>Tiny domain-specific weight patch on top of a base model.</td><td>Lets one shared H200 GPU fleet serve dozens of isolated Customer fine-tunes concurrently.</td></tr>
    <tr data-filter-item><td><strong>cuQuantum / CUDA-Q</strong></td><td>NVIDIA GPU containers for simulating quantum circuits.</td><td>Simulates 33 to 36 qubit full state-vector (1x to 8x H200) and 40+ qubit tensor-network workloads on standard H200 clusters today.</td></tr>
    <tr data-filter-item><td><strong>HIPAA / 42 CFR Part 2</strong></td><td>US federal healthcare and substance-use privacy regulations.</td><td>Regulated AI workloads require formal DLP, signed BAAs/QSOAs, and strict data segmentation.</td></tr>
    <tr data-filter-item><td><strong>PricingPolicy</strong></td><td>Nebius billing resource capping preemptible spot GPU rates.</td><td>Immutable while attached to running VMs (Finding F2); version with <code>create_before_destroy</code>.</td></tr>
  </tbody>
</table>
</div>
""",
    },
    {
        "code": "B",
        "slug": "b-competitive-matrix",
        "title": "Appendix B: Honest Competitive Matrix",
        "short": "B. Competitive Matrix",
        "desc": "Credible, non-bashing SA positioning comparing Nebius against AWS, GCP, Azure, CoreWeave, and Lambda across silicon, networking, software, and SA engagement.",
        "tags": "competitive matrix aws gcp azure coreweave lambda nebius positioning differentiation",
        "body": f"""
<p>Experienced enterprise buyers immediately tune out vendor bashing. The highest-trust SA approach is acknowledging where hyperscalers and peer GPU clouds are strong, then sharpening the exact architectural wedge where <strong>Nebius wins decisively</strong>.</p>

<div class="fg-diagram">
  {SVG_COMPETITIVE_WEDGE}
  <div class="fg-diagram-cap">Co-existence architecture: keep core enterprise apps on hyperscalers while routing AI GPU workloads to Nebius.</div>
</div>

<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Dimension</th><th>Nebius AI Cloud</th><th>Hyperscalers (AWS / GCP / Azure)</th><th>Peer Neoclouds (CoreWeave / Lambda)</th></tr></thead>
  <tbody>
    <tr><td><strong>GPU Availability &amp; Cost</strong></td><td>AI-native H200/B200 capacity, transparent hourly pricing, fast 1m54s MK8s GPU boot.</td><td>Broad global regions, but H200/B200 often capacity-gated behind 1-3 year commitments at higher list rates.</td><td>Strong GPU supply, varying levels of self-serve vs reserved contract friction.</td></tr>
    <tr><td><strong>Networking Fabric</strong></td><td>Non-blocking 8x 400 Gb/s Quantum-2 InfiniBand (3.2 Tb/s RDMA/node).</td><td>EFA (AWS) or proprietary Ethernet/IB depending on instance family; cross-AZ egress fees add up.</td><td>InfiniBand available on flagship clusters; tooling consistency varies.</td></tr>
    <tr><td><strong>Software Stack</strong></td><td>Clean MK8s + open-source Soperator (Slurm-on-K8s) + Token Factory serverless burst.</td><td>Massive general-purpose service catalog (RDS, IAM, SaaS integrations) that incumbents already run.</td><td>Strong bare-metal/K8s primitives; fewer integrated serverless inference tiers.</td></tr>
    <tr><td><strong>SA Engagement Model</strong></td><td><strong>Deeply hands-on inside Customer workloads</strong> (proactive 2x inference optimization, direct Product loop).</td><td>Account teams split across dozens of general services; workload-level vLLM tuning rarely included.</td><td>Strong infra support; variable hands-on ML serving depth per account.</td></tr>
  </tbody>
</table>
</div>

<div class="fg-callout lime">
  <div class="fg-callout-title">Winning Co-Existence Framing</div>
  <p style="margin:0;">Never ask an enterprise Customer to rip out AWS or Azure. Position Nebius as their <strong>dedicated AI GPU &amp; inference landing zone</strong> connected cleanly to their existing enterprise data plane, delivering competitive GPU unit economics while giving them hands-on AI Solutions Architects.</p>
</div>
""",
    },
    {
        "code": "C",
        "slug": "c-discovery-questions",
        "title": "Appendix C: Enterprise SA Discovery Question Bank",
        "short": "C. Discovery Questions",
        "desc": "Persona-mapped discovery questions for CTOs, ML Leads, Platform Engineers, CISOs, and CFOs with 'Listen For' signals and recommended Nebius architectures.",
        "tags": "discovery questions cto ml platform ciso cfo persona qualification",
        "body": f"""
<p>Great discovery turns a vague "we want GPUs" call into a scoped 48-hour Customer Zero proof with clear success criteria. Use the filter box to jump straight to the persona on your call.</p>
<div class="fg-diagram">
  {SVG_PERSONA_MAP}
  <div class="fg-diagram-cap">Mapping every enterprise stakeholder persona to their highest-signal Nebius technical proof.</div>
</div>
<div class="lab-field" style="max-width:440px;">
  <label for="fg-filter-input"><span>FILTER BY PERSONA OR TOPIC</span><span>LIVE SEARCH</span></label>
  <input id="fg-filter-input" type="text" placeholder="Type CFO, CISO, ML, Slurm, latency, budget...">
</div>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Persona</th><th>High-Signal Discovery Question</th><th>Listen For</th><th>Nebius Play</th></tr></thead>
  <tbody>
    <tr data-filter-item><td><strong>ML / Inference Lead</strong></td><td>"What are your current P95 TTFT, decode tok/s, and average prompt/output lengths at peak concurrency?"</td><td>Low GPU util, high TTFT spikes, FP16 defaults, no prefix caching.</td><td>Proactive vLLM/SGLang 2x tuning workshop on 1x or 8x H200 SXM.</td></tr>
    <tr data-filter-item><td><strong>ML / Training Lead</strong></td><td>"Does your team submit jobs via Slurm or Kubernetes, and how much time is lost to node failures or checkpoint stalls?"</td><td>Manual Slurm babysitting, NCCL hangs, slow POSIX checkpoints.</td><td>Nebius Soperator (Slurm-on-MK8s) + 400G Quantum-2 IB + Shared Filesystem.</td></tr>
    <tr data-filter-item><td><strong>Platform / Infra Lead</strong></td><td>"How do you provision GPU clusters today, and how do you isolate multiple internal teams or Customers?"</td><td>ClickOps drift, single-tenant cluster sprawl, no MIG/DRA.</td><td>Modular OpenTofu + MK8s + Cilium NetworkPolicy + MIG/DRA multi-tenancy.</td></tr>
    <tr data-filter-item><td><strong>CISO / Legal</strong></td><td>"Which exact data classes (ePHI, Part 2, MNPI, PII) cannot leave your controlled boundary?"</td><td>All-or-nothing cloud block because nobody segmented sensitive prompts.</td><td>3-Tier Hybrid AI pattern (Tier 0 local for sensitive + Tier 2 Nebius for de-identified; prod DLP + BAA).</td></tr>
    <tr data-filter-item><td><strong>CFO / FinOps</strong></td><td>"What is your current monthly spend on frontier APIs vs idle reserved GPUs, and how do you prevent forgotten GPU burn?"</td><td>$15+/1M API bills or $50K surprise GPU invoices from weekend runs.</td><td>Token Factory ($0 idle burst) + H200 ($0.997/1M) + 4-layer budget guard &amp; TTL.</td></tr>
    <tr data-filter-item><td><strong>CTO / CEO</strong></td><td>"Are you building a proprietary fine-tuned moat you can serve to many Customers, or renting generic chat APIs?"</td><td>Margin compression on frontier APIs or fear of single-tenant CapEx trap.</td><td>Fine-Tune Once -> Serve Many Securely (multi-tenant LoRA Inference-as-a-Service).</td></tr>
  </tbody>
</table>
</div>
""",
    },
    {
        "code": "D",
        "slug": "d-objections",
        "title": "Appendix D: Field Objection Handling Playbook",
        "short": "D. Objection Handling",
        "desc": "Credible, evidence-backed SA responses to the 6 toughest Customer objections without hype or hand-waving.",
        "tags": "objection handling aws lock-in compliance slurm open source budget idle gpu",
        "body": f"""
<p>Every objection below is real and comes up in enterprise AI evaluations. Answer with architecture and verifiable numbers, never sales fluff.</p>

<div class="fg-diagram">
  {SVG_OBJECTION_TREE}
  <div class="fg-diagram-cap">Field objection resolution map: pairing the top 4 enterprise blockers with verifiable Nebius architectural answers.</div>
</div>

<h2>1. "We already have an enterprise commit with AWS / Azure / GCP."</h2>
<p><strong>Response:</strong> Keep your core apps and data warehouse right where they are. Most Customers use Nebius specifically as their <strong>dedicated AI GPU and inference engine</strong> because on-demand H200/B200 availability, non-blocking 400G Quantum-2 IB, and $0.997/1M burst unit economics deliver compelling AI compute TCO vs. general-purpose hyperscaler GPU instances, while our SAs actively tune your workloads.</p>

<h2>2. "Our Legal and CISO teams won't let patient or financial data hit a new cloud."</h2>
<p><strong>Response:</strong> Do not start with regulated raw data on Day 1. Use a <strong>3-Tier Hybrid architecture</strong>: keep sensitive prompts routed locally on Tier 0 while moving de-identified, synthetic, or public workloads to Nebius H200s immediately. In parallel, pair the gateway pattern with your audited DLP and formal BAA/security review before expanding scope.</p>

<h2>3. "We use Slurm everywhere. Our researchers refuse to learn Kubernetes."</h2>
<p><strong>Response:</strong> They do not have to. Nebius <strong>Soperator</strong> runs genuine Slurm on top of Managed Kubernetes. Researchers keep their exact <code>sbatch</code> and <code>srun</code> scripts while Platform gets automated GPU health checks, self-healing node replacement, and unified Grafana observability.</p>

<h2>4. "What stops an engineer from leaving an 8x H200 cluster running all weekend?"</h2>
<p><strong>Response:</strong> Four-layer FinOps guardrails from Day 1: mandatory runtime windows and budget caps enforced before OpenTofu ever applies, anti-bypass variable locks, failure-safe teardown timers, and cloud-hosted TTL controllers in production so even a laptop reboot cannot leave a GPU stranded.</p>

<h2>5. "Open-source models aren't as smart as frontier closed APIs."</h2>
<p><strong>Response:</strong> For broad general chat, keep a frontier API in your router. For narrow, high-volume enterprise workflows (coding, triage, classification, extraction, RAG synthesis), a domain fine-tuned 14B-70B open-weight model (Qwen, Llama, Nemotron) matches or beats frontier quality at <strong>1/10th to 1/15th the unit cost</strong> with full IP ownership.</p>

<h2>6. "Our traffic is super spiky; dedicated GPUs will sit idle 18 hours a day."</h2>
<p><strong>Response:</strong> That is literally why <strong>Nebius Token Factory</strong> exists. Run spiky, low-duty-cycle, and off-hours workloads on Token Factory at <strong>$0 idle</strong>, and graduate only your steady baseline traffic onto dedicated MK8s H200s once concurrency crosses the breakeven point (model it live in <a href="/fg/labs/#lab-crossover">Lab 3</a>).</p>
""",
    },
    {
        "code": "E",
        "slug": "e-sizing-rules",
        "title": "Appendix E: GPU, VRAM & KV-Cache Sizing Rules",
        "short": "E. Sizing Rules",
        "desc": "Back-of-the-envelope formulas every Nebius SA uses on a whiteboard to size model weights, KV-cache memory, H200 node counts, and InfiniBand requirements.",
        "tags": "sizing rules vram kv-cache hbm3e formula concurrency h200 141gb b200 whiteboard",
        "body": f"""
<p>When a Customer asks on a live call <em>"How many H200s do we need for 200 concurrent users on a 70B model?"</em>, you should be able to do the math cleanly on the spot (and verify it in <a href="/fg/labs/#lab-sizer">Lab 1</a>).</p>

<div class="fg-diagram">
  {SVG_VRAM_BUDGET}
  <div class="fg-diagram-cap">141 GB HBM3e memory breakdown inside a single Nebius H200 SXM across 32B AWQ, 32B FP8, and 70B FP8.</div>
</div>

<h2>1. Model Weight Memory Formula</h2>
<div class="fg-code-wrap">
  <div class="fg-code-head"><span>math // Model Weights Footprint (GB)</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>Weights_GB = Params_Billions * Bytes_Per_Param * 1.12   # +12% activation &amp; CUDA graph overhead

# Bytes_Per_Param:
#   BF16 / FP16 = 2.0 bytes  -> 32B ~ 71.7 GB | 70B ~ 156.8 GB (needs 2x H200)
#   FP8         = 1.0 byte   -> 32B ~ 35.8 GB | 70B ~ 78.4 GB  (fits 1x H200!)
#   AWQ / INT4  = 0.5 bytes  -> 32B ~ 17.9 GB | 70B ~ 39.2 GB  (huge KV headroom on 1x H200!)</code></pre>
</div>

<h2>2. KV-Cache Memory Rule of Thumb (GQA Models)</h2>
<p>For modern Grouped-Query Attention (GQA) models like Qwen2.5-32B or Llama-3.3-70B:</p>
<ul>
  <li><strong>BF16 KV-Cache:</strong> roughly <code>0.25 MB to 0.35 MB</code> per token for 32B-70B GQA models. At 8,192 context tokens, 1 active sequence uses ~<code>2.0 to 2.8 GB</code> of KV-cache.</li>
  <li><strong>FP8 KV-Cache (<code>--kv-cache-dtype fp8</code>):</strong> cuts that in half (~<code>1.0 to 1.4 GB</code> per 8k-token sequence), effectively <strong>doubling max safe concurrency</strong> before preemption.</li>
</ul>

<h2>3. Quick Whiteboard Reference for 1x H200 SXM (141 GB HBM3e)</h2>
<div class="fg-table-wrap">
<table class="fg-table">
  <thead><tr><th>Model &amp; Precision</th><th>Weights + Overhead</th><th>Free KV Pool (at 0.92 util)</th><th>Target Node Tier</th></tr></thead>
  <tbody>
    <tr><td><strong>Qwen2.5-32B AWQ</strong></td><td>~18 GB</td><td>~109 GB</td><td>1x H200 SXM (proven 1,505 tok/s @ c=32)</td></tr>
    <tr><td><strong>Qwen2.5-32B FP8</strong></td><td>~36 GB</td><td>~94 GB</td><td>1x H200 SXM (high quality + high batch)</td></tr>
    <tr><td><strong>Llama-3.3-70B FP8</strong></td><td>~78 GB</td><td>~52 GB</td><td>1x H200 SXM (moderate batch) or 2x-4x TP for low latency</td></tr>
    <tr><td><strong>Llama-3.1-405B FP8</strong></td><td>~454 GB</td><td>~580 GB (on 8x)</td><td>8x H200 HGX (1,128 GB pool, 900 GB/s NVSwitch)</td></tr>
    <tr><td><strong>DeepSeek-V3/R1 671B FP8</strong></td><td>~750 GB</td><td>~288 GB (on 8x)</td><td>8x H200 HGX (or 8x B200 HGX for higher batch headroom)</td></tr>
  </tbody>
</table>
</div>
""",
    },
    {
        "code": "F",
        "slug": "f-cli-opentofu",
        "title": "Appendix F: Nebius CLI, OpenTofu & vLLM Cookbook",
        "short": "F. CLI & OpenTofu",
        "desc": "Copy-pasteable, field-verified commands for Nebius CLI, OpenTofu provider pinning, MK8s kubeconfig, vLLM benchmarking, DCGM/nvidia-smi, and S3 SigV4 checks.",
        "tags": "cli opentofu cookbook commands nebius kubectl vllm nvidia-smi s3 sigv4 dcgm",
        "body": """
<p>Every snippet below was field-tested during our live Nebius Customer Zero build in <code>us-central1</code>.</p>

<div class="fg-diagram">
""" + SVG_TOFU_LIFECYCLE + """
  <div class="fg-diagram-cap">Budget-guarded OpenTofu execution lifecycle: preflight secret/cost check through clean $0 teardown audit.</div>
</div>

<h2>1. Pin the Nebius Provider Explicitly in OpenTofu (Finding F1)</h2>
<div class="fg-code-wrap">
  <div class="fg-code-head"><span>hcl // versions.tf</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>terraform {
  required_version = "&gt;= 1.8.0"
  required_providers {
    nebius = {
      source  = "registry.terraform.io/nebius/nebius"
      version = "~&gt; 0.6.96"
    }
  }
}</code></pre>
</div>

<h2>2. Pull MK8s Kubeconfig &amp; Verify H200 Allocation</h2>
<div class="fg-code-wrap">
  <div class="fg-code-head"><span>bash // MK8s Cluster Verification</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>nebius mk8s cluster get-credentials --id &lt;CLUSTER_ID&gt; --external
kubectl get nodes -o wide
kubectl describe nodes | grep -E "Name:|nvidia.com/gpu|Taints:"
kubectl exec -n inference deploy/vllm-h200 -- nvidia-smi</code></pre>
</div>

<h2>3. Live GPU Power &amp; Utilization Telemetry Sampling</h2>
<div class="fg-code-wrap">
  <div class="fg-code-head"><span>bash // 1-second GPU telemetry loop inside pod</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>nvidia-smi --query-gpu=timestamp,name,utilization.gpu,memory.used,memory.total,power.draw,temperature.gpu \
  --format=csv -l 1</code></pre>
</div>

<h2>4. Verify Clean $0 Teardown After PoC</h2>
<div class="fg-code-wrap">
  <div class="fg-code-head"><span>bash // Post-Teardown Zero-Resource Audit</span><button class="fg-copy-btn" type="button">Copy</button></div>
  <pre><code>tofu destroy -auto-approve
tofu state list                    # Must return 0 lines
nebius mk8s cluster list           # Must return empty
nebius compute instance list       # Must return empty
nebius storage bucket list         # Confirm 0 unexpected buckets</code></pre>
</div>
""",
    },
    {
        "code": "G",
        "slug": "g-reference-architectures",
        "title": "Appendix G: 5 Production Reference Architectures",
        "short": "G. Reference Archs",
        "desc": "Five field-ready Nebius reference architectures covering Regulated Hybrid AI, Multi-Tenant Inference-as-a-Service, Soperator Training, Serverless Burst, and NVIDIA cuQuantum.",
        "tags": "reference architectures hybrid ai multi-tenant iaas soperator training token factory cuquantum cuda-q",
        "body": f"""
<p>Five battle-tested blueprints an SA can drop directly into a Customer discovery or executive architecture review.</p>

<h2>Blueprint 1: Regulated 3-Tier Hybrid AI (Healthcare &amp; FSI)</h2>
<ul>
  <li><strong>Pattern:</strong> Single OpenAI-compatible enterprise gateway with inline policy classification (paired with audited DLP + signed BAA in production).</li>
  <li><strong>Tiers:</strong> Tier 0 on-prem box for sensitive ePHI/Part 2/MNPI -> Tier 1 Nebius Token Factory for spiky burst -> Tier 2 Nebius MK8s H200 SXM for sustained de-identified volume.</li>
  <li><strong>Observability:</strong> Grafana Alloy scrapes gateway + vLLM + DCGM into centralized Prometheus/Loki/Tempo.</li>
</ul>

<h2>Blueprint 2: Multi-Tenant Fine-Tuned Inference-as-a-Service (SaaS / ISV)</h2>
<ul>
  <li><strong>Pattern:</strong> Fine-tune one base open-weight model (Qwen2.5/3 or Llama 3.3) per domain, serve isolated per-Customer LoRA adapters on shared Nebius MK8s H200s.</li>
  <li><strong>Isolation:</strong> Per-tenant Cilium NetworkPolicies, encrypted S3 adapter prefixes, vLLM stateless zero-retention serving, optional MIG hardware slices for premium tiers.</li>
</ul>

<h2>Blueprint 3: Large-Scale Distributed Training on Soperator + 400G IB</h2>
<ul>
  <li><strong>Pattern:</strong> Multi-node 8x H200/B200 HGX pools wired over non-blocking 8x 400 Gb/s Quantum-2 InfiniBand, managed by Nebius Soperator on MK8s.</li>
  <li><strong>Storage:</strong> High-throughput Nebius Shared Filesystem for async checkpoints + Nebius Object Storage (S3) for immutable dataset shards.</li>
</ul>

<h2>Blueprint 4: Serverless Burst + Dedicated Baseline Hybrid</h2>
<ul>
  <li><strong>Pattern:</strong> Size dedicated MK8s H200 capacity for the 70th-percentile steady baseline ($0.997/1M unit economics) and overflow peak spikes to Nebius Token Factory ($0 idle).</li>
</ul>

<h2>Blueprint 5: Containerized Quantum Simulation (NVIDIA cuQuantum + CUDA-Q)</h2>
<div class="fg-diagram">
  {SVG_REF_QUANTUM}
  <div class="fg-diagram-cap">Running 33 to 36 qubit full state-vector (1x to 8x H200) and 40+ qubit tensor-network simulations on Nebius H200 clusters today via standard MK8s containers.</div>
</div>
<ul>
  <li><strong>Why It Wins Executive Rooms:</strong> Fault-tolerant cryogenic QPUs are still years away from enterprise SLAs, but containerized NVIDIA <code>cuQuantum</code> and <code>CUDA-Q</code> workloads on Nebius 8x H200 HGX (1.1 TB HBM3e + 400G IB) let FSI, Pharma, Manufacturing, and Logistics teams run noise-free quantum-inspired optimization right now.</li>
</ul>
""",
    },
    {
        "code": "H",
        "slug": "h-poc-playbook",
        "title": "Appendix H: 48-Hour Customer Zero PoC Playbook",
        "short": "H. 48h PoC Playbook",
        "desc": "Hour-by-hour execution checklist to take a prospective Customer from discovery call to live H200 benchmark readout, clean $0 teardown, and executive close in 48 hours.",
        "tags": "poc playbook 48 hour checklist customer zero benchmark readout teardown",
        "body": f"""
<p>Speed plus engineering rigor closes enterprise AI deals. This is the exact 48-hour playbook behind <code>nebius.nixfred.com</code>.</p>

<div class="fg-diagram">
  {SVG_POC_TIMELINE}
  <div class="fg-diagram-cap">48-hour Customer Zero PoC schedule from scope and guardrails to proactive 2x tuning and $0 teardown readout.</div>
</div>

<h2>Phase 1: Hours 0-4 (Scope, Budget Cap &amp; Preflight)</h2>
<ol>
  <li>Lock 3 measurable success criteria with the Customer (e.g., P95 TTFT &lt; 300ms, aggregate throughput &gt; 1,000 tok/s, unit cost &lt; $1.50/1M out).</li>
  <li>Confirm data classification: use de-identified or synthetic prompts for the 48-hour PoC so Legal review never delays Day-1 silicon proof.</li>
  <li>Set hard budget cap + runtime window (<code>HOURS=2 BUDGET_USD=100</code>) and run <code>make preflight</code> secret + cost checks.</li>
</ol>

<h2>Phase 2: Hours 4-16 (Provision &amp; Baseline)</h2>
<ol>
  <li>Apply modular OpenTofu (VPC, MK8s, 1x H200 SXM with pinned Ubuntu 24.04 + CUDA 13.0, 500 GiB capped S3 bucket).</li>
  <li>Verify node Ready time, <code>nvidia-smi</code>, and S3 SigV4 SHA-256 round-trip; archive raw outputs to <code>proofs/</code>.</li>
  <li>Deploy baseline vLLM container and run a clean <code>c=1 -> c=32</code> concurrency sweep.</li>
</ol>

<h2>Phase 3: Hours 16-36 (Proactive 2x Optimization Pass)</h2>
<ol>
  <li>Profile TTFT, TPOT, KV-cache usage, and GPU power/util via Prometheus/Grafana.</li>
  <li>Apply FP8/AWQ, FP8 KV-cache, prefix caching, chunked prefill, and CUDA graphs; re-run sweep and record before/after deltas.</li>
  <li>Capture any platform friction as structured Findings (repro + workaround + Product proposal).</li>
</ol>

<h2>Phase 4: Hours 36-48 (Clean $0 Teardown &amp; Executive Readout)</h2>
<ol>
  <li>Run <code>tofu destroy</code> and verify <code>0</code> active clusters, <code>0</code> VMs, <code>0</code> idle spend.</li>
  <li>Deliver the live readout: interactive benchmark curves, verbatim raw silicon proof logs, CFO unit-economics model, and the 3-line Terraform scale plan from 1x H200 to 8x HGX + 400G IB.</li>
</ol>
""",
    },
]
