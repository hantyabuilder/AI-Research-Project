import type { EnglishPageContent } from "./translationsEnGroup1";

export const GROUP4_EN: Record<string, EnglishPageContent> = {
  page_61: {
    summary:
      "Offline-first clinical triage decision support grounded in curated open guidelines and compact local LLMs to help primary-care workers flag danger signs safely without replacing clinicians.",
    welcomeMessage:
      "Welcome to **Project 01 (Group 4: AI for Healthcare, Public Health & Biotechnology)**. Our focus is safe escalation of urgent cases, explicit guideline grounding, and *offline-first* reliability in remote clinics.",
    starterPrompts: [
      {
        category: "Biomedical Modeling",
        label: "Map danger-sign rules & false-negative clinical costs",
        prompt:
          "Formulate a risk-stratified triage hierarchy based on vital signs and clinical red flags, and explain why *under-triage* (false negatives) carries far higher clinical harm than *over-triage* in primary care.",
      },
      {
        category: "Clinical/FHIR Architecture",
        label: "Design offline guideline RAG & deterministic safety rules",
        prompt:
          "Design an offline-first stack combining a quantized local model, curated clinical guideline RAG with explicit citations, deterministic red-flag rules, and minimal FHIR JSON output.",
      },
      {
        category: "Clinical Validation",
        label: "Draft synthetic vignette audits & subgroup safety checks",
        prompt:
          "Create a physician-graded synthetic vignette evaluation measuring urgent-escalation sensitivity, uncertainty calibration, age/pregnancy/comorbidity bias, and clinician decision time.",
      },
      {
        category: "Paper Draft",
        label: "Draft Clinical Safety & Human-in-the-Loop sections",
        prompt:
          "Draft Markdown-ready Abstract, Problem Formulation, Safety Guardrails (non-autonomous triage), and TRIPOD-AI/DECIDE-AI Limitations.",
      },
    ],
  },
  page_62: {
    summary:
      "Forecasting infectious disease surges by fusing aggregate case counts, weather/humidity drivers, anonymized mobility, and *wastewater surveillance* with calibrated uncertainty intervals.",
    welcomeMessage:
      "Welcome to **Project 02 (Group 4)**. Let's examine *reporting delays*, vector seasonality, and honest uncertainty communication for public-health decision makers.",
    starterPrompts: [
      {
        category: "Epidemiological Modeling",
        label: "Formulate spatiotemporal SEIR & reporting-delay nowcasting",
        prompt:
          "Derive a hybrid SEIR compartmental model with weather-dependent $R_t$ dynamics plus a *nowcasting* correction for reporting lags in vector-borne outbreak surveillance.",
      },
      {
        category: "Data & Privacy Stack",
        label: "Design aggregate case & wastewater ingestion pipelines",
        prompt:
          "Design a modular Python pipeline merging weekly anonymized case counts, gridded weather, and wastewater pathogen signals with input anomaly checks and quantile forecast outputs.",
      },
      {
        category: "Clinical Validation",
        label: "Plan rolling-origin forecast checks & WIS/CRPS scores",
        prompt:
          "Draft a rolling-origin retrospective protocol across outbreak seasons comparing the hybrid model against seasonal/ARIMA baselines using Weighted Interval Score (WIS), 90% coverage, and peak timing.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Uncertainty & Policy Brief",
        prompt:
          "Draft Abstract, Forecasting Methodology, Reporting Bias Caveats, and Public Communication Guidance for health agencies.",
      },
    ],
  },
  page_63: {
    summary:
      "Diabetic retinopathy screening with low-cost smartphone fundus adapters and lightweight vision models featuring automated image-quality gates and cross-device calibration.",
    welcomeMessage:
      "Welcome to **Project 03 (Group 4)**. Mobile eye screening faces blur, glare, and camera variance. Let's focus on reliable quality gating and timely specialist referral.",
    starterPrompts: [
      {
        category: "Biomedical Modeling",
        label: "Link retinal lesions to referable DR grading shifts",
        prompt:
          "Explain key diabetic retinopathy lesions (microaneurysms, hemorrhages, exudates) and *domain shifts* from optical quality and fundus pigmentation when transferring hospital models to low-cost smartphone cameras.",
      },
      {
        category: "Edge Vision Stack",
        label: "Design two-stage quality gates & offline INT8 ONNX",
        prompt:
          "Design a two-stage offline pipeline (blur/illumination quality gate prompting immediate recapture + INT8 referable-DR classifier) with a Python latency and *temperature scaling* calibration script.",
      },
      {
        category: "Clinical Validation",
        label: "Plan multi-center STARD-AI & subgroup fairness audits",
        prompt:
          "Draft an external validation protocol across cameras and populations following STARD-AI: report referable-DR sensitivity/specificity, *ungradable rate*, and demographic subgroup fairness.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Quality Gate & Clinical Workflow",
        prompt:
          "Draft Abstract, Two-Stage Screening Architecture, External Validation Template, and Regulatory/Referral Caveats.",
      },
    ],
  },
  page_64: {
    summary:
      "Training clinical risk models across hospital networks using federated learning and HL7/FHIR/OMOP interoperability without moving raw patient records out of origin facilities.",
    welcomeMessage:
      "Welcome to **Project 04 (Group 4)**. Coding heterogeneity, facility scale gaps, and strict privacy obligations complicate multi-hospital research. Let's architect compliant federation.",
    starterPrompts: [
      {
        category: "Biomedical Modeling",
        label: "Model prevalence shifts & cross-hospital coding variance",
        prompt:
          "Formally analyze how *non-IID* clinical data (disease prevalence shifts, lab assay differences, ICD-10 coding habits across hospitals) affects federated convergence and risk calibration.",
      },
      {
        category: "FHIR & FL Stack",
        label: "Design OMOP/FHIR mapping + DP-aware aggregation",
        prompt:
          "Design a hospital-node architecture using OMOP CDM/FHIR harmonization, automated de-identification, and a synthetic Python federated averaging simulation with clipping and differential privacy budgets.",
      },
      {
        category: "Clinical Validation",
        label: "Plan leave-one-hospital-out & local recalibration tests",
        prompt:
          "Draft a *leave-one-hospital-out* protocol comparing local-only, global federated, and locally recalibrated federated models on AUROC, AUPRC, Brier score, and decision-curve net benefit.",
      },
      {
        category: "Paper Draft",
        label: "Draft Data Governance & TRIPOD-AI Report",
        prompt:
          "Draft Abstract, Federated Clinical Architecture, Privacy & Governance Framework, and Multi-Center Generalizability Discussion.",
      },
    ],
  },
  page_65: {
    summary:
      "Local antibiogram analysis and resistance-probability modeling supporting hospital *antimicrobial stewardship* to reduce unnecessary broad-spectrum antibiotic exposure.",
    welcomeMessage:
      "Welcome to **Project 05 (Group 4)**. Antimicrobial resistance (AMR) threatens modern medicine. Let's study local evidence modeling with strict uncertainty bounds and pharmacist/physician oversight.",
    starterPrompts: [
      {
        category: "Biomedical Modeling",
        label: "Model local resistance trends & patient-level risk",
        prompt:
          "Formulate probabilistic antibiotic susceptibility models integrating hospital antibiograms, prior exposure, and ward context, addressing culture-sampling selection bias.",
      },
      {
        category: "Clinical Architecture",
        label: "Design low-noise stewardship alerts integrated with EHR",
        prompt:
          "Design an FHIR microbiology integration flow with a synthetic Python antibiogram trend script and *de-escalation* audit rules minimizing *alert fatigue*.",
      },
      {
        category: "Clinical Validation",
        label: "Plan interrupted time series on antibiotic days",
        prompt:
          "Create a quasi-experimental (*interrupted time series*) protocol assessing broad-spectrum *Days of Therapy* (DOT), empiric appropriateness, and patient safety outcomes (mortality/readmissions).",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Stewardship Safety & Limitations",
        prompt:
          "Draft Abstract, Antibiogram Modeling Methodology, Selection Bias Analysis, and Clinical Governance Statement.",
      },
    ],
  },
  page_66: {
    summary:
      "Memory-efficiency, quantization, and MSA-pruning techniques enabling open-weight protein structure modeling on academic consumer GPUs for neglected-disease research.",
    welcomeMessage:
      "Welcome to **Project 06 (Group 4)**. Many university labs lack large GPU clusters. We focus on efficient, reproducible structural biology coupled with responsible biosafety oversight.",
    starterPrompts: [
      {
        category: "Bioinformatics",
        label: "Formulate MSA depth effects & pLDDT confidence scores",
        prompt:
          "Explain relationships between *Multiple Sequence Alignment* (MSA) depth, per-residue confidence (pLDDT/PAE), and limitations on *orphan* or intrinsically disordered proteins.",
      },
      {
        category: "Compute Architecture",
        label: "Design single-GPU VRAM-frugal execution pipelines",
        prompt:
          "Design open-weight structure modeling optimizations for 12–24 GB VRAM GPUs (chunked attention, recycling caps, compressed MSAs) plus a Python runtime/memory profiling script.",
      },
      {
        category: "Clinical/Bio Validation",
        label: "Benchmark TM-score/lDDT vs compute budget",
        prompt:
          "Draft a benchmark protocol comparing speed/VRAM trade-offs against structure quality (TM-score, lDDT, domain RMSD) on non-sensitive public reference proteins.",
      },
      {
        category: "Paper Draft",
        label: "Draft Accessibility Impact & Biosafety Screening",
        prompt:
          "Draft Abstract, Memory-Efficient Pipeline Overview, Benchmark Table Template, and Responsible Biosafety Governance Statement.",
      },
    ],
  },
  page_67: {
    summary:
      "Open *biomedical knowledge graphs* and graph neural networks prioritizing safe, already-approved drug repurposing candidates for neglected tropical diseases.",
    welcomeMessage:
      "Welcome to **Project 07 (Group 4)**. Drug repurposing can lower translational barriers for neglected diseases like dengue, TB, and malaria when evaluated strictly against graph leakage.",
    starterPrompts: [
      {
        category: "Computational Pharmacology",
        label: "Formulate drug-target-pathway graphs & limits",
        prompt:
          "Formulate a biomedical graph schema (drugs, targets, pathways, disease phenotypes, adverse events) and discuss biological limitations of link prediction ignoring tissue pharmacokinetics.",
      },
      {
        category: "Graph Pipeline Stack",
        label: "Design open KG scripts & explainable evidence paths",
        prompt:
          "Design a Python script constructing a synthetic heterogeneous graph, scoring candidate pairs, and returning *explainable metapaths* for pharmacology review.",
      },
      {
        category: "Biostatistical Validation",
        label: "Plan scaffold/temporal splits preventing leakage",
        prompt:
          "Create an anti-leakage evaluation protocol (*temporal holdout* and *disease-cold split*) using Hits@k, MRR, AUPRC, and prioritization calibration prior to preclinical screening.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Explainability & Translation Limits",
        prompt:
          "Draft Abstract, Knowledge Graph Methodology, Negative Results & Bias Analysis, and Open Science Impact Statement.",
      },
    ],
  },
  page_68: {
    summary:
      "Equitable, calibrated risk stratification for pregnancy and delivery complications from routine antenatal data to help midwives and primary clinics prioritize early referrals.",
    welcomeMessage:
      "Welcome to **Project 08 (Group 4)**. Maternal risk varies with referral distance, clinic capacity, and missing lab inputs. Let's focus on fairness, calibration, and frontline usability.",
    starterPrompts: [
      {
        category: "Biomedical Modeling",
        label: "Identify antenatal risk factors & informative missingness",
        prompt:
          "Analyze core risk variables for preeclampsia/hemorrhage/preterm birth and explain how *informative missingness* (unavailable rural lab tests) biases predictive models.",
      },
      {
        category: "Lightweight Clinical Stack",
        label: "Design interpretable offline risk calculators",
        prompt:
          "Design an interpretable risk architecture (calibrated splines/GAM/logistic/boosted trees) running 100% offline inside midwife workflows with clear contributing-factor explanations.",
      },
      {
        category: "Clinical Validation",
        label: "Audit calibration & decision curves across regions",
        prompt:
          "Draft an external validation protocol comparing urban vs rural clinics on AUROC, calibration slope/intercept, subgroup equal opportunity, and *decision-curve net benefit*.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Equity Audit & Referral Ethics",
        prompt:
          "Draft Abstract, Interpretable Risk Model, Algorithmic Fairness Findings Template, and Community Health Deployment Considerations.",
      },
    ],
  },
  page_69: {
    summary:
      "On-premise patient de-identification (PHI scrubbing) and multilingual clinical note summarization using open-weight models to reduce documentation burden safely.",
    welcomeMessage:
      "Welcome to **Project 09 (Group 4)**. Real clinical notes mix local abbreviations, code-switching, and sensitive identifiers. Let's build high-recall privacy protection with clinical error audits.",
    starterPrompts: [
      {
        category: "Clinical NLP",
        label: "Define entity taxonomies & critical summary errors",
        prompt:
          "Define clinical entity taxonomies (symptoms, negations, dosages, allergies, history) and classify high-severity summarization errors (omitted allergies, flipped negations, hallucinated doses).",
      },
      {
        category: "On-Premise Stack",
        label: "Design hybrid regex+NER PHI scrubbers & verification",
        prompt:
          "Design an on-premise de-identification flow (deterministic patterns for IDs/phones/dates + local NER + human review queue) plus a synthetic Python PHI-recall evaluator.",
      },
      {
        category: "Clinical Validation",
        label: "Plan clinician rubrics for factuality & time saved",
        prompt:
          "Draft a two-stage study: (1) PHI de-identification recall/precision, and (2) physician factuality audits grading minor/moderate/critical errors alongside editing time.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Error Taxonomy & Data Privacy",
        prompt:
          "Draft Abstract, De-Identification & Summarization Pipeline, Clinical Error Taxonomy, and Patient Privacy Compliance Statement.",
      },
    ],
  },
  page_70: {
    summary:
      "Ultra-low-power arrhythmia and vital-sign anomaly detection from 1-lead PPG/ECG wearables designed for motion-artifact resilience and realistic clinical validation.",
    welcomeMessage:
      "Welcome to **Project 10 (Group 4)**. Continuous wearables contend with motion noise, optical skin-tone variance, and anxiety-inducing false alarms. Let's design robust TinyML biosignal pipelines.",
    starterPrompts: [
      {
        category: "Signal Physiology",
        label: "Model motion artifacts & optical skin-tone variance",
        prompt:
          "Explain 1-lead PPG/ECG physics, accelerometer-coupled motion artifacts, and SNR variability across skin pigmentation and perfusion states.",
      },
      {
        category: "TinyML Architecture",
        label: "Design filtering gates & quantized 1D-CNN detectors",
        prompt:
          "Design an on-device stack (bandpass filter, signal-quality index gate, INT8 1D-CNN for Cortex-M/ESP32) with battery-life estimates and a Python F1/SQI prototype script.",
      },
      {
        category: "Clinical Validation",
        label: "Plan subject-disjoint splits & daily false-alarm checks",
        prompt:
          "Create a strict *subject-disjoint* validation protocol measuring arrhythmia sensitivity/specificity, false alarms per 24 hours, and cross-device generalization.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Signal Quality & Clinical Caveats",
        prompt:
          "Draft Abstract, Wearable TinyML Architecture, Demographic Bias Audit Plan, and Consumer-vs-Clinical Device Disclaimer.",
      },
    ],
  },
  page_71: {
    summary:
      "Lightweight vision models for portable chest X-ray tuberculosis triage featuring transparent attribution maps, calibrated thresholds, and explicit *shortcut learning* audits.",
    welcomeMessage:
      "Welcome to **Project 11 (Group 4)**. Field TB screening uses diverse portable X-ray units. Let's prioritize cross-scanner robustness and prevent hospital-marker shortcuts.",
    starterPrompts: [
      {
        category: "Radiology Bio-AI",
        label: "Analyze shortcut learning & atypical TB presentations",
        prompt:
          "Outline radiological TB markers, *shortcut learning* risks (embedded text labels, portable orientation, scanner artifacts), and atypical patterns such as HIV co-infection.",
      },
      {
        category: "Imaging Edge Stack",
        label: "Design local DICOM anonymization & heatmap pipelines",
        prompt:
          "Design a local inference box attached to portable X-ray units (DICOM PHI stripping, contrast normalization, lightweight inference, calibrated reporting output).",
      },
      {
        category: "Clinical Validation",
        label: "Plan WHO-target threshold & multi-site audits",
        prompt:
          "Draft a multi-site validation against microbiological confirmation (GeneXpert/culture) measuring specificity at ≥90% sensitivity, confirmatory test savings, and radiologist attribution checks.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Shortcut Audit & Deployment",
        prompt:
          "Draft Abstract, Lightweight CXR Pipeline, Multi-Site Validation Matrix, and Ethical/Resource Allocation Discussion.",
      },
    ],
  },
  page_72: {
    summary:
      "Fusing genomic conservation scores, Human Phenotype Ontology (HPO) profiles, and open literature to help geneticists transparently rank rare-disease candidate variants.",
    welcomeMessage:
      "Welcome to **Project 12 (Group 4)**. Rare-disease families often endure long *diagnostic odysseys*. Let's design uncertainty-aware ranking that safeguards sensitive family genomic records.",
    starterPrompts: [
      {
        category: "Clinical Genomics",
        label: "Formulate joint variant-score & HPO phenotype ranking",
        prompt:
          "Formulate a Bayesian ranking integrating variant pathogenicity cues (population frequency, protein/splicing impact, conservation) with semantic HPO phenotype similarity.",
      },
      {
        category: "Secure Genomics Stack",
        label: "Design encrypted on-premise VCF pipelines & rationales",
        prompt:
          "Design a local VCF analysis workflow avoiding public-cloud DNA uploads, emitting structured rationale cards aligned with clinical variant interpretation criteria.",
      },
      {
        category: "Biostatistical Validation",
        label: "Plan top-k recall across underrepresented ancestries",
        prompt:
          "Create an evaluation protocol tracking causal variant top-1/top-5/top-10 recall, allele-frequency bias across non-European ancestries, and *variant of uncertain significance* (VUS) calibration.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Ancestry Bias & Genetic Privacy",
        prompt:
          "Draft Abstract, Multimodal Variant Ranking Framework, Representation Equity Analysis, and Genomic Data Governance Statement.",
      },
    ],
  },
  page_73: {
    summary:
      "Thermal excursion forecasting and demand planning for rural vaccine cold chains to minimize potency loss, stock-outs, and wasted doses in remote clinics.",
    welcomeMessage:
      "Welcome to **Project 13 (Group 4)**. Power outages and long transport legs threaten vaccine potency. Let's design resilient cold-chain telemetry and stock allocation forecasting.",
    starterPrompts: [
      {
        category: "Biological Stability",
        label: "Model heat/freeze excursion risk & safety buffers",
        prompt:
          "Formulate vaccine potency risk under cumulative heat/freeze excursions coupled with cohort-based demand forecasting and seasonal immunization spikes.",
      },
      {
        category: "IoT Logistics Stack",
        label: "Design solar fridge loggers & outage escalation alerts",
        prompt:
          "Design a vaccine-fridge monitor (calibrated probe + voltage/battery state + local *time-to-threshold* forecast + SMS/LoRa escalation) plus a Python stock-forecasting prototype.",
      },
      {
        category: "Program Evaluation",
        label: "Plan metrics for wastage & stock-out reduction",
        prompt:
          "Draft a district pilot comparing predictive replenishment vs fixed schedules on *stock-out rate*, dose wastage, and 2–8°C compliance.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Cold-Chain Resilience & Equity",
        prompt:
          "Draft Abstract, Predictive Cold-Chain & Allocation Architecture, Pilot Evaluation Template, and Rural Immunization Policy Impact.",
      },
    ],
  },
  page_74: {
    summary:
      "Safety guardrails, ethical boundaries, crisis-escalation flows, and cross-cultural validation for AI-assisted mental health screening tools strictly supervised by professionals.",
    welcomeMessage:
      "Welcome to **Project 14 (Group 4)**. Mental health tools demand extreme sensitivity to language, cultural stigma, and crisis failure modes. Our focus is rigorous safeguards and human handoff.",
    starterPrompts: [
      {
        category: "Psychometrics & Clinical",
        label: "Assess screening validity & cultural language bias",
        prompt:
          "Compare validated psychometric instruments (PHQ-9/GAD-7) against language/behavioral signals, highlighting cultural idioms, sarcasm misreads, and *false reassurance* risks.",
      },
      {
        category: "Safeguard Architecture",
        label: "Design crisis escalation & minimal-data privacy flows",
        prompt:
          "Design defense-in-depth safeguards (deterministic crisis detection + immediate human helpline handoff + encrypted minimal retention + clear non-therapist disclosures).",
      },
      {
        category: "Clinical/Ethics Eval",
        label: "Plan crisis-recall tests & demographic fairness audits",
        prompt:
          "Draft an ethics-first protocol prioritizing recall on synthetic crisis scenarios, subgroup error audits across age/gender/language, and monitoring of user over-reliance.",
      },
      {
        category: "Paper Draft",
        label: "Draft Ethics Framework, Risks & Governance",
        prompt:
          "Draft Abstract, Safeguard Architecture, Cross-Cultural Validation Caveats, and Non-Replacement Ethics Statement in Markdown.",
      },
    ],
  },
  page_75: {
    summary:
      "Forecasting emergency-department arrivals and bed/ICU occupancy with time-series models incorporating weather, holidays, and seasonality to support safe nurse/physician staffing.",
    welcomeMessage:
      "Welcome to **Project 15 (Group 4)**. ED crowding drives burnout and delayed care. Let's design calibrated operational forecasts hospital managers can actually trust.",
    starterPrompts: [
      {
        category: "Clinical Operations",
        label: "Model ED inflows, length-of-stay & seasonal drivers",
        prompt:
          "Formulate relationships between hourly/daily arrival streams, triage-stratified *length-of-stay* (LOS), heatwaves/air-pollution/holiday effects, and effective bed capacity.",
      },
      {
        category: "Operations Data Stack",
        label: "Design aggregate ingest & surge-scenario simulation",
        prompt:
          "Design a local Python pipeline consuming aggregate arrival/discharge counts (no patient PII), benchmarking lightweight forecasters, and outputting 24–168 hour occupancy intervals.",
      },
      {
        category: "Statistical Validation",
        label: "Plan multi-horizon eval & asymmetric staffing costs",
        prompt:
          "Draft a rolling-origin evaluation across years comparing time-series foundation models, gradient boosting, and SARIMA using MAE, P90 pinball loss, and *under-staffing* simulations.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Capacity Model & Operational Impact",
        prompt:
          "Draft Abstract, Forecasting & Queueing Formulation, Comparative Evaluation Matrix, and Human-Factors Scheduling Caveats.",
      },
    ],
  },
  page_76: {
    summary:
      "Low-label medical image segmentation (*few-shot*, semi-supervised, active learning) paired with pixel-wise uncertainty maps to assist clinicians reviewing ambiguous boundaries.",
    welcomeMessage:
      "Welcome to **Project 16 (Group 4)**. Specialist pixel annotations are scarce and costly. We focus on labeling efficiency and honest uncertainty communication at difficult anatomical edges.",
    starterPrompts: [
      {
        category: "Medical Imaging",
        label: "Model epistemic vs aleatoric boundary uncertainty",
        prompt:
          "Contrast aleatoric (annotator/edge ambiguity) vs epistemic (limited data) uncertainty, formulating Dice/Boundary losses and *conformal prediction* safety margins.",
      },
      {
        category: "Pipeline Architecture",
        label: "Design active-learning loops & review overlays",
        prompt:
          "Design a modular Python pipeline ranking highest-uncertainty slices for clinician re-annotation (*active learning*) and exporting probability overlays for rapid inspection.",
      },
      {
        category: "Clinical Validation",
        label: "Plan annotation-time & inter-rater Dice checks",
        prompt:
          "Draft an experiment comparing random vs uncertainty-based sampling on Dice, HD95, calibration ECE, and comparison against radiologist *inter-rater* variability.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Uncertainty Maps & Clinical Value",
        prompt:
          "Draft Abstract, Semi-Supervised Segmentation Method, Annotation Efficiency Results Template, and Limitations.",
      },
    ],
  },
  page_77: {
    summary:
      "Defensive biosafety auditing, *dual-use* risk evaluation, and responsible release governance for open-weight biological AI models without publishing hazardous procedures.",
    welcomeMessage:
      "Welcome to **Project 17 (Group 4)**. Bio-AI accelerates health breakthroughs while raising dual-use governance questions. Let's focus strictly on defensive evaluation and responsible stewardship.",
    starterPrompts: [
      {
        category: "Biosafety",
        label: "Formulate conceptual dual-use risk taxonomies",
        prompt:
          "Build a defensive conceptual taxonomy distinguishing benign general biology knowledge from elevated dual-use risk in open bio-AI models, without detailing hazardous protocols.",
      },
      {
        category: "Guardrail Architecture",
        label: "Design screening gates & institutional access audits",
        prompt:
          "Design a research-access governance architecture (vetted institutional auth, defensive *output screening*, privacy-preserving audit logs, and coordinated vulnerability reporting).",
      },
      {
        category: "Evaluation Protocol",
        label: "Plan defensive proxy evaluations with biosafety experts",
        prompt:
          "Draft a multi-stage evaluation using safe proxy scenarios measuring *over-refusal* on legitimate medical queries alongside guardrail failures on elevated-risk categories.",
      },
      {
        category: "Paper Draft",
        label: "Draft Responsible Release & Policy Matrix",
        prompt:
          "Draft Abstract, Conceptual Risk Framework, Governance Trade-offs (Openness vs Safety), and Policy Recommendations.",
      },
    ],
  },
  page_78: {
    summary:
      "Early prediction of child malnutrition and stunting risk from community anthropometry, water/sanitation indicators, and local food-security data to target supportive nutrition programs.",
    welcomeMessage:
      "Welcome to **Project 18 (Group 4)**. Early prevention looks beyond single weight/height checks to environmental drivers, while safeguarding families against stigmatization.",
    starterPrompts: [
      {
        category: "Nutrition Epidemiology",
        label: "Model WHO z-score trajectories & WASH drivers",
        prompt:
          "Formulate links between longitudinal WHO anthropometry (HAZ/WAZ/WHZ), recurring infections, water/sanitation (WASH) access, and dietary diversity toward early growth-faltering risk.",
      },
      {
        category: "Community Data Stack",
        label: "Design offline logging & measurement error checks",
        prompt:
          "Design an offline-first community-health capture flow detecting implausible weight/height entry errors and outputting explainable supportive follow-up priorities.",
      },
      {
        category: "Program Validation",
        label: "Plan regional fairness & nutrition intervention audits",
        prompt:
          "Draft a prospective multi-district validation measuring 6–12 month calibration, false-positive rates, and equity checks preventing under-allocation to remote villages.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Stigma Safeguards & Policy",
        prompt:
          "Draft Abstract, Longitudinal Growth Risk Model, Non-Stigmatizing Intervention Ethics, and Public Health Impact Statement.",
      },
    ],
  },
  page_79: {
    summary:
      "Robustness evaluation of smartphone cough/respiratory audio pre-screening against clinic noise, microphone differences, and age/smoking confounders.",
    welcomeMessage:
      "Welcome to **Project 19 (Group 4)**. Cough-audio models often excel on curated splits yet degrade inside busy clinics. Let's focus on strict anti-bias validation and realistic pre-screening boundaries.",
    starterPrompts: [
      {
        category: "Acoustic Biomarkers",
        label: "Analyze cough confounders & diagnostic limits",
        prompt:
          "Analyze respiratory acoustic cues (formants, spectral energy, cadence) alongside *confounding* from age, sex, smoking history, prompted language, and ambient clinic noise.",
      },
      {
        category: "Edge Audio Stack",
        label: "Design SNR quality gates & private on-device inference",
        prompt:
          "Design a smartphone audio pipeline (SNR/clipping gate, local mel-spectrogram scoring avoiding cloud voice storage) and a Python microphone domain-shift test script.",
      },
      {
        category: "Clinical Validation",
        label: "Plan device-disjoint splits & non-target cough controls",
        prompt:
          "Create a strict *patient-*, *device-*, and *clinic-disjoint* validation incorporating non-target cough controls (flu/asthma) to estimate realistic specificity.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Confounder Analysis & Claims Limits",
        prompt:
          "Draft Abstract, Acoustic Robustness Methodology, Confounder Control Findings Template, and Responsible Clinical Claim Limits.",
      },
    ],
  },
  page_80: {
    summary:
      "Early detection of *adverse drug events* from structured and multilingual free-text reports combining statistical disproportionality analysis with source-linked NLP.",
    welcomeMessage:
      "Welcome to **Project 20 (Group 4)**. Post-market drug safety deals with under-reporting, duplicate reports, and multilingual phrasing. Let's build auditable signal detection.",
    starterPrompts: [
      {
        category: "Pharmacovigilance",
        label: "Formulate PRR/ROR/EBGM disproportionality metrics",
        prompt:
          "Derive statistical signal-detection metrics (Proportional Reporting Ratio, Reporting Odds Ratio, Bayesian IC shrinkage) and explain *notoriety bias* and *confounding by indication*.",
      },
      {
        category: "NLP Audit Stack",
        label: "Design extraction, deduplication & MedDRA mapping",
        prompt:
          "Design an on-premise Python pipeline extracting drug-event pairs from synthetic narratives, deduplicating fuzzy matches, and linking every flag back to exact source spans.",
      },
      {
        category: "Biostatistical Validation",
        label: "Plan historical signal recall & false-signal audits",
        prompt:
          "Draft a retrospective evaluation using known positive/negative drug-event pairs measuring early detection sensitivity, false discovery rate, and pharmacist review agreement.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Signal Auditability & Caveats",
        prompt:
          "Draft Abstract, Statistical & NLP Signal Detection Pipeline, Reporting-Bias Caveats, and Human Regulatory Review Process.",
      },
    ],
  },
};
