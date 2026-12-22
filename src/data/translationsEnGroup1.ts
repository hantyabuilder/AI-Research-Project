export interface EnglishStarterPrompt {
  category: string;
  label: string;
  prompt: string;
}

export interface EnglishPageContent {
  summary: string;
  welcomeMessage: string;
  starterPrompts: [
    EnglishStarterPrompt,
    EnglishStarterPrompt,
    EnglishStarterPrompt,
    EnglishStarterPrompt,
  ];
}

export const GROUP1_EN: Record<string, EnglishPageContent> = {
  page_01: {
    summary:
      "Analysis of 1-bit to 3.5-bit quantization techniques (GPTQ, AWQ, IQ/K-quant, BitNet, vector quantization) to cut VRAM footprint and accelerate dequantization on consumer GPUs and CPUs.",
    welcomeMessage:
      "Welcome to **Project 01**. Our agent team is ready to unpack sub-byte compression—from Hessian-aware quantization error derivations and *mixed-precision unpacking* kernels to *perplexity vs. throughput* evaluation protocols and MLSys/NeurIPS paper drafts.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Derive quantization error & bit-width Pareto trade-offs",
        prompt:
          "Derive the Hessian-aware quantization error formulation (GPTQ/OBQ) and mathematically compare uniform asymmetric quantization, NormalFloat/NF4, and K-quant/IQ vector quantization at 1.58–3.5 bits per parameter. Include arithmetic intensity limits under consumer GPU memory bandwidth.",
      },
      {
        category: "Experiment Protocol",
        label: "Design a PPL vs. VRAM vs. tok/s evaluation matrix",
        prompt:
          "Design a reproducible experiment protocol comparing FP16, Q4_K_M, IQ3_XS, IQ2_XXS, and 1.58-bit quantization on 8–16 GB consumer GPUs. Specify calibration dataset controls, downstream degradation metrics (coding, reasoning, multilingual), and statistical significance tests.",
      },
      {
        category: "Benchmark Script",
        label: "Automate llama.cpp dequantization & throughput benchmarks",
        prompt:
          "Write runnable Python and bash scripts to automate `llama-bench` and perplexity evaluations across sub-byte quantization variants, logging peak memory, TTFT, TPOT, and exporting results to CSV.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract & Problem Formulation sections",
        prompt:
          "Draft Markdown-ready Title, Abstract, Introduction, and Problem Formulation sections for a research paper on Sub-Byte Quantization for consumer edge hardware.",
      },
    ],
  },
  page_02: {
    summary:
      "Evaluation methodology for 3B–14B local LLMs in offline enterprise coding workflows: IDE autocomplete, multi-file debugging, refactoring, and security compliance with zero cloud connectivity.",
    welcomeMessage:
      "Welcome to **Project 02**. Our focus is designing realistic benchmarks to evaluate low-resource local coding models inside *offline/air-gapped* enterprise environments.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Formulate developer utility & latency budget metric",
        prompt:
          "Design a unified mathematical utility score for local coding LLMs combining pass@k, edit distance, latency acceptance decay (FIM autocomplete), and enterprise laptop VRAM/RAM cost.",
      },
      {
        category: "Experiment Protocol",
        label: "Design an offline multi-file benchmark suite",
        prompt:
          "Build an offline enterprise benchmark protocol going beyond simple HumanEval: covering multi-file bug fixing, repository QA, FIM completion, and unit-test generation inside isolated Docker containers with no internet access.",
      },
      {
        category: "Benchmark Script",
        label: "Automated evaluator via OpenAI-compatible local API",
        prompt:
          "Write a complete Python harness to test `http://localhost:8080/v1` (llama.cpp/Ollama) against a JSONL coding prompt suite, measuring TTFT, tok/s, compile-success rate, and saving CSV outputs.",
      },
      {
        category: "Paper Draft",
        label: "Draft paper outline & model comparison table template",
        prompt:
          "Create a full scientific paper outline along with a comparison table template evaluating 3B/7B/8B/14B models for offline enterprise software engineering.",
      },
    ],
  },
  page_03: {
    summary:
      "Open-source multi-agent orchestration architectures (planner, AST analyzer, patcher, test verifier) to safely modernize large legacy repositories with automated verification.",
    welcomeMessage:
      "Welcome to **Project 03**. Let's examine how local agents can collaborate to map AST dependencies, produce minimal diffs, and validate regressions on legacy codebases.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Model state graph & refactoring convergence bounds",
        prompt:
          "Formalize multi-agent refactoring as a directed state graph / POMDP with reward signals grounded in compiler output, static analysis, and unit-test coverage. Analyze infinite-loop risks and error accumulation.",
      },
      {
        category: "Experiment Protocol",
        label: "Ablation: single-agent vs. multi-agent verifier",
        prompt:
          "Design an ablation study comparing a single LLM loop, dual-agent (coder + reviewer), and a 4-agent pipeline (AST mapper, planner, patcher, test runner) across legacy Java/PHP/Python repositories.",
      },
      {
        category: "Benchmark Script",
        label: "Tree-sitter 3-stage refactoring orchestrator prototype",
        prompt:
          "Provide a concise Python prototype for a 3-stage refactoring pipeline that extracts function symbols, requests unified diff patches from a local LLM, applies patches atomically, and auto-rolls back on test failure.",
      },
      {
        category: "Paper Draft",
        label: "Draft Methodology & Threats to Validity",
        prompt:
          "Write Markdown-ready Methodology, System Architecture Overview, and Threats to Validity sections for an open-source multi-agent legacy refactoring paper.",
      },
    ],
  },
  page_04: {
    summary:
      "Generation, quality filtering, self-consistency, and model-collapse prevention pipelines for building instruction and pretraining corpora in low-resource languages.",
    welcomeMessage:
      "Welcome to **Project 04**. We will study how to synthesize high-quality corpora while controlling hallucination, *translationese*, and *model collapse* in underrepresented languages.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Analyze model collapse & distribution drift mathematically",
        prompt:
          "Mathematically explain how iterative training on synthetic data induces variance collapse / KL-divergence drift from the true linguistic distribution, and state conditions on minimum organic data ratios for stability.",
      },
      {
        category: "Experiment Protocol",
        label: "Design quality filtering & native-speaker evaluation",
        prompt:
          "Build an experimental protocol evaluating low-resource synthetic data using automated metrics (perplexity filtering, semantic diversity, deduplication) alongside native-speaker human evaluation rubrics.",
      },
      {
        category: "Benchmark Script",
        label: "Batch JSONL synthetic generator + quality filter",
        prompt:
          "Write a modular Python pipeline to batch-generate synthetic instruction-response pairs from a seed corpus, validate length/language/n-gram deduplication, and write clean JSONL with checkpointing.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Curation Pipeline & Cultural Ethics",
        prompt:
          "Draft Abstract, Data Curation Pipeline, and Ethical/Cultural Considerations sections for a synthetic data generation paper focused on low-resource languages.",
      },
    ],
  },
  page_05: {
    summary:
      "Comparing LoRA, QLoRA, DoRA, AdaLoRA, and IA3 for domain-specific enterprise adaptation with VRAM efficiency, catastrophic forgetting mitigation, and multi-adapter serving.",
    welcomeMessage:
      "Welcome to **Project 05**. Our team is ready to investigate low-rank adaptation from rank-$r$ weight decomposition and QLoRA memory profiles to *catastrophic forgetting* evaluations.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Compare LoRA, DoRA, and AdaLoRA decompositions",
        prompt:
          "Derive the weight update formulations for LoRA, DoRA (magnitude-direction decomposition), and AdaLoRA (SVD importance pruning), including parameter counts and activation memory estimates.",
      },
      {
        category: "Experiment Protocol",
        label: "Factorial test on rank, target modules & forgetting",
        prompt:
          "Design a factorial experiment testing rank `r`, scaling `alpha`, target modules (attention vs. MLP), and general-data replay ratios to mitigate catastrophic forgetting in legal/medical/financial domains.",
      },
      {
        category: "Benchmark Script",
        label: "QLoRA training config & adapter merge script",
        prompt:
          "Write a realistic PyTorch/PEFT/bitsandbytes script for training a 4-bit QLoRA adapter, tracking peak VRAM and tokens/sec throughput, plus an adapter-merge script for local deployment.",
      },
      {
        category: "Paper Draft",
        label: "Draft Experimental Matrix & Engineering Discussion",
        prompt:
          "Draft Experimental Setup, Comparison Table Template, and Engineering Recommendations sections for an enterprise domain PEFT paper.",
      },
    ],
  },
  page_06: {
    summary:
      "Layer offloading, pinned memory transfers, NUMA-aware thread scheduling, and compute–PCIe overlap strategies when models exceed single-GPU VRAM capacity.",
    welcomeMessage:
      "Welcome to **Project 06**. This workspace focuses on maximizing token throughput when part of the model resides in GPU VRAM and the remainder executes in CPU system RAM.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Model PCIe, VRAM & DDR5 roofline latency",
        prompt:
          "Derive an analytical per-token latency model (prefill and decode) for hybrid CPU-GPU inference accounting for offloaded layer ratios, VRAM bandwidth, DDR4/DDR5 throughput, PCIe Gen4/Gen5 overhead, and KV-cache synchronization.",
      },
      {
        category: "Experiment Protocol",
        label: "Sweep offloading layers, batch size & CPU threads",
        prompt:
          "Create an experimental sweep protocol pinpointing bottlenecks across CPU thread counts, NUMA pinning, `n_gpu_layers`, `ubatch_size`, and flash attention for 32B/70B models on consumer workstations.",
      },
      {
        category: "Benchmark Script",
        label: "Automated llama.cpp profiler & offload calculator",
        prompt:
          "Write a Python script sweeping `--n-gpu-layers`, `--threads`, `--batch-size`, and `--mlock`, recording prefill/decode tok/s metrics, and calculating optimal layer splits based on free VRAM.",
      },
      {
        category: "Paper Draft",
        label: "Draft Performance Model & Key System Insights",
        prompt:
          "Draft Analytical Latency Model and System Optimization Findings sections for a hybrid CPU-GPU inference paper.",
      },
    ],
  },
  page_07: {
    summary:
      "Designing low-cost, fully isolated (air-gapped) local LLM clusters for hospitals, universities, and public agencies: network topology, TCO, RBAC, and offline artifact updates.",
    welcomeMessage:
      "Welcome to **Project 07**. We architect sovereign AI infrastructure that is budget-realistic, physically/network isolated, and maintainable by public-sector IT teams.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Model 3-year TCO & cluster capacity sizing",
        prompt:
          "Build a mathematical Total Cost of Ownership model (CapEx + electricity/cooling OpEx + depreciation) versus cloud token API pricing for varying daily institutional load, including node sizing and failover formulas.",
      },
      {
        category: "Experiment Protocol",
        label: "Design concurrent load & zero-egress stress tests",
        prompt:
          "Create an operational resilience test protocol for air-gapped clusters: 50–200 concurrent user bursts, single-GPU node degradation, zero-egress firewall verification, and offline model weight checksum audits.",
      },
      {
        category: "Benchmark Script",
        label: "Offline Docker Compose / load-balancer blueprint",
        prompt:
          "Provide a clean YAML/bash deployment blueprint for an offline cluster (reverse proxy + multi-replica inference backend + request queue + checksum verification of offline model artifacts).",
      },
      {
        category: "Paper Draft",
        label: "Draft Reference Architecture & Policy Brief",
        prompt:
          "Write Reference Architecture and Policy Implications sections for a low-cost sovereign AI infrastructure paper targeting public institutions.",
      },
    ],
  },
  page_08: {
    summary:
      "Capability boundaries of 0.5B–8B parameter models in multi-step reasoning, tool-use/function calling, self-correction, and reasoning-trace distillation.",
    welcomeMessage:
      "Welcome to **Project 08**. Let's evaluate when Small Language Models match larger counterparts via *constrained decoding*, *test-time scaling*, or structured tool invocation.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Analyze capacity bottlenecks & SLM test-time scaling",
        prompt:
          "Formally explain the relationship between SLM parameter capacity, chain-of-thought length, step-k error compounding, and majority voting / verifier-guided search (pass@k vs. maj@k).",
      },
      {
        category: "Experiment Protocol",
        label: "Tool-use error taxonomy & multi-turn evaluation",
        prompt:
          "Design a multi-turn SLM tool-use evaluation protocol with a structured failure taxonomy: wrong tool selection, invalid arguments, schema hallucination, failed error recovery, and premature termination.",
      },
      {
        category: "Benchmark Script",
        label: "Local JSON-schema function-calling evaluator",
        prompt:
          "Write a Python function-calling evaluator with 5 deterministic mock tools, strict JSON Schema argument validation, exact-match/AST call accuracy scoring, and per-task token accounting.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Error Taxonomy & Key Takeaways",
        prompt:
          "Draft Abstract, Error Taxonomy, and Practical Deployment Thresholds sections for an SLM reasoning and tool-use evaluation paper.",
      },
    ],
  },
  page_09: {
    summary:
      "Decentralized aggregation protocols (gossip/ring/Byzantine-robust), Differential Privacy (DP-SGD), and gradient compression for collaborative training without a single central server.",
    welcomeMessage:
      "Welcome to **Project 09**. We examine non-IID convergence, Byzantine client resilience, communication overhead, and $(\\epsilon, \\delta)$ privacy budgets.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Derive non-IID convergence & DP-SGD privacy bounds",
        prompt:
          "Derive gossip federated learning aggregation under non-IID data and Gaussian DP-SGD noise with an $(\\epsilon, \\delta)$ privacy accountant. Explain utility, privacy, and bandwidth trade-offs.",
      },
      {
        category: "Experiment Protocol",
        label: "Simulate poisoning attacks & Dirichlet heterogeneity",
        prompt:
          "Design an experiment comparing FedAvg, Krum/Trimmed Mean, and decentralized gossip under Dirichlet non-IID partitions ($\\alpha \\in \\{0.1, 0.5, 1.0\\}$) and 10%–30% Byzantine node ratios.",
      },
      {
        category: "Benchmark Script",
        label: "Multi-node FL simulator with DP gradient clipping",
        prompt:
          "Write a clean Python (PyTorch/NumPy) simulator running decentralized federated averaging on a ring/mesh topology with gradient clipping, Gaussian DP noise, and bytes-per-round tracking.",
      },
      {
        category: "Paper Draft",
        label: "Draft Threat Model & Protocol Specification",
        prompt:
          "Draft System & Threat Model, Protocol Specification, and Privacy Analysis sections for a decentralized federated learning paper.",
      },
    ],
  },
  page_10: {
    summary:
      "Constructing open benchmarks to test LLM-generated banking code: SQL injection, monetary rounding precision, idempotency race conditions, and OWASP/PCI-DSS compliance.",
    welcomeMessage:
      "Welcome to **Project 10**. Our focus is formalizing dual quality metrics: *functional correctness* paired with *security assurance* for mission-critical financial systems.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Define Secure-Pass@k & severity risk weighting",
        prompt:
          "Formulate a composite `SecPass@k` evaluation metric weighting functional correctness against vulnerability severity (CVSS/CWE), including monetary arithmetic invariants (fixed-point/BigDecimal) and transaction atomicity.",
      },
      {
        category: "Experiment Protocol",
        label: "Design banking security tasks & SAST verification",
        prompt:
          "Outline a benchmark suite spanning banking tasks (ledger transfer, idempotency keys, auth token validation, immutable audit logs) integrated with SAST (Semgrep/Bandit) and property-based testing.",
      },
      {
        category: "Benchmark Script",
        label: "LLM code audit harness + custom Semgrep rules",
        prompt:
          "Write a sample Python evaluation harness plus custom Semgrep YAML rules detecting floating-point currency math, missing transaction locks, and raw SQL string interpolation.",
      },
      {
        category: "Paper Draft",
        label: "Draft Benchmark Design & Responsible Disclosure",
        prompt:
          "Draft Benchmark Construction, Security Scoring Rubric, and Limitations sections for a high-security banking code generation benchmark paper.",
      },
    ],
  },
  page_11: {
    summary:
      "Analysis of `mmap` page-fault behavior, cold-start latency, and KV-cache compression (FP8/INT4 KV, GQA/MLA, token eviction/H2O) for 32K–128K local contexts.",
    welcomeMessage:
      "Welcome to **Project 11**. We unpack how to shrink KV-cache memory from huge linear growth down to laptop/workstation budgets without destroying long-range recall.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Derive KV-cache footprint: MHA vs. GQA vs. MLA",
        prompt:
          "Derive exact per-token KV-cache byte formulas for MHA, MQA, GQA, and Multi-Head Latent Attention (MLA), showing the impact of KV quantization (FP16/Q8_0/Q4_0) across 8K–128K context lengths.",
      },
      {
        category: "Experiment Protocol",
        label: "Needle-in-a-Haystack & KV-quantization degradation",
        prompt:
          "Design a long-context recall evaluation protocol (multi-needle NIAH, RULER-style retrieval, summarization) testing KV-cache compression and eviction policies at 4K, 16K, 32K, and 64K tokens.",
      },
      {
        category: "Benchmark Script",
        label: "KV memory calculator & mmap page-fault profiler",
        prompt:
          "Write a Python utility estimating weight + KV-cache RAM/VRAM from architecture JSON specs, plus a bash/Python script profiling `mmap` vs. `mlock` cold-start page faults.",
      },
      {
        category: "Paper Draft",
        label: "Draft Memory Hierarchy & Long-Context Analysis",
        prompt:
          "Draft Background, Memory Hierarchy Analysis, and Empirical Trade-off Template sections for a local KV-cache compression paper.",
      },
    ],
  },
  page_12: {
    summary:
      "Tokenizer adaptation, vocabulary extension, continued pretraining, and cross-dialect transfer strategies for Southeast Asian dialects (Javanese, Sundanese, Minang, Bugis, Cebuano, etc.).",
    welcomeMessage:
      "Welcome to **Project 12**. Our agent team is ready to dissect *tokenizer fertility*, *negative transfer*, and culturally aware evaluation protocols for Southeast Asian dialects.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Analyze tokenizer fertility & embedding alignment",
        prompt:
          "Formulate how tokenizer fertility and subword fragmentation affect context efficiency and gradient signal for low-resource dialects. Compare new-embedding initialization methods (mean pooling, FOCUS, cross-lingual mapping).",
      },
      {
        category: "Experiment Protocol",
        label: "Zero-shot vs. few-shot cross-dialect evaluation",
        prompt:
          "Design a transfer learning evaluation protocol from pivot languages (Indonesian/English/Malay) to low-resource dialects covering code-switching, politeness registers, and catastrophic forgetting of pivot languages.",
      },
      {
        category: "Benchmark Script",
        label: "Tokenizer fertility & coverage comparison script",
        prompt:
          "Write a Python script comparing tokens-per-word (fertility), unknown/byte-fallback ratio, and character compression across multiple Hugging Face tokenizers on a parallel dialect corpus.",
      },
      {
        category: "Paper Draft",
        label: "Draft Sociolinguistic Context & Methodology",
        prompt:
          "Draft Introduction, Linguistic Typology Context, and Data Governance sections for a Southeast Asian cross-lingual transfer paper.",
      },
    ],
  },
  page_13: {
    summary:
      "Auditable open-corpus curation pipelines: exact and MinHash-LSH fuzzy deduplication, heuristic quality scoring, PII scrubbing, and provenance/licensing documentation.",
    welcomeMessage:
      "Welcome to **Project 13**. Let's design transparent data curation pipelines balancing terabyte-scale processing speed, deduplication accuracy, and license compliance.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Derive MinHash-LSH collision probability S-curve",
        prompt:
          "Derive the MinHash-LSH S-curve equation for bands $b$ and rows $r$, analyzing false positive/negative rates as a function of Jaccard similarity $s$ and index memory cost.",
      },
      {
        category: "Experiment Protocol",
        label: "Ablation on deduplication thresholds & memorization",
        prompt:
          "Design an ablation protocol measuring how Jaccard thresholds ($0.7, 0.8, 0.9$), perplexity filtering, and contamination removal affect training convergence speed and memorization rates.",
      },
      {
        category: "Benchmark Script",
        label: "Standalone MinHash-LSH + heuristic filter script",
        prompt:
          "Write a self-contained Python script implementing shingle tokenization, MinHash signatures, LSH bucketing, baseline PII regex scrubbing, and JSONL audit manifest generation.",
      },
      {
        category: "Paper Draft",
        label: "Draft Datasheet & Provenance Governance",
        prompt:
          "Draft Curation Architecture, Reproducibility Checklist, and Dataset Provenance Card sections for an open-weight foundation dataset paper.",
      },
    ],
  },
  page_14: {
    summary:
      "Evaluating sparse vs. dense LLM trade-offs on commodity hardware: load-balancing loss, expert offloading cache misses, PCIe thrashing, and latency predictability.",
    welcomeMessage:
      "Welcome to **Project 14**. We analyze why FLOP-efficient MoE models are not always faster under tight VRAM when *expert routing* triggers *memory thrashing*.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Model FLOPs vs. expert-routing memory bandwidth",
        prompt:
          "Formally compare dense vs. sparse MoE models ($N$ total, $k$-of-$E$ active experts) across FLOPs/token, total memory footprint, cache hit probability, and auxiliary load-balancing loss.",
      },
      {
        category: "Experiment Protocol",
        label: "Test expert activation patterns & LRU/LFU caching",
        prompt:
          "Design an experiment tracking routing entropy, expert co-activation across domains (coding vs. prose vs. math), and expert prefetch/cache hit efficiency under constrained GPU VRAM.",
      },
      {
        category: "Benchmark Script",
        label: "LRU/LFU expert cache simulator in Python",
        prompt:
          "Write a Python simulator processing expert routing traces (top-2 of 8 or top-8 of 64) under LRU, LFU, and frequency-pinned policies, reporting hit rate and estimated PCIe transfer overhead.",
      },
      {
        category: "Paper Draft",
        label: "Draft Comparative Analysis & Hardware Guidelines",
        prompt:
          "Draft Analytical Comparison, Hardware Deployment Guidelines, and Conclusion sections for a commodity-hardware MoE routing paper.",
      },
    ],
  },
  page_15: {
    summary:
      "Architectural analysis of open Model Context Protocol (MCP) tooling: stdio/HTTP-SSE transports, capability discovery schemas, sandbox permission isolation, token overhead, and multi-host interoperability.",
    welcomeMessage:
      "Welcome to **Project 15**. Our focus is efficient open tool-calling protocol design, context-window schema overhead, and safe local execution.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Model schema token overhead & trust boundaries",
        prompt:
          "Formally analyze context prompt bloat from registering $M$ MCP tools by JSON schema depth, and model trust boundaries across Host, Client, and Server under least-privilege principles.",
      },
      {
        category: "Experiment Protocol",
        label: "JSON-RPC latency & dynamic tool retrieval benchmark",
        prompt:
          "Design an experiment comparing static full-schema injection vs. lazy/semantic tool retrieval (RAG tool routing) across 10, 50, and 200 tools on local LLMs.",
      },
      {
        category: "Benchmark Script",
        label: "Lightweight stdio MCP server & permission validator",
        prompt:
          "Provide a clean prototype of a lightweight JSON-RPC 2.0 stdio MCP server with capability manifest, strict input schema validation, rate limiting, and directory allowlisting.",
      },
      {
        category: "Paper Draft",
        label: "Draft Architecture Taxonomy & Security Model",
        prompt:
          "Draft Protocol Architecture, Security Threat Surface, and Interoperability Evaluation sections for an open-source MCP architectures paper.",
      },
    ],
  },
  page_16: {
    summary:
      "Multi-objective neural architecture search (accuracy, latency, Joules/inference) using hardware-grounded energy proxies and edge-device thermal throttling constraints.",
    welcomeMessage:
      "Welcome to **Project 16**. Let's align model accuracy objectives with real power consumption ($\\text{J/inference}$ and *thermal throttling*) for sustainable edge AI.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Formulate multi-objective Pareto & energy proxies",
        prompt:
          "Derive a scalarized/Pareto NAS objective combining accuracy, latency, and total energy (MAC compute + DRAM/SRAM access energy), explaining why raw FLOPs proxies diverge from measured Joules.",
      },
      {
        category: "Experiment Protocol",
        label: "Power, TDP & thermal-throttling measurement protocol",
        prompt:
          "Build a fair edge energy measurement protocol (Jetson/ARM/laptop GPU): warm-up window, background process isolation, power-rail sampling, reporting Joules/token and thermal variance.",
      },
      {
        category: "Benchmark Script",
        label: "Power log profiler & Pareto frontier extractor",
        prompt:
          "Write a Python script ingesting power/energy logs (CSV/sysfs/NVML), computing mean Joules per 1,000 tokens with standard error, and extracting non-dominated Pareto frontier candidates.",
      },
      {
        category: "Paper Draft",
        label: "Draft Sustainability Metrics & Carbon Accounting",
        prompt:
          "Draft Motivation, Energy Measurement Methodology, and Environmental Impact Statement sections for an Energy-Aware NAS paper.",
      },
    ],
  },
  page_17: {
    summary:
      "Grammar-constrained decoding (GBNF, CFG, finite-state machine logit masking), cross-backend reproducibility, and how strict schema enforcement impacts reasoning quality.",
    welcomeMessage:
      "Welcome to **Project 17**. We examine 100% syntactic validity guarantees via *logit masking* while measuring hidden trade-offs in semantic accuracy and latency.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Formulate FSM/CFG logit masking & probability warping",
        prompt:
          "Derive how constrained decoding transforms softmax distributions via binary automaton mask $M_t(v) \\in \\{0, -\\infty\\}$ and explain probability warping effects on multi-step reasoning.",
      },
      {
        category: "Experiment Protocol",
        label: "Seed determinism & schema-first vs. CoT accuracy",
        prompt:
          "Design an experiment comparing prompt-only JSON, retry-repair loops, direct GBNF grammar constraints, and *two-stage reasoning-then-JSON* on schema validity, task accuracy, and seed/batch variance.",
      },
      {
        category: "Benchmark Script",
        label: "JSON/GBNF determinism harness for local endpoints",
        prompt:
          "Write a complete Python script testing determinism (`temperature=0`, fixed `seed`) over $N$ runs with JSON Schema `response_format`, computing exact-match rates and masking latency overhead.",
      },
      {
        category: "Paper Draft",
        label: "Draft Failure Modes & Reliability Checklist",
        prompt:
          "Draft Constrained Decoding Overview, Determinism Caveats (floating-point non-associativity), and Engineering Checklist sections.",
      },
    ],
  },
  page_18: {
    summary:
      "Governance models for public-good foundation models: open licensing taxonomies (Apache/MIT vs. OpenRAIL/copyleft), weight/data auditability, and community decision-making.",
    welcomeMessage:
      "Welcome to **Project 18**. Our team helps structure analyses of open licensing, model-lifecycle accountability, and multi-stakeholder governance.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Compare incentive matrices & governance models",
        prompt:
          "Build an analytical comparison framework for 4 open-source AI governance models (BDFL/lab-led, foundation-stewarded, federated consortium, public-digital-good commons) across coordination efficiency, capture risk, and systemic safety.",
      },
      {
        category: "Experiment Protocol",
        label: "Comparative case-study & openness rubric design",
        prompt:
          "Design a mixed-methods empirical protocol scoring openness across data, code, weights, evaluation, and documentation alongside repository contributor health metrics.",
      },
      {
        category: "Benchmark Script",
        label: "Openness Manifest schema & Python validator",
        prompt:
          "Create a JSON/YAML schema and Python validator auditing completeness of open-source model release artifacts (license tag, dataset provenance hash, model card, reproducible eval script, security contact).",
      },
      {
        category: "Paper Draft",
        label: "Draft Governance Framework & Policy Recommendations",
        prompt:
          "Draft Conceptual Framework, Comparative Governance Matrix, and Policy Recommendations sections for a public-good AI governance paper.",
      },
    ],
  },
  page_19: {
    summary:
      "Investigating whether weight quantization (FP16 to Q8/Q4/Q2) weakens or shifts alignment robustness in open-weight models against direct and indirect prompt injection.",
    welcomeMessage:
      "Welcome to **Project 19**. Our focus is quantifying shifts in safety attack surfaces as numerical weight precision drops on locally deployed models.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Analyze quantization noise in safety subspaces",
        prompt:
          "Mathematically describe how quantization error $\\Delta W = Q(W) - W$ can shift refusal/safety directions in hidden activations and alter sensitivity to adversarial tokens.",
      },
      {
        category: "Experiment Protocol",
        label: "Measured red-team protocol across bit precisions",
        prompt:
          "Design a defensive evaluation protocol for prompt injection (direct override, indirect RAG payload, encoding obfuscation) across FP16, Q8, Q4, and Q2 using Attack Success Rate (ASR), False Refusal Rate (FRR), and confidence intervals.",
      },
      {
        category: "Benchmark Script",
        label: "Safe canary-based injection test harness",
        prompt:
          "Write a safe defensive Python benchmark harness using a synthetic canary string (`CANARY_LAB_123`) to measure untrusted-instruction leakage across local quantization levels.",
      },
      {
        category: "Paper Draft",
        label: "Draft Threat Model & Dual-Use Ethics Statement",
        prompt:
          "Draft Threat Model, Evaluation Protocol, and Safety/Dual-Use Ethics Statement sections for a quantized-model adversarial robustness paper.",
      },
    ],
  },
  page_20: {
    summary:
      "Lightweight VLM architectures (efficient vision encoders + token pruning + small LLMs) for understanding tables, invoices, charts, and scanned documents 100% locally and privately.",
    welcomeMessage:
      "Welcome to **Project 20**. Our team is ready to dissect visual token compression, OCR+LLM pipelines vs. lightweight end-to-end VLMs, and private document evaluation protocols.",
    starterPrompts: [
      {
        category: "Math & Architecture",
        label: "Compare patch token counts & VLM attention cost",
        prompt:
          "Derive the relationship between document image resolution, patch size $p$, token merging/projector downsampling ratios, and prefill attention complexity in lightweight VLMs versus OCR + text LLM pipelines.",
      },
      {
        category: "Experiment Protocol",
        label: "Evaluate tables, layouts & scan-noise resilience",
        prompt:
          "Build a local document evaluation protocol covering multi-column invoices, nested tables, skewed/blurry scans, and mixed languages using ANLS, TEDS, exact field F1, and per-page latency.",
      },
      {
        category: "Benchmark Script",
        label: "Local JSON document-extraction benchmark pipeline",
        prompt:
          "Write a Python script benchmarking structured JSON document extraction via a local multimodal endpoint or OCR+LLM pipeline, computing field-level precision/recall/F1 and seconds per page.",
      },
      {
        category: "Paper Draft",
        label: "Draft Comparison Matrix & Privacy Advantage",
        prompt:
          "Draft Abstract, Architectural Trade-offs (OCR+LLM vs. Lightweight VLM), and Local Privacy Deployment sections for a cloud-free document understanding paper.",
      },
    ],
  },
};
