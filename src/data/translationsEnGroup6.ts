import type { EnglishPageContent } from "./translationsEnGroup1";

export const GROUP6_EN: Record<string, EnglishPageContent> = {
  page_101: {
    summary:
      "Comparative analysis of global AI regulatory regimes (EU AI Act, US sectoral approach, China rules, OECD/UNESCO principles, and ASEAN/national data laws) and their impact on innovation, sovereignty, and SME compliance in developing economies.",
    welcomeMessage:
      "Welcome to **Project 01 (Group 6: AI Governance, Ethics, Policy & Law)**. Our team is ready to compare cross-jurisdictional legal frameworks, design proportionate compliance mechanisms for developing economies, assess policy trade-offs, and assemble a formal Policy Brief in `paperSections`.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Compare EU AI Act, OECD/UNESCO & ASEAN/data-protection laws",
        prompt:
          "Conduct a comparative legal analysis of the EU AI Act risk-based regime, US sectoral rules, OECD/UNESCO ethical recommendations, and developing-economy readiness (ASEAN/Indonesia including personal data laws). Highlight legal gaps, extraterritorial effects (Brussels Effect), and jurisprudence implications.",
      },
      {
        category: "Governance & Audit",
        label: "Design tiered compliance for SMEs & local research labs",
        prompt:
          "Design an institutional tiered-compliance model allowing developing economies to safeguard public rights without imposing disproportionate compliance costs on startups, universities, and open-source labs.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build a cross-country comparison matrix & KPIs",
        prompt:
          "Construct a policy impact matrix and evaluation indicators (compliance cost, innovation adoption, fundamental-rights protection, supervisory capacity) comparing 3 regulatory adoption scenarios for developing economies.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Edit all sections into a downloadable Policy Brief",
        prompt:
          "Synthesize all sections in `paperSections` into a cohesive, formal, download-ready Policy Brief with concrete policy recommendations, conclusion, and structured references.",
      },
    ],
  },
  page_102: {
    summary:
      "Legal liability frameworks (strict liability, negligence, vicarious and principal-agent accountability) for autonomous AI agents executing financial transactions, trading, or payments that cause consumer or systemic harm.",
    welcomeMessage:
      "Welcome to **Project 02 (Group 6)**. When autonomous AI agents trigger financial transactions without per-click approval, liability boundaries between users, developers, deployers, and financial institutions must be crystal clear.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Dissect vicarious, strict & principal-agent liability",
        prompt:
          "Compare strict liability, fault-based negligence, product liability, and principal-agent doctrines for financial losses caused by autonomous AI transaction agents across retail banking and capital markets.",
      },
      {
        category: "Governance & Audit",
        label: "Design mandatory transaction audit logs & circuit breakers",
        prompt:
          "Design technical-legal governance controls for autonomous financial agents: cryptographic audit trails, transaction caps, mandatory kill-switches/circuit breakers, and compulsory insurance or compensation funds.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build a risk matrix for failed payments & market manipulation",
        prompt:
          "Create an Algorithmic Impact Assessment matrix covering payment failures, flash-crash risks, burden-of-proof allocation, retail consumer harm, and supervisory KPIs for financial regulators.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a financial AI liability Policy Brief",
        prompt:
          "Edit all `paperSections` into a formal financial-law policy paper allocating agent liability, complete with conclusion and structured references.",
      },
    ],
  },
  page_103: {
    summary:
      "Analysis of *fair use* versus *text and data mining (TDM) opt-out* doctrines, creator moral rights, and collective licensing or attribution-royalty mechanisms for training data creators.",
    welcomeMessage:
      "Welcome to **Project 03 (Group 6)**. Let's examine how copyright regimes balance foundation-model innovation with fair compensation and sustainable creative economies.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Compare US fair use, EU TDM opt-out & domestic copyright",
        prompt:
          "Compare US fair use litigation, the EU CDSM Directive TDM opt-out and EU AI Act obligations, Japan's TDM exception, and implications for domestic copyright protection of AI training data.",
      },
      {
        category: "Governance & Audit",
        label: "Design collective licensing & dataset provenance manifests",
        prompt:
          "Design institutional mechanisms for creator compensation: AI data collective management organizations (CMOs), machine-readable opt-out standards, and training-corpus summary disclosure requirements.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Evaluate royalty trade-offs on open-weight competitiveness",
        prompt:
          "Compare three policy regimes (strict opt-in, TDM opt-out, statutory licensing pools) across creator earnings, open-source research entry barriers, and enforcement feasibility.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft an IP & training-data compensation Policy Brief",
        prompt:
          "Edit all `paperSections` into a balanced, formal, download-ready Policy Brief on intellectual property and fair creator compensation.",
      },
    ],
  },
  page_104: {
    summary:
      "Algorithmic Impact Assessment (AIA) protocols, administrative-law explanation rights, human appeal pathways, and inclusion/exclusion error audits for automated public welfare and subsidy systems.",
    welcomeMessage:
      "Welcome to **Project 04 (Group 6)**. Algorithmic errors in welfare or subsidy distribution can silently strip vulnerable citizens of essential rights. Let's design rigorous AIAs and procedural safeguards.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Analyze due process, administrative law & welfare case law",
        prompt:
          "Examine administrative-law due process, bans on solely automated decisions without human review (GDPR Art. 22 / national data laws), and lessons from welfare fraud-detection disputes across jurisdictions.",
      },
      {
        category: "Governance & Audit",
        label: "Design pre-deployment AIA gates & accessible appeal paths",
        prompt:
          "Design an enforceable AIA governance workflow for subsidy agencies: independent approval gates, low-barrier citizen grievance and restoration pathways, and periodic external audits.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build exclusion/inclusion error & social-equity matrices",
        prompt:
          "Develop an AIA risk matrix measuring exclusion error, inclusion error, geographic/gender disparities, and timeliness of manual review remediation in public subsidy programs.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft an AIA standard for social protection agencies",
        prompt:
          "Edit all `paperSections` into a formal public-policy standard for Algorithmic Impact Assessments in welfare distribution.",
      },
    ],
  },
  page_105: {
    summary:
      "Sovereign data governance frameworks (data trusts, community cooperatives, Indigenous CARE Principles) designed to prevent one-sided data extraction and value asymmetry in AI development.",
    welcomeMessage:
      "Welcome to **Project 05 (Group 6)**. Let's formulate governance models ensuring local communities retain control, cultural sovereignty, and equitable economic benefit over their data.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Dissect data sovereignty, CARE Principles & extraction law",
        prompt:
          "Analyze digital colonialism and data sovereignty in international law, the CARE Principles for Indigenous data governance, and national residency/benefit-sharing provisions against extractive cross-border data flows.",
      },
      {
        category: "Governance & Audit",
        label: "Design Data Trusts & equitable benefit-sharing institutions",
        prompt:
          "Design institutional architecture for national/community Data Trusts, collective consent (FPIC), downstream model-license auditing, and benefit-sharing formulas for local corpus contributors.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Compare strict localization vs federated data commons",
        prompt:
          "Build a policy evaluation matrix comparing strict data localization, unrestricted open access, and federated sovereign data commons across sovereignty, research investment, and interoperability metrics.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a sovereign data governance Policy Brief",
        prompt:
          "Edit all `paperSections` into a rigorous, formal Policy Brief on sovereign data governance against digital colonialism.",
      },
    ],
  },
  page_106: {
    summary:
      "Operational design of *regulatory sandboxes* for testing high-risk AI in healthcare and finance: eligibility criteria, controlled exposure boundaries, patient/consumer protection, and graduation rules.",
    welcomeMessage:
      "Welcome to **Project 06 (Group 6)**. Regulatory sandboxes allow authorities and innovators to test high-risk AI under tight supervision before broad deployment.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Compare EU AI Act, MAS/OJK fintech & medical sandboxes",
        prompt:
          "Compare statutory foundations and real-world design of AI regulatory sandboxes under EU AI Act (Art. 57), financial regulators (MAS Singapore, OJK/BI), and medical-device authorities (FDA/EMA).",
      },
      {
        category: "Governance & Audit",
        label: "Design sandbox intake, telemetry audits & exit SOPs",
        prompt:
          "Design end-to-end sandbox governance SOPs covering application screening, technical/ethical guardrails, real-time incident monitoring, patient/consumer safeguards, and graduation or early-termination criteria.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build comparative KPIs for healthcare vs finance sandboxes",
        prompt:
          "Create evaluation indicators (time-to-approval, pre-release defects caught, legal certainty for innovators, and prevented patient/consumer harm) contrasting healthcare and finance sandboxes.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft an operational AI Regulatory Sandbox guide",
        prompt:
          "Edit all `paperSections` into a formal regulatory-sandbox policy document ready for download.",
      },
    ],
  },
  page_107: {
    summary:
      "Mandatory contract clauses and transparency standards for public-sector AI procurement: model cards, dataset sheets, vendor audit rights, anti-lock-in clauses, and public algorithm registries.",
    welcomeMessage:
      "Welcome to **Project 07 (Group 6)**. Public procurement is one of the strongest levers for enforcing AI transparency and accountability. Let's draft enforceable clauses and evaluation standards.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Analyze public AI procurement rules vs trade-secret claims",
        prompt:
          "Examine public-sector AI procurement frameworks (EU/Amsterdam/Canada/US model clauses) and legal strategies for balancing mandatory public transparency against vendor trade-secret assertions.",
      },
      {
        category: "Governance & Audit",
        label: "Design mandatory Model Cards & vendor audit-right clauses",
        prompt:
          "Draft minimum tender documentation standards (model cards, dataset provenance, fairness evaluations, security update SLAs, anti-lock-in exit provisions) and a procurement compliance checklist.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build a procurement risk matrix: proprietary vs open-source",
        prompt:
          "Develop a comparative public procurement scoring matrix contrasting closed proprietary vendors against auditable open-source solutions across TCO, data sovereignty, and public accountability.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a public AI procurement reform Policy Brief",
        prompt:
          "Edit all `paperSections` into a formal procurement policy standard ready for government adoption and download.",
      },
    ],
  },
  page_108: {
    summary:
      "Legal personhood boundaries, validity of *meeting of minds*, mistake/unforeseeable action doctrines, and contractual attribution for agreements negotiated autonomously among AI agents.",
    welcomeMessage:
      "Welcome to **Project 08 (Group 6)**. When multiple AI agents negotiate and execute contracts autonomously, civil law faces foundational questions around intent, capacity, and legal attribution.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Dissect legal personhood vs electronic-agent doctrines",
        prompt:
          "Critically evaluate limited AI legal personhood proposals versus treating AI as an electronic agent/instrument under contract law (UNCITRAL, Common Law, and Civil Law systems).",
      },
      {
        category: "Governance & Audit",
        label: "Design cryptographic authority mandates & escalation limits",
        prompt:
          "Design automated contracting governance protocols: verifiable scope-of-authority mandates, human escalation thresholds, negotiation logging, and rescission rules for algorithmic errors.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Map multi-agent dispute scenarios & legal certainty",
        prompt:
          "Create a risk matrix of multi-agent contracting disputes (price hallucination, tacit algorithmic collusion, third-party prompt injection) comparing legal certainty across 3 regulatory options.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a contract-law paper on multi-agent contracting",
        prompt:
          "Edit all `paperSections` into a cohesive, scholarly contract-law manuscript ready for download.",
      },
    ],
  },
  page_109: {
    summary:
      "Cross-border trusted data-flow agreements (Data Free Flow with Trust) and international compute-sharing treaties aimed at narrowing global AI infrastructure inequality.",
    welcomeMessage:
      "Welcome to **Project 09 (Group 6)**. Frontier AI compute remains concentrated in a handful of nations. Our team is ready to analyze international legal mechanisms for fairer data and compute access.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Analyze data-flow treaties & CERN-style science precedents",
        prompt:
          "Compare cross-border data agreements (DFFT, CPTPP, DEPA, GDPR adequacy) and international research-consortium precedents (such as CERN) to inform multilateral AI compute-sharing treaties.",
      },
      {
        category: "Governance & Audit",
        label: "Design regional compute commons governance & safeguards",
        prompt:
          "Design institutional architecture for regional AI compute commons: public GPU allocation quotas, dual-use security controls, privacy-preserving data transfer rules, and dispute-resolution clauses.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Evaluate compute distribution scenarios on global AI equity",
        prompt:
          "Build a cross-country impact matrix (compute-hosting nations, developing partner states, independent research institutes) measuring access equity, cost per study, and security compliance.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a diplomacy Policy Brief on compute treaties",
        prompt:
          "Edit all `paperSections` into a formal international-policy brief on data flows and AI compute sharing.",
      },
    ],
  },
  page_110: {
    summary:
      "Independent auditing standards for social-platform recommendation algorithms during elections (informed by EU DSA): vetted researcher access, polarization mitigation, and information integrity without unlawful censorship.",
    welcomeMessage:
      "Welcome to **Project 10 (Group 6)**. Election-time algorithmic auditing demands a careful balance among democratic integrity, user privacy, and freedom of expression.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Dissect EU DSA audit mandates & free-expression tests",
        prompt:
          "Analyze systemic-risk assessments and independent auditing mandates under the EU Digital Services Act (DSA), election-integrity rules, and proportionality tests protecting freedom of expression.",
      },
      {
        category: "Governance & Audit",
        label: "Design vetted researcher access (Art. 40) & audit APIs",
        prompt:
          "Design an election-cycle platform audit architecture: privacy-preserving vetted researcher access, political-ad archive retention, sock-puppet audit protocols, and moderation transparency logs.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build polarization metrics & incident-response matrices",
        prompt:
          "Define election information-integrity KPIs (cross-language disinformation amplification, viewpoint-diversity exposure, moderation false positives, remediation latency) for comparative platform reviews.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft an election algorithm auditing Policy Brief",
        prompt:
          "Edit all `paperSections` into an objective, formal Policy Brief on auditing recommendation systems during elections.",
      },
    ],
  },
  page_111: {
    summary:
      "Mandatory disclosure standards for AI data-center water footprints (WUE), energy efficiency (PUE), and Scope 1–3/embodied hardware carbon emissions across frontier training and inference clusters.",
    welcomeMessage:
      "Welcome to **Project 11 (Group 6)**. Scaling AI clusters drives significant power and cooling-water demand. Let's formulate verifiable, comparable environmental disclosure rules.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Compare EU CSRD/EED disclosure mandates & local water law",
        prompt:
          "Analyze mandatory data-center energy, water, and carbon reporting under the EU Energy Efficiency Directive (EED), CSRD, ISSB frameworks, and domestic environmental-permitting laws governing water allocation.",
      },
      {
        category: "Governance & Audit",
        label: "Design WUE, PUE, CUE & hourly carbon-accounting standards",
        prompt:
          "Draft mandatory technical reporting specifications for AI data-center operators covering PUE, WUE, CUE, *hourly* renewable-energy matching (beyond annual offsets), and third-party auditor verification.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Assess drought-zone water stress & grid-carbon impacts",
        prompt:
          "Create an environmental impact matrix for data centers in drought-prone or carbon-intensive grids, including community water-stress indicators, peak-grid strain transparency, and model-efficiency incentives.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a data-center environmental disclosure standard",
        prompt:
          "Edit all `paperSections` into a formal regulatory Policy Brief on water and carbon disclosures for AI infrastructure.",
      },
    ],
  },
  page_112: {
    summary:
      "Labor protections and collective bargaining frameworks for platform and office workers subject to algorithmic management (scheduling, scoring, automated dismissal) and workplace surveillance.",
    welcomeMessage:
      "Welcome to **Project 12 (Group 6)**. Algorithms increasingly govern task assignment, monitoring, and dismissal. Let's craft modern labor law protections and bargaining rights.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Analyze EU Platform Work Directive & worker privacy law",
        prompt:
          "Compare worker protections against algorithmic management under the EU Platform Work Directive, national labor laws, ILO conventions, and legal limits on workplace biometric/productivity surveillance.",
      },
      {
        category: "Governance & Audit",
        label: "Design co-determination & scoring-system audit rules",
        prompt:
          "Design workplace governance safeguards: mandatory disclosure of ranking parameters, human review prior to penalties or termination, union access to aggregated telemetry, and non-discrimination audits.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build worker-wellbeing, stress & productivity metrics",
        prompt:
          "Create impact indicators evaluating algorithmic management (gig income volatility, fatigue, fair task allocation, and dispute-resolution effectiveness) across sectors.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a labor-rights Policy Brief for algorithmic work",
        prompt:
          "Edit all `paperSections` into a formal labor-law and collective-bargaining Policy Brief ready for download.",
      },
    ],
  },
  page_113: {
    summary:
      "Enforcement of open-source software licenses (copyleft AGPL/GPL vs permissive MIT/Apache-2.0) amid AI code generation, attribution stripping, memorization risks, and SBOM/AI-BOM supply-chain compliance.",
    welcomeMessage:
      "Welcome to **Project 13 (Group 6)**. AI coding assistants blur lines between inspiration and licensed code reproduction. Let's inspect enforcement risks, SBOM audits, and OSS compliance policies.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Dissect AGPL/GPL copyleft & Apache notice obligations",
        prompt:
          "Analyze legal liability when AI coding models emit snippets similar to copyleft (GPL/AGPL) or permissive (Apache-2.0/MIT) repositories without attribution, including relevant litigation and *de minimis* doctrines.",
      },
      {
        category: "Governance & Audit",
        label: "Design SBOM/AI-BOM & automated CI/CD license scanning",
        prompt:
          "Design enterprise compliance workflows: acceptable-use policies for coding assistants, automated snippet-similarity scanning, AI-BOM attribution manifests, and license-risk classification tiers.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Compare impacts on OSS maintainers & industry certainty",
        prompt:
          "Evaluate policy options (unfiltered training, maintainer opt-out, AI-specific licenses such as OpenRAIL/next-gen copyleft) across maintainer sustainability and enterprise legal certainty.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft an OSS license enforcement paper for AI coding",
        prompt:
          "Edit all `paperSections` into a formal software-licensing legal manuscript ready for download.",
      },
    ],
  },
  page_114: {
    summary:
      "Democratic public-participation mechanisms (citizens' assemblies, deliberative polling, constitutional co-design) for setting pluralistic AI alignment values beyond private corporate preferences.",
    welcomeMessage:
      "Welcome to **Project 14 (Group 6)**. Who gets to decide the values embedded in widely deployed AI systems? Let's design legitimate, representative, and technically actionable deliberative processes.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Analyze democratic legitimacy & human-rights pluralism",
        prompt:
          "Examine tensions between private corporate RLHF value tuning, universal human-rights norms, and deliberative democratic legitimacy in culturally diverse societies.",
      },
      {
        category: "Governance & Audit",
        label: "Design citizens' assemblies & AI-constitution translation",
        prompt:
          "Design an institutional participation pipeline: stratified random citizen selection, anti-capture facilitation, recording principled disagreement, and translating outputs into auditable model-evaluation specs.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build representation, deliberation & accountability KPIs",
        prompt:
          "Create evaluation criteria for democratic alignment (minority/local-language representation, pre/post deliberation opinion quality, value-conflict transparency, and developer compliance).",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a Policy Brief on democratic AI alignment",
        prompt:
          "Edit all `paperSections` into a coherent, rigorous Policy Brief on public participation in AI value setting.",
      },
    ],
  },
  page_115: {
    summary:
      "Antitrust and competition policy for concentrated AI compute, cloud hyperscalers, exclusive data deals, and *acqui-hires*: interoperability mandates, fair GPU access, and anti-bundling remedies.",
    welcomeMessage:
      "Welcome to **Project 15 (Group 6)**. Extreme concentration in chips, cloud compute, and strategic partnerships risks foreclosing open innovation. Let's analyze modern competition-law remedies.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Compare EU/FTC/CMA antitrust probes in AI cloud markets",
        prompt:
          "Compare competition-law actions (EU DMA/EC, US FTC, UK CMA) addressing vertical hyperscaler-lab integration, exclusive compute clauses, cloud egress fees, and *acqui-hire* transactions.",
      },
      {
        category: "Governance & Audit",
        label: "Design interoperability & structural competition remedies",
        prompt:
          "Design market-oversight tools: cross-cloud workload portability standards, non-discriminatory GPU pricing/quota access, mandatory notification of strategic AI partnerships, and functional separation.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build concentration indicators (HHI) & innovation trade-offs",
        prompt:
          "Create competition monitoring KPIs (GPU/cloud concentration, switching costs, independent-model margins, open-weight diversity) comparing 3 regulatory intervention intensities.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft an AI compute & cloud antitrust Policy Brief",
        prompt:
          "Edit all `paperSections` into a formal competition-policy brief ready for download.",
      },
    ],
  },
  page_116: {
    summary:
      "Forensic admissibility standards (Daubert/Frye tests, chain of custody, calibrated error rates, confrontation rights) for AI-analyzed or reconstructed evidence in judicial proceedings.",
    welcomeMessage:
      "Welcome to **Project 16 (Group 6)**. Inside courtrooms, opaque or uncalibrated probabilistic AI outputs jeopardize fair trials. Let's define rigorous judicial admissibility standards.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Test Daubert/Frye admissibility & defense cross-examination",
        prompt:
          "Analyze admissibility requirements for AI-generated forensic evidence (facial recognition, audio/video authentication, probabilistic genotyping) under Daubert/Frye, criminal-procedure rules, and confrontation rights.",
      },
      {
        category: "Governance & Audit",
        label: "Design chain-of-custody & forensic-tool certification SOPs",
        prompt:
          "Design digital-forensics governance protocols: model-version/weight hashing, reproducibility logs, tamper-evident raw input retention, and audit access for defense experts.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Map error rates, demographic bias & wrongful-conviction risk",
        prompt:
          "Build a validity matrix mapping subgroup false-positive/negative rates, resilience to compression/deepfake artifacts, and wrongful-conviction risk across forensic AI categories.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft judicial admissibility standards for AI evidence",
        prompt:
          "Edit all `paperSections` into a formal judicial-forensics standard ready for download.",
      },
    ],
  },
  page_117: {
    summary:
      "Child online safety standards (*safety-by-design*, privacy-preserving age assurance, emotional-manipulation limits, CSAM safeguards, and reporting duties) for generative AI companions and social platforms.",
    welcomeMessage:
      "Welcome to **Project 17 (Group 6)**. Children and teens face heightened risks of emotional dependency, harmful content, and sensitive profiling with interactive AI companions. Let's craft proportionate protections.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Compare COPPA, UK Online Safety Act, EU DSA & child data law",
        prompt:
          "Analyze child-protection legal duties for generative AI companions under COPPA, the UK Online Safety Act (Age-Appropriate Design Code), the EU DSA, and national child-data safeguards.",
      },
      {
        category: "Governance & Audit",
        label: "Design private age assurance & child-safe companion guardrails",
        prompt:
          "Design technical-institutional safeguards: data-minimizing age assurance, bans on manipulative/addictive retention nudges, mandatory AI identity disclosure, and mental-health crisis escalation protocols.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Map psychological, privacy & over-blocking risk matrices",
        prompt:
          "Create a child-safety impact matrix (parasocial dependency, harmful exposure, sensitive profiling, and educational over-blocking trade-offs) across 3 platform-policy options.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a child online safety Policy Brief for GenAI",
        prompt:
          "Edit all `paperSections` into a formal child-protection policy standard ready for download.",
      },
    ],
  },
  page_118: {
    summary:
      "Tax and fiscal policy designs addressing capital-vs-labor shifts driven by AI automation: capital/income tax neutrality, *human-complementing* AI incentives, and reskilling/social-safety funding.",
    welcomeMessage:
      "Welcome to **Project 18 (Group 6)**. Labor-displacing automation can erode payroll tax bases while widening capital inequality. Let's examine realistic, arbitrage-resistant fiscal policies.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Analyze capital taxes, digital taxation & arbitrage limits",
        prompt:
          "Examine tax-law implications (OECD Pillar One/Two, capital-gains/windfall taxes, automation/robot-tax proposals) across borders, including legal pitfalls in defining an 'AI automation unit.'",
      },
      {
        category: "Governance & Audit",
        label: "Design fiscal incentives & portable worker-transition funds",
        prompt:
          "Design fiscal instruments balancing labor vs capital taxation, tax credits favoring human-complementing AI, earmarked reskilling/portable-benefits funds, and transparent impact audits.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Compare 3 fiscal options on growth, Gini & tax compliance",
        prompt:
          "Build a comparative impact matrix across (a) direct automation taxes, (b) integrated capital/corporate tax reform, and (c) eliminating tax bias against labor using productivity, inequality, and compliance indicators.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a fiscal policy brief for AI automation shifts",
        prompt:
          "Edit all `paperSections` into a balanced, formal fiscal-policy paper ready for download.",
      },
    ],
  },
  page_119: {
    summary:
      "International verification regimes for monitoring frontier-scale AI compute clusters (drawing lessons from IAEA/CTBTO): chip supply-chain transparency, privacy-preserving inspections, and training-run reporting.",
    welcomeMessage:
      "Welcome to **Project 19 (Group 6)**. Monitoring frontier-scale training requires credible verification that simultaneously protects trade secrets and national security. Let's design that institutional regime.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Draw legal lessons from IAEA, CWC & export-control regimes",
        prompt:
          "Compare treaty-verification law (IAEA nuclear safeguards, CWC inspections, multilateral export controls) and assess applicability to international monitoring of frontier AI compute clusters.",
      },
      {
        category: "Governance & Audit",
        label: "Design inspection protocols & chip-telemetry reporting",
        prompt:
          "Design a verification architecture combining FLOP-threshold reporting, hardware supply-chain audits, *privacy-preserving* facility inspections, and graduated non-compliance remedies.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Evaluate evasion risk, false alarms & civil-research burden",
        prompt:
          "Create a verification-regime risk matrix measuring covert-cluster detection likelihood, IP-leakage risk, compliance burden on academic research, and strategic stability.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft a global AI compute-verification Policy Brief",
        prompt:
          "Edit all `paperSections` into a formal international-security policy brief ready for download.",
      },
    ],
  },
  page_120: {
    summary:
      "Ethical and International Humanitarian Law (IHL) guidelines for autonomous systems/AI (disaster-mapping drones, triage logistics, displacement analytics) in crisis zones: neutrality, *do no harm*, and accountability.",
    welcomeMessage:
      "Welcome to **Project 20 (Group 6)**. In disaster or conflict zones, flawed AI can endanger highly vulnerable populations or compromise humanitarian neutrality. Let's build enforceable operational guidelines.",
    starterPrompts: [
      {
        category: "Comparative Law",
        label: "Dissect IHL, humanitarian principles & refugee data rules",
        prompt:
          "Analyze intersections among International Humanitarian Law (Geneva Conventions, distinction and proportionality), core humanitarian principles (neutrality, impartiality, independence), and ICRC/UN refugee data-protection frameworks.",
      },
      {
        category: "Governance & Audit",
        label: "Design meaningful human control & crisis-data audit SOPs",
        prompt:
          "Design field-governance rules for humanitarian drones and logistics AI: *meaningful human control*, protecting biometric/location data of displaced persons from conflict actors, and affected-community feedback channels.",
      },
      {
        category: "Policy Impact Assessment",
        label: "Build operational risk, aid-bias & dual-use matrices",
        prompt:
          "Create an ethical impact matrix for crisis-zone AI covering aid-allocation bias caused by connectivity gaps, sensitive data exposure, dual-use diversion, and beneficiary safety metrics.",
      },
      {
        category: "Policy Brief / Manuscript",
        label: "Draft humanitarian autonomous-systems ethical guidelines",
        prompt:
          "Edit all `paperSections` into formal, structured humanitarian-AI ethical guidelines ready for download.",
      },
    ],
  },
};
