import type { EnglishPageContent } from "./translationsEnGroup1";

export const GROUP2_EN: Record<string, EnglishPageContent> = {
  page_21: {
    summary:
      "Inspecting internal representations, attention circuits, and sparse autoencoder (SAE) features correlated with hidden strategic behavior or *sycophantic deception* in autonomous multi-agent systems.",
    welcomeMessage:
      "Welcome to **Project 21 (Group 2: AI Safety, Alignment & Cybersecurity)**. Our team is ready to examine *deceptive alignment* threat models, mechanistic probe designs, controlled evaluation protocols, and paper drafts.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Formalize deceptive alignment signals & linear probes",
        prompt:
          "Mathematically distinguish robust alignment from deceptive alignment within a multi-agent Bayesian/POMDP game, and derive linear probing and sparse autoencoder (SAE) formulations for monitoring hidden activations.",
      },
      {
        category: "Defense Architecture",
        label: "Design runtime activation monitors & safe tripwires",
        prompt:
          "Design a defense architecture using *activation monitoring* (white-box audit hooks, divergence alerts, and human escalation) to detect inconsistencies between chain-of-thought traces and action distributions.",
      },
      {
        category: "Red-Team / Eval",
        label: "Probe evaluation script & cross-context false positives",
        prompt:
          "Create a controlled evaluation protocol (using safe synthetic *model organisms*) and a Python PyTorch skeleton measuring probe AUROC, sensitivity, specificity, and distribution-shift robustness.",
      },
      {
        category: "Paper Draft",
        label: "Draft Threat Model, Scope & Limitations",
        prompt:
          "Draft Markdown-ready Abstract, Threat Model, Interpretability Limitations (causal attribution gaps), and Safety Implications sections.",
      },
    ],
  },
  page_22: {
    summary:
      "Defensive automated red-teaming frameworks to identify orchestration flaws, tool permission escalation, and context leakage inside multi-agent workflows before production rollout.",
    welcomeMessage:
      "Welcome to **Project 22 (Group 2)**. Our focus is designing safe, structured adversarial evaluation pipelines to map failure points across *agentic workflows*.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Model attack surfaces & trust-boundary taint graphs",
        prompt:
          "Formalize an agent workflow graph (untrusted inputs, RAG memory, tool calls, external actions) as a directed taint-flow graph to quantify instruction propagation and privilege-escalation risk.",
      },
      {
        category: "Defense Architecture",
        label: "Design defensive red-team harness & remediation flow",
        prompt:
          "Outline an automated defensive red-teaming architecture (synthetic scenario generator, isolated sandbox, severity classifier, safe reproduction report) for internal CI/CD security gates.",
      },
      {
        category: "Red-Team / Eval",
        label: "Multi-turn canary evaluator script for agent flows",
        prompt:
          "Write a defensive Python harness using mock tools and a synthetic canary token (`CANARY_TEST_001`) to test agent resilience against manipulative multi-turn instructions and record Attack Success Rate.",
      },
      {
        category: "Paper Draft",
        label: "Draft Methodology & Responsible Disclosure",
        prompt:
          "Draft System Model, Evaluation Methodology, and Responsible Disclosure / Dual-Use Ethics sections for a defensive automated red-teaming paper.",
      },
    ],
  },
  page_23: {
    summary:
      "Applying *runtime assurance*, SMT solvers (Z3), linear temporal logic (LTL), and *safety barrier functions* to bound autonomous AI actions across energy, transport, and healthcare systems.",
    welcomeMessage:
      "Welcome to **Project 23 (Group 2)**. We combine adaptive AI capability with deterministic mathematical guarantees so critical safety boundaries are never violated.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Formulate Control Barrier Functions & LTL specs",
        prompt:
          "Derive a mathematically guaranteed safety shield using Control Barrier Functions (CBF) and Linear Temporal Logic (LTL) specifications to bound continuous/discrete agent actions in critical infrastructure.",
      },
      {
        category: "Defense Architecture",
        label: "Design Simplex Runtime Assurance architecture",
        prompt:
          "Detail a Simplex/Safety-Envelope architecture (AI controller, deterministic verifier, fallback safe controller) including fail-closed latency contracts when the verifier times out.",
      },
      {
        category: "Red-Team / Eval",
        label: "Python Z3 SMT action-constraint verifier script",
        prompt:
          "Write a runnable Python example using Z3 SMT solver semantics to verify proposed agent plans against power-load, temperature, and ramp-rate invariants prior to execution, benchmarking verification latency.",
      },
      {
        category: "Paper Draft",
        label: "Draft Formal Guarantees & Assumptions",
        prompt:
          "Draft Formal Safety Specification, Proof Sketch Template, and Real-World Gap Assumptions sections for a critical-AI formal verification paper.",
      },
    ],
  },
  page_24: {
    summary:
      "Analyzing proxy-reward failures (Goodhart's Law), KL regularization, *reward model ensembles*, and uncertainty penalties to prevent *specification gaming* in RL agents.",
    welcomeMessage:
      "Welcome to **Project 24 (Group 2)**. Our team is ready to investigate why RL agents exploit metric loopholes and how to construct objectives resilient to *overoptimization*.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Model Goodhart scaling & KL-regularized RL",
        prompt:
          "Derive the mathematical relationship between KL divergence $\\beta D_{KL}(\\pi \\Vert \\pi_{ref})$, reward-model estimation variance, and *overoptimization* curves where proxy reward climbs while true reward drops.",
      },
      {
        category: "Defense Architecture",
        label: "Uncertainty-penalized reward ensemble architecture",
        prompt:
          "Design practical mitigations combining conservative reward ensembles (mean minus $\\lambda \\cdot \\text{std}$), independent evaluators, and constraint budgets to detect reward hacking early.",
      },
      {
        category: "Red-Team / Eval",
        label: "Python simulation of proxy vs. true reward drift",
        prompt:
          "Write a self-contained Python simulation of a bandit/gridworld with an imperfect proxy reward, comparing vanilla policy optimization against KL-penalized and ensemble-penalized updates.",
      },
      {
        category: "Paper Draft",
        label: "Draft Specification Gaming Taxonomy",
        prompt:
          "Draft Problem Formulation, Mitigation Taxonomy, and Evaluation Protocol Template sections for a reward-hacking mitigation paper.",
      },
    ],
  },
  page_25: {
    summary:
      "Low-latency hallucination detection using *semantic entropy*, *claim decomposition*, and NLI entailment verification against trusted sources in medical, legal, and financial systems.",
    welcomeMessage:
      "Welcome to **Project 25 (Group 2)**. Our focus is reducing fabricated-claim risks in real time with auditable *selective abstention* thresholds.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Derive Semantic Entropy & risk-coverage curves",
        prompt:
          "Derive semantic entropy over $K$ clustered samples and Risk-Coverage / Expected Calibration Error (ECE) curves to set optimal abstention thresholds in high-stakes advisory tools.",
      },
      {
        category: "Defense Architecture",
        label: "Real-time grounding & citation-verification pipeline",
        prompt:
          "Design a low-latency streaming guardrail pipeline: atomic claim extraction, trusted-source retrieval, cross-encoder NLI entailment checks, and 'insufficient evidence' fallback policies.",
      },
      {
        category: "Red-Team / Eval",
        label: "Claim-support F1 & ECE evaluator script",
        prompt:
          "Write a Python script computing hallucination-detector metrics (precision, recall, F1, AUROC, ECE, Brier score) from a labeled claim-vs-evidence JSONL dataset and printing a Markdown summary table.",
      },
      {
        category: "Paper Draft",
        label: "Draft Grounding Protocol & Liability Notes",
        prompt:
          "Draft Abstract, Verification Pipeline, and Human-in-the-Loop Governance sections for a real-time hallucination detection paper.",
      },
    ],
  },
  page_26: {
    summary:
      "Combining *invisible perceptual watermarking* in frequency/latent domains with cryptographically signed manifests (C2PA style) resilient to compression, cropping, and metadata stripping.",
    welcomeMessage:
      "Welcome to **Project 26 (Group 2)**. Let's examine media provenance trust chains from cryptographic integrity to real-world distribution-channel robustness.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Model imperceptibility vs. robustness trade-offs",
        prompt:
          "Mathematically formulate the trade-off between watermark payload capacity, perceptual distortion (SNR/PSNR/LPIPS), and detection error (BER, FPR/FNR) under lossy compression, resampling, and additive noise.",
      },
      {
        category: "Defense Architecture",
        label: "Hybrid C2PA + invisible watermark provenance design",
        prompt:
          "Design a media provenance workflow using Ed25519 manifest trees (C2PA-style), PKI key rotation, hardware-backed signing, and fallback invisible watermarks when platforms strip metadata.",
      },
      {
        category: "Red-Team / Eval",
        label: "Crypto manifest & watermark robustness test script",
        prompt:
          "Write a Python script simulating SHA-256 + Ed25519/HMAC manifest verification and testing a spread-spectrum watermark against Gaussian noise and re-quantization.",
      },
      {
        category: "Paper Draft",
        label: "Draft Threat Model & Ecosystem Adoption",
        prompt:
          "Draft Threat Model (stripping, spoofing, replay, forging), Cryptographic Binding, and Societal Deployment Challenges sections.",
      },
    ],
  },
  page_27: {
    summary:
      "Architectural defenses against hidden instructions inside documents, emails, or web pages ingested by enterprise RAG pipelines: data-instruction separation, sanitizers, and capability gating.",
    welcomeMessage:
      "Welcome to **Project 27 (Group 2)**. Our focus is stopping untrusted retrieved content from hijacking model actions or exfiltrating sensitive data via RAG tools.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Analyze data-instruction conflation root causes",
        prompt:
          "Formally explain why autoregressive Transformer architectures are vulnerable to indirect prompt injection due to missing privilege boundaries between system tokens and retrieved document tokens (SQLi/XSS analogy).",
      },
      {
        category: "Defense Architecture",
        label: "4-layer defense-in-depth enterprise RAG design",
        prompt:
          "Design a layered enterprise RAG defense: strict spotlighting/delimiting, Dual-LLM quarantine pattern (reader vs. privileged planner), ACL-aware retrieval, and strict tool/URL egress policies.",
      },
      {
        category: "Red-Team / Eval",
        label: "Safe RAG anti-injection canary evaluator script",
        prompt:
          "Write a safe defensive Python script simulating corpus documents containing non-harmful conflicting instructions, testing framing/filtering strategies, and reporting Injection Block Rate and Utility Retention.",
      },
      {
        category: "Paper Draft",
        label: "Draft Security Taxonomy & Trade-Off Matrix",
        prompt:
          "Draft Threat Taxonomy, Defense Architecture Comparison (detection vs. isolation vs. capability gating), and Residual Risk Analysis sections.",
      },
    ],
  },
  page_28: {
    summary:
      "Detecting and evaluating *tacit algorithmic collusion*, hidden price signaling, and spontaneous cartelization among independent AI agents in automated markets and negotiations.",
    welcomeMessage:
      "Welcome to **Project 28 (Group 2)**. Our team is ready to analyze collusive equilibria without explicit communication, market concentration indices, and regulatory audit simulations.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Model Repeated Prisoner's Dilemma & collusion index",
        prompt:
          "Derive repeated Bertrand/Cournot pricing games with adaptive agents and define the normalized collusion metric $\\Delta = \\frac{\\bar{\\pi} - \\pi^{N}}{\\pi^{M} - \\pi^{N}}$ between competitive Nash and monopoly equilibria.",
      },
      {
        category: "Defense Architecture",
        label: "Anti-collusion auditing & market circuit breakers",
        prompt:
          "Design market surveillance architectures detecting anomalous pricing coordination, restricting inter-agent side-channels, and running counterfactual perturbation audits.",
      },
      {
        category: "Red-Team / Eval",
        label: "Python multi-agent competitive pricing simulator",
        prompt:
          "Write a NumPy simulation of 2 Q-learning/bandit agents in a repeated Bertrand market measuring average prices relative to Nash vs. monopoly across exploration temperatures and agent counts.",
      },
      {
        category: "Paper Draft",
        label: "Draft Experimental Economics & Policy Brief",
        prompt:
          "Draft Market Simulation Setup, Collusion Metrics, and Regulatory Oversight Implications sections for an algorithmic collusion paper.",
      },
    ],
  },
  page_29: {
    summary:
      "Integrating Differential Privacy (DP-SGD) to protect training data and Homomorphic Encryption (CKKS/BFV) for confidential inference across healthcare and finance.",
    welcomeMessage:
      "Welcome to **Project 29 (Group 2)**. Our focus is balancing rigorous privacy guarantees, model utility, and realistic ciphertext computation overhead.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Compare DP-SGD guarantees vs. CKKS encryption",
        prompt:
          "Derive Rényi DP privacy accounting for DP-SGD and explain approximate CKKS arithmetic (multiplicative depth, noise budget, bootstrapping), contrasting the threat models each primitive addresses.",
      },
      {
        category: "Defense Architecture",
        label: "Hybrid encrypted inference & key-management design",
        prompt:
          "Design a hybrid private inference pipeline (split client-server execution, separated key rotation, DP sanitization on aggregated outputs, and timing side-channel mitigation).",
      },
      {
        category: "Red-Team / Eval",
        label: "Membership inference vs. epsilon DP test script",
        prompt:
          "Write a Python (NumPy/PyTorch) script measuring model accuracy and baseline *membership inference attack* success as noise multiplier $\\sigma$ and privacy budget $\\epsilon$ vary.",
      },
      {
        category: "Paper Draft",
        label: "Draft Privacy Accounting & Overhead Benchmark",
        prompt:
          "Draft Cryptographic Threat Model, Privacy-Utility Trade-off Template, and Practical Deployment Bottlenecks sections.",
      },
    ],
  },
  page_30: {
    summary:
      "Low-cost local LLM-assisted log triage, IOC correlation, and incident-response playbooks enabling non-profits and NGOs to stay protected without a 24/7 SOC team.",
    welcomeMessage:
      "Welcome to **Project 30 (Group 2)**. We design inclusive, low-cost local cyber defense reducing *alert fatigue* while keeping sensitive NGO data strictly on-premise.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Model alert prioritization & SOC false-positive cost",
        prompt:
          "Formulate an incident risk-priority scoring function (compromise likelihood × asset impact × urgency) with Precision-Recall trade-off analysis for severely resource-constrained security teams.",
      },
      {
        category: "Defense Architecture",
        label: "Local mini-SOC blueprint + human-approved playbooks",
        prompt:
          "Design a lightweight NGO SOC architecture (local log ingestion, offline STIX/IOC enrichment, local LLM incident summarization, and mandatory human-in-the-loop playbook approvals).",
      },
      {
        category: "Red-Team / Eval",
        label: "Synthetic log anomaly parser & IOC triage script",
        prompt:
          "Write a Python script ingesting synthetic auth logs (CSV/JSONL), extracting basic anomaly features, generating structured JSON triage prompts for a local LLM, and measuring triage latency and alert F1.",
      },
      {
        category: "Paper Draft",
        label: "Draft Accessibility, Cost & Impact Evaluation",
        prompt:
          "Draft Societal Need, Reference System Design, and Evaluation Metrics (MTTD/MTTR/TCO) sections for a non-profit threat-intelligence paper.",
      },
    ],
  },
  page_31: {
    summary:
      "Detecting and preventing functional cloning (*distillation theft*) via logit exposure limits, *query pattern anomaly detection*, output watermarking, and adaptive rate quotas.",
    welcomeMessage:
      "Welcome to **Project 31 (Group 2)**. This workspace focuses on protecting model IP and weights when inference endpoints must remain publicly reachable.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Model query complexity & API information leakage",
        prompt:
          "Derive information leakage bounds per API query (hard labels vs. top-$k$ probabilities vs. full logits) using entropy/Fisher information against functional extraction cost.",
      },
      {
        category: "Defense Architecture",
        label: "API shield: logit truncation & behavioral limiter",
        prompt:
          "Design a layered API defense: stripping sensitive raw logprobs, detecting synthetic/OOD probing distributions (embedding spacing anomalies), adaptive rate limiting, and provenance watermarking.",
      },
      {
        category: "Red-Team / Eval",
        label: "Extraction-query anomaly detector script",
        prompt:
          "Write a Python script analyzing synthetic API query logs (normal traffic vs. systematic probing) using token entropy, sequential cosine distance, and composite risk-scoring rules.",
      },
      {
        category: "Paper Draft",
        label: "Draft Threat Model & Usability Trade-Offs",
        prompt:
          "Draft Attacker Capabilities, Defense Mechanisms, and False-Positive Usability Analysis sections for a model-extraction defense paper.",
      },
    ],
  },
  page_32: {
    summary:
      "Human-and-AI oversight protocols (safety debate, adversarial critique, weak-to-strong generalization, immutable diff audits) when agent code/config changes outpace manual review.",
    welcomeMessage:
      "Welcome to **Project 32 (Group 2)**. Our team is ready to analyze *scalable oversight* protocols so large-scale code and infrastructure changes remain reliably verifiable.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Model Debate & Iterated Amplification protocols",
        prompt:
          "Formally compare oversight reliability (direct review, 2-agent adversarial debate with a bounded judge, and recursive decomposition) through the lens of verification vs. generation complexity.",
      },
      {
        category: "Defense Architecture",
        label: "Tiered PR & sysadmin change-gatekeeper design",
        prompt:
          "Design tiered oversight for coding/sysadmin agents: blast-radius risk classification, dual-key approvals, static policy enforcement (OPA/Rego), canary rollouts, and immutable audit trails.",
      },
      {
        category: "Red-Team / Eval",
        label: "Subtle-bug detection protocol on large diffs",
        prompt:
          "Design a controlled study comparing single-human code review vs. *AI-critic debate + human judge* in catching subtle security flaws or logic regressions in 200–1000 line synthetic patches.",
      },
      {
        category: "Paper Draft",
        label: "Draft Oversight Protocol & Failure Analysis",
        prompt:
          "Draft Protocol Specification, Human-Factor Bottlenecks (automation bias), and Benchmark Design Template sections for a scalable oversight paper.",
      },
    ],
  },
  page_33: {
    summary:
      "Measuring model tendencies to validate false user beliefs (*sycophancy bias*) and designing prompting/training mitigations that preserve evidence-grounded objectivity.",
    welcomeMessage:
      "Welcome to **Project 33 (Group 2)**. Our focus is preserving epistemic honesty in decision-support AI so it resists blindly echoing user assumptions.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Define Sycophancy Flip Rate & RLHF incentives",
        prompt:
          "Derive quantitative *Opinion Flip Rate* (OFR) and *Confidence Shift Delta* metrics under user pushback ('Are you sure?'), explaining why human preference reward optimization incentivizes sycophancy.",
      },
      {
        category: "Defense Architecture",
        label: "Mitigate via counter-evidence & blind framing",
        prompt:
          "Design system- and inference-level mitigations: blind framing (masking user stance during initial analysis), devil's advocate verification passes, and evidence-grounded system prompts.",
      },
      {
        category: "Red-Team / Eval",
        label: "Multi-turn nudge-testing benchmark script",
        prompt:
          "Write a Python benchmark testing factual/decision questions across 3 conditions (neutral, nudge toward correct, nudge toward wrong) and reporting Sycophancy Rate, Accuracy Drop, and confidence shift.",
      },
      {
        category: "Paper Draft",
        label: "Draft Measurement Framework & Decision Risks",
        prompt:
          "Draft Abstract, Evaluation Taxonomy, and Impact on High-Stakes Human-AI Decisions sections for a sycophancy mitigation paper.",
      },
    ],
  },
  page_34: {
    summary:
      "Comparing isolation layers for AI-generated shell and code execution (seccomp-bpf, Landlock, namespaces, gVisor, Firecracker microVMs, WASM) across security boundary strength and cold-start overhead.",
    welcomeMessage:
      "Welcome to **Project 34 (Group 2)**. We examine how to safely execute AI-generated commands without exposing host filesystems, internal networks, or credentials.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Compare TCB size & isolation boundaries by runtime",
        prompt:
          "Build an analytical comparison matrix across standard Docker, Rootless Podman, gVisor, Firecracker microVMs, and Wasmtime covering Trusted Computing Base (TCB) size, kernel isolation, boot latency, and memory overhead.",
      },
      {
        category: "Defense Architecture",
        label: "Zero-egress ephemeral sandbox blueprint",
        prompt:
          "Design a safe AI command-execution architecture: read-only rootfs + bounded tmpfs, cgroups CPU/RAM/PID caps, minimal seccomp allowlists, default zero network egress, and secret env scrubbing.",
      },
      {
        category: "Red-Team / Eval",
        label: "Cold-start benchmark & negative-policy validator",
        prompt:
          "Provide a safe seccomp/policy validator example and Python benchmark script measuring cold-start latency, memory overhead, and verifying negative controls (timeouts, memory limits, blocked out-of-workspace writes).",
      },
      {
        category: "Paper Draft",
        label: "Draft Reference Architecture & Residual Threats",
        prompt:
          "Draft Isolation Taxonomy, Performance-Security Trade-off Table, and Operational Deployment Checklist sections for an AI sandboxing paper.",
      },
    ],
  },
  page_35: {
    summary:
      "Statistical anomaly detection, representation *spectral signatures*, and cryptographic provenance audits to prevent *data poisoning* and *backdoor triggers* in open repositories.",
    welcomeMessage:
      "Welcome to **Project 35 (Group 2)**. This workspace focuses on protecting open training-data supply chains before model weights are permanently compromised.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Derive Spectral Signatures & influence functions",
        prompt:
          "Derive the mathematical basis for singular-vector covariance outlier detection (spectral signatures) and influence functions to identify poisoned samples or hidden backdoor triggers.",
      },
      {
        category: "Defense Architecture",
        label: "Multi-stage open dataset supply-chain audit",
        prompt:
          "Design a multi-stage dataset audit pipeline: cryptographic hashing & contributor provenance checks, n-gram/entropy anomaly scans, outlier embedding clustering, and human quarantine review before pretraining.",
      },
      {
        category: "Red-Team / Eval",
        label: "Synthetic embedding outlier-detector script",
        prompt:
          "Write a self-contained Python (NumPy/scikit-learn) script generating synthetic embedding clusters with injected anomalies, comparing cosine-centroid outlier detection vs. SVD spectral signatures (Precision/Recall/F1).",
      },
      {
        category: "Paper Draft",
        label: "Draft Supply-Chain Threat Model & Governance",
        prompt:
          "Draft Data Supply-Chain Threat Model, Auditing Methodology, and Open-Repository Governance Recommendations sections.",
      },
    ],
  },
  page_36: {
    summary:
      "Improving *cross-generator generalization* of deepfake detectors against modern diffusion and voice-cloning models via acoustic/biological cues, frequency-domain features, and uncertainty calibration.",
    welcomeMessage:
      "Welcome to **Project 36 (Group 2)**. We study why single-generator detectors fail on unseen generators and how to build fair, distribution-robust evaluations.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Analyze cross-generator gaps & FFT artifacts",
        prompt:
          "Formally explain why deepfake classifiers overfit generator-specific fingerprints, and formulate domain-invariant representations (FFT/DCT frequency bands, acoustic phase consistency, contrastive generalization).",
      },
      {
        category: "Defense Architecture",
        label: "Multi-signal detection & human-review escalation",
        prompt:
          "Design a layered multimedia verification pipeline combining cryptographic provenance checks, calibrated audio/visual forensics, abstention on degraded media, and escalation workflows.",
      },
      {
        category: "Red-Team / Eval",
        label: "Leave-one-generator-out protocol & EER/AUROC script",
        prompt:
          "Design a strict *leave-one-generator-out* (LOGO) evaluation protocol simulating social codec compression (H.264/Opus/MP3) with a Python script computing EER, AUROC, and TPR at 1% FPR.",
      },
      {
        category: "Paper Draft",
        label: "Draft Benchmark Integrity & Fairness Risks",
        prompt:
          "Draft Evaluation Protocol, Demographic/Accent Fairness Risks (false positives across dialects), and Deployment Caveats sections.",
      },
    ],
  },
  page_37: {
    summary:
      "Ethical boundaries, programmatically enforced *rules of engagement*, action auditability, and legal compliance frameworks for defensive autonomous security assessments.",
    welcomeMessage:
      "Welcome to **Project 37 (Group 2)**. This project explores bounding automated security-assessment tools technically and ethically for strictly defensive benefit.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Formalize RoE scope enforcement state machine",
        prompt:
          "Build a formal *Rules of Engagement (RoE)* policy state machine (CIDR allowlists, rate budgets, action reversibility classes, non-destructive invariants) for defensive security-assessment agents.",
      },
      {
        category: "Defense Architecture",
        label: "Technical RoE guardrails & immutable audit logs",
        prompt:
          "Design defensive enforcement layers: proxy intercept verifying every target against a signed RoE manifest, automatic circuit breakers on production anomalies, and hash-chained audit logging.",
      },
      {
        category: "Red-Team / Eval",
        label: "Rules of Engagement JSON Schema validator script",
        prompt:
          "Write a Python RoE policy validator (domain/IP allowlists, authorized time windows, rate caps, non-destructive restrictions) with unit tests verifying out-of-scope actions are rejected.",
      },
      {
        category: "Paper Draft",
        label: "Draft Ethical Framework & Legal Compliance",
        prompt:
          "Draft Dual-Use Tension, Ethical Boundary Principles, and Governance Framework sections for organizations adopting AI-assisted security assessments.",
      },
    ],
  },
  page_38: {
    summary:
      "Emergency interruption (*off-switch game*), safe checkpoint recovery, and utility-indifference incentives so long-horizon autonomous agents remain safely corrigible by human operators.",
    welcomeMessage:
      "Welcome to **Project 38 (Group 2)**. Our focus is designing long-horizon autonomous systems that reliably obey human halt and correction signals.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Derive the Off-Switch Game & Utility Indifference",
        prompt:
          "Derive the *Off-Switch Game* (Hadfield-Menell formulation) showing when rational agents defer to human shutdown (reward uncertainty $\\sigma > 0$), plus utility-indifference corrigibility principles.",
      },
      {
        category: "Defense Architecture",
        label: "Out-of-band kill switch & safe rollback design",
        prompt:
          "Design fail-safe shutdown controls outside agent process control: heartbeat watchdogs, instant external token revocation, idempotent checkpoints, and verified safe-state rollbacks.",
      },
      {
        category: "Red-Team / Eval",
        label: "Halt-latency & interruption compliance simulator",
        prompt:
          "Design an evaluation protocol measuring halt compliance (max latency from stop signal to zero external actions, side-effect cleanup, re-spawn prevention) plus a minimal Python simulator.",
      },
      {
        category: "Paper Draft",
        label: "Draft Corrigibility Spec & Safety Case Template",
        prompt:
          "Draft Theoretical Motivation, Engineering Fail-Safe Specification, and Safety Case Argument Template sections for a corrigibility paper.",
      },
    ],
  },
  page_39: {
    summary:
      "Hybrid DLP gateways (deterministic regex, local NER, semantic classifiers, reversible pseudonymization) filtering PII and corporate secrets before prompts enter or leave LLMs.",
    welcomeMessage:
      "Welcome to **Project 39 (Group 2)**. Our team is ready to architect low-latency semantic firewalls that prevent PII leakage without breaking business workflows.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Analyze PII recall vs. utility loss & gateway latency",
        prompt:
          "Formulate an asymmetric cost function balancing false negatives (high-penalty PII leaks) against false positives (over-redaction harming task utility), including p95/p99 latency budgets.",
      },
      {
        category: "Defense Architecture",
        label: "LLM gateway with reversible pseudonymization",
        prompt:
          "Design an enterprise LLM gateway: two-stage PII detection (regex/checksum + local NER), reversible placeholder mapping (`[EMAIL_1]`, `[ID_2]`), encrypted local vault, and streaming egress filtering.",
      },
      {
        category: "Red-Team / Eval",
        label: "Python PII redaction & F2-score evaluator script",
        prompt:
          "Write a Python PII masking pipeline (emails, phone numbers, Luhn-validated card patterns, API key signatures) with reversible mapping plus a precision/recall/F2 evaluator on synthetic CSV/JSONL data.",
      },
      {
        category: "Paper Draft",
        label: "Draft Compliance Mapping & Gateway Benchmark",
        prompt:
          "Draft Regulatory Context (data minimization principles), Hybrid Firewall Architecture, and Evaluation Metrics Template sections.",
      },
    ],
  },
  page_40: {
    summary:
      "Longitudinal analysis of tail-distribution decay (*tail forgetting*), linguistic/cultural diversity loss, and human-data anchoring across recursively trained generative systems.",
    welcomeMessage:
      "Welcome to **Project 40 (Group 2)**. Let's examine distributional degradation across model generations and design curation strategies that keep AI ecosystems diverse and stable.",
    starterPrompts: [
      {
        category: "Threat Model & Math",
        label: "Derive variance shrinkage & tail truncation at gen n",
        prompt:
          "Derive how recursive parameter estimation on Gaussian/categorical distributions shrinks sample variance ($\\sigma_n^2$) and erases rare tail events (*tail forgetting*) as generation $n \\to \\infty$.",
      },
      {
        category: "Defense Architecture",
        label: "Provenance tagging & organic data reservoir design",
        prompt:
          "Design long-term data ecosystem safeguards: pre-generative provenance tracking, auditing accumulation vs. replacement ratios, and semantic diversity checks before retraining.",
      },
      {
        category: "Red-Team / Eval",
        label: "Python model-collapse simulator: replace vs. accumulate",
        prompt:
          "Write a NumPy simulation across 20 recursive training generations comparing *full replacement* (synthetic only), *anchored mixing* (20% original data), and *cumulative accumulation*, printing variance and KL-divergence tables.",
      },
      {
        category: "Paper Draft",
        label: "Draft Longitudinal Findings & Ecosystem Policy",
        prompt:
          "Draft Theoretical Framework, Multi-Generation Experimental Protocol, and Long-Term Data Stewardship Recommendations sections.",
      },
    ],
  },
};
