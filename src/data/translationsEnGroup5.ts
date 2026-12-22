import type { EnglishPageContent } from "./translationsEnGroup1";

export const GROUP5_EN: Record<string, EnglishPageContent> = {
  page_81: {
    summary:
      "Socratic dialogue tutoring with *graduated hinting* that withholds direct final answers so learners cultivate independent reasoning, metacognitive reflection, and problem-solving persistence.",
    welcomeMessage:
      "Welcome to **Project 01 (Group 5: AI for Education, Workforce & Digital Inclusion)**. Most AI tutors prematurely reveal answers and weaken independent thinking. Our team is ready to design Socratic flows, lightweight stacks, and retention studies.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Design a Socratic state machine & hinting tiers",
        prompt:
          "Formulate a Socratic tutor framework grounded in the Zone of Proximal Development (ZPD) with 4 graduated hinting levels (reflective question, assumption check, partial analogy, step confirmation) and strict non-spoiler rules.",
      },
      {
        category: "Lightweight / Offline Stack",
        label: "Implement a local tutor policy guard & bypass check",
        prompt:
          "Design a lightweight local-LLM (`http://localhost:8080/v1`) tutor orchestrator with a *pedagogical policy guard* blocking direct answer extraction, a JSON mastery-state schema, and a Python prototype.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan an RCT: Socratic vs direct-answer tutoring",
        prompt:
          "Draft a randomized study (A/B or cluster-RCT) comparing Socratic tutoring, direct-answer AI, and self-study on *delayed unassisted post-test* scores, critical-thinking rubrics, and learner frustration.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Scaffolding Policy & Limitations",
        prompt:
          "Draft Markdown-ready Abstract, Socratic Dialogue Architecture, Evaluation Protocol, and Cognitive Autonomy Ethics Statement.",
      },
    ],
  },
  page_82: {
    summary:
      "Adaptive foundational literacy and numeracy platforms powered by lightweight *knowledge tracing* running offline on low-cost tablets for out-of-school rural children.",
    welcomeMessage:
      "Welcome to **Project 02 (Group 5)**. Rural learners face constrained devices, diverse home languages, and irregular study schedules. Let's design warm, contextual, power-frugal adaptation.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Design adaptive literacy-numeracy & local phonics paths",
        prompt:
          "Map foundational literacy and numeracy competencies (phonemic awareness, short-passage comprehension, contextual arithmetic) with Bayesian Knowledge Tracing (BKT) difficulty adaptation.",
      },
      {
        category: "Lightweight / Offline Stack",
        label: "Design an offline-first PWA with micro-bundle sync",
        prompt:
          "Design an architecture for low-cost offline tablets (compressed audio/graphics, IndexedDB/SQLite storage, differential sync when passing village/school Wi-Fi) with sample progress JSON schemas.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan EGRA/EGMA quasi-experimental outcome studies",
        prompt:
          "Draft an impact protocol using adapted EGRA/EGMA pre/post-tests, session completion tracking, and subgroup equity audits across gender and minority-language learners.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Offline Design & Child Privacy",
        prompt:
          "Draft Abstract, Adaptive Sequencing Methodology, Rural Deployment Constraints, and Child Data Protection Statement in Markdown.",
      },
    ],
  },
  page_83: {
    summary:
      "Real-time bidirectional speech/text to local sign-language gloss and pose animation supporting Deaf and hard-of-hearing students inside mainstream classrooms.",
    welcomeMessage:
      "Welcome to **Project 03 (Group 5)**. Sign languages are full visual languages where facial cues and spatial grammar carry core meaning — not word-for-word spoken translations. Let's prioritize Deaf community co-design.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Map visual grammar & human interpreter collaboration",
        prompt:
          "Analyze linguistic challenges in translating classroom speech to natural sign language (non-manual markers, spatial indexing, emerging STEM terms) and frame AI as an aid alongside human interpreters.",
      },
      {
        category: "Lightweight / Edge Stack",
        label: "Design low-latency pose extraction & avatar rendering",
        prompt:
          "Design a compute-frugal real-time pipeline (MediaPipe/ONNX hand-face-body landmarks, local gloss-to-text mapping, lightweight 2D/3D avatar rendering) with classroom latency budgets.",
      },
      {
        category: "Learning / Inclusion Eval",
        label: "Plan participatory Deaf comprehension & BLEU/TER tests",
        prompt:
          "Draft a participatory evaluation with native signers combining *signer-disjoint* automated metrics with classroom comprehension checks, cognitive load, and community acceptance.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Community Co-Design & Ethics",
        prompt:
          "Draft Abstract, Sign-Language Translation Architecture, Deaf-Community Co-Design Protocol, and Limitations in Markdown.",
      },
    ],
  },
  page_84: {
    summary:
      "Scenario-based vocational training simulators (electrical, welding, machining, HVAC maintenance) offering safe procedural feedback while reducing consumable workshop costs.",
    welcomeMessage:
      "Welcome to **Project 04 (Group 5)**. Technical trades face expensive consumables and safety risks during novice practice. Let's build practical simulators that prepare learners for real workshops.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Formulate procedural scaffolding & safety rubrics",
        prompt:
          "Design a vocational simulation cycle (briefing, staged fault troubleshooting, reflective debrief) plus a taxonomy of critical safety violations requiring immediate halt feedback.",
      },
      {
        category: "Lightweight / Offline Stack",
        label: "Design fault-tree JSON schemas & local trade coaches",
        prompt:
          "Design an offline web/desktop simulator stack (deterministic physics/fault-tree engine paired with a local conversational coach for contextual hints) with a sample troubleshooting JSON schema.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan simulator-to-workshop skill transfer trials",
        prompt:
          "Draft a comparison study testing simulator-prepped cohorts vs standard training on *time-to-competency*, real-bench safety errors, consumable cost savings, and certification readiness.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Fault-Tree Hybrid & Cost Model",
        prompt:
          "Draft Abstract, Hybrid Simulator Architecture, Skill-Transfer Validation Protocol, and Vocational Equity Impact.",
      },
    ],
  },
  page_85: {
    summary:
      "Longitudinal research into how generative coding assistants affect systems comprehension, unassisted debugging ability, and career growth among junior software engineers.",
    welcomeMessage:
      "Welcome to **Project 05 (Group 5)**. Short-term coding speed does not guarantee long-term engineering mastery. Let's design honest, selection-bias-aware longitudinal studies.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Map comprehension debt & unassisted practice loops",
        prompt:
          "Formulate a programming skill-acquisition model (code reading, mental modeling, causal debugging, architecture) and analyze how *comprehension debt* builds under heavy AI assistance.",
      },
      {
        category: "Lightweight / Measurement Stack",
        label: "Design privacy-safe telemetry & AI-free assessments",
        prompt:
          "Design a privacy-preserving evaluation harness for bootcamps/universities (sandbox IDE tracking accept/edit/debug ratios without capturing private code, paired with periodic AI-free debugging tasks).",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan a 12-month cohort study controlling baseline skill",
        prompt:
          "Create a longitudinal research design (*panel regression / matched cohorts*) separating immediate productivity lifts from 6–12 month independent skill growth, controlling prior experience.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Conceptual Model & Hiring Implications",
        prompt:
          "Draft Abstract, Skill-Acquisition Framework, Longitudinal Measurement Matrix, and Onboarding/Mentorship Implications.",
      },
    ],
  },
  page_86: {
    summary:
      "Skill-adjacency mapping and personalized reskilling pathways helping workers displaced by white-collar automation transition realistically into AI-resilient roles.",
    welcomeMessage:
      "Welcome to **Project 06 (Group 5)**. Displaced workers need pragmatic transition plans anchored in prior skills, realistic time budgets, and local labor demand — not generic course catalogs.",
    starterPrompts: [
      {
        category: "Pedagogical / Economic Framework",
        label: "Model skill-adjacency graphs & adult study budgets",
        prompt:
          "Formulate cross-occupation skill distance (transferable skills, prerequisites, adult time constraints) to sequence minimal-cost, project-based upskilling pathways.",
      },
      {
        category: "Lightweight / Offline Stack",
        label: "Design local resume-to-taxonomy gap pipelines",
        prompt:
          "Design a privacy-preserving Python/JSON pipeline mapping user skills against open occupation taxonomies (O*NET/ESCO), outputting editable gap analyses and modular study plans.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan time-to-reemployment & wage-quality audits",
        prompt:
          "Draft an evaluation protocol (matched comparison / DiD) tracking completion rates, *time-to-reemployment*, real wage changes, 12-month retention, and age/gender recommendation bias.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Career Graph & Policy Safeguards",
        prompt:
          "Draft Abstract, Skill-Adjacency Methodology, Equity & Age-Bias Safeguards, and Public Workforce Policy Recommendations.",
      },
    ],
  },
  page_87: {
    summary:
      "Voice-first educational agents (lightweight ASR/TTS, low-bitrate codecs, 2G/3G IVR support) serving learners with limited print literacy or intermittent internet connectivity.",
    welcomeMessage:
      "Welcome to **Project 07 (Group 5)**. Not every learner has a large screen or reliable broadband. Our focus is clear, empathetic, kilobyte-frugal voice interaction resilient to regional accents.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Design audio-only UX principles for emergent readers",
        prompt:
          "Outline audio-only instructional design rules (short spoken turns, active recall prompts, non-judgmental clarification, regional code-switching) without assuming reading fluency.",
      },
      {
        category: "Lightweight / Voice Stack",
        label: "Design low-bitrate ASR-SLM-TTS & IVR gateways",
        prompt:
          "Design a voice-first stack for 2G/3G/feature phones (low-bitrate codec, client-side VAD, cached common TTS clips, SIP/IVR gateway + compact local model) with KB/minute estimates.",
      },
      {
        category: "Learning / Inclusion Eval",
        label: "Plan accent WER checks & poor-network field tests",
        prompt:
          "Draft a low-connectivity field protocol tracking Word Error Rate (WER) across accents/ages, turn-taking latency, call drop resilience, and learning gains vs one-way audio broadcasts.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Bandwidth Budget & Accessibility",
        prompt:
          "Draft Abstract, Low-Bandwidth Voice Architecture, Field Usability Findings Template, and Inclusive Design Principles.",
      },
    ],
  },
  page_88: {
    summary:
      "AI-assisted evaluation of open-ended essays pairing analytic scores with exact student-text evidence citations, dialect/L2 fairness audits, and teacher appeal workflows.",
    welcomeMessage:
      "Welcome to **Project 08 (Group 5)**. Opaque single-number grades risk penalizing diverse linguistic backgrounds. Let's design transparent, auditable feedback keeping teachers in final authority.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Formulate analytic rubrics & L2/dialect fairness rules",
        prompt:
          "Design an analytic rubric (argument, evidence, coherence, originality, mechanics) separating reasoning quality from non-native syntax (*ESL/dialect bias*) for formative feedback.",
      },
      {
        category: "Lightweight / Audit Stack",
        label: "Design structured JSON rubric scorers with citations",
        prompt:
          "Design a Python/JSON-schema pipeline (using local *constrained decoding*) requiring exact quoted spans from the student essay for every criterion and flagging low-confidence cases for teacher review.",
      },
      {
        category: "Learning / Psychometric Eval",
        label: "Plan QWK teacher-vs-AI agreement & bias audits",
        prompt:
          "Draft a psychometric validation comparing AI-vs-teacher Quadratic Weighted Kappa (QWK) to human inter-rater reliability, testing *keyword-stuffing* resistance and socioeconomic/language error gaps.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Rubric Grounding & Appeal Ethics",
        prompt:
          "Draft Abstract, Evidence-Grounded Scoring Architecture, Fairness Audit Template, and Student Appeal Governance.",
      },
    ],
  },
  page_89: {
    summary:
      "Pedagogical interventions and interface patterns detecting and reducing excessive *cognitive offloading* onto AI tools without relying on invasive surveillance or biased detectors.",
    welcomeMessage:
      "Welcome to **Project 09 (Group 5)**. Punitive AI-text detectors trigger false accusations and erode classroom trust. Let's focus on task redesign and friction patterns that cultivate active thinking.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Model cognitive offloading & desirable friction",
        prompt:
          "Distinguish productive cognitive scaffolding from *cognitive offloading* that impairs retention, designing *desirable difficulty* prompts (independent first attempt, verbal teach-back, error checking).",
      },
      {
        category: "Lightweight / Privacy Stack",
        label: "Design non-invasive try-first locks & reflection logs",
        prompt:
          "Design an assignment UI flow (*try-first draft gate*, student-vs-AI revision diffs, local reflection log) without relying on screen surveillance or error-prone plagiarism detectors.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan delayed AI-free retention & self-efficacy tests",
        prompt:
          "Draft a classroom study comparing unrestricted AI access vs *try-first* + reflection flows on unassisted 2-week retention, help-seeking frequency, and *metacognitive calibration*.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Design Interventions & Trust Ethics",
        prompt:
          "Draft Abstract, Cognitive Offloading Taxonomy, Non-Punitive Intervention Design, and Evaluation Results Template.",
      },
    ],
  },
  page_90: {
    summary:
      "Collaborative adaptation of STEM materials (local analogies, community-vetted glossaries, print-ready worksheets) into Indigenous and regional languages.",
    welcomeMessage:
      "Welcome to **Project 10 (Group 5)**. Literal translation of STEM textbooks often introduces misconceptions and erases local context. Let's build community-governed localization workflows.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Formulate cultural analogy mapping & concept checks",
        prompt:
          "Build a STEM localization framework mapping abstract concepts (fractions, energy, ecosystems, probability) into local cultural/ecological contexts without introducing scientific misconceptions.",
      },
      {
        category: "Lightweight / Offline Stack",
        label: "Design glossary RAG pipelines & print-ready exports",
        prompt:
          "Design a local open workflow (community-vetted JSON glossary + local LLM draft generation + low-ink Markdown/PDF worksheet export for rural schools).",
      },
      {
        category: "Learning / Inclusion Eval",
        label: "Plan dual STEM-teacher & native-speaker audits",
        prompt:
          "Draft a two-sided evaluation: (1) scientific accuracy checks by STEM teachers and linguistic review by native elders, and (2) comprehension gains vs majority-language-only texts.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Data Sovereignty & Co-Creation",
        prompt:
          "Draft Abstract, Culturally Grounded STEM Localization, Indigenous Data Sovereignty Statement, and Limitations.",
      },
    ],
  },
  page_91: {
    summary:
      "Calm, customizable *low-sensory* gamified learning companions supporting autistic, ADHD, and dyslexic learners in alignment with individualized education plans (IEPs).",
    welcomeMessage:
      "Welcome to **Project 11 (Group 5)**. Aggressive streaks, flashing rewards, and noisy animations can overwhelm neurodivergent learners. Let's prioritize sensory control and autonomy.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Design UDL, micro-goals & calm sensory controls",
        prompt:
          "Formulate a Universal Design for Learning (UDL) and executive-function support framework (micro-chunked goals, visual schedules, intrinsic feedback without punitive streaks).",
      },
      {
        category: "Lightweight / Accessible Stack",
        label: "Design accessibility JSON profiles & local IEP guards",
        prompt:
          "Design a student accessibility JSON profile (contrast, dyslexia-friendly fonts, reduced motion, focus timers, TTS options) guiding a local AI companion without invasive emotion/biometric tracking.",
      },
      {
        category: "Learning / Inclusion Eval",
        label: "Plan single-case design studies with educators",
        prompt:
          "Draft an ethical *multiple-baseline single-case design* protocol measuring independent task engagement, sensory comfort, and practical utility for special-education teachers and parents.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Neurodiversity-Affirming Ethics",
        prompt:
          "Draft Abstract, Adaptive Low-Sensory Design, Participatory Evaluation Protocol, and Consent/Privacy Ethics Statement.",
      },
    ],
  },
  page_92: {
    summary:
      "Open labor-market observatories mapping emerging AI-resilient skills, task-level exposure shifts, and complementary human capabilities from public job postings.",
    welcomeMessage:
      "Welcome to **Project 12 (Group 5)**. Education policy often lags years behind labor shifts. Let's build transparent, reproducible skill observatories honest about online data gaps.",
    starterPrompts: [
      {
        category: "Economic / Curriculum Framework",
        label: "Model task-based AI exposure vs complementarity",
        prompt:
          "Formulate an analytical framework separating automatable routine tasks, AI-augmented tasks, and resilient human skills (contextual judgment, physical dexterity, ethical negotiation).",
      },
      {
        category: "Lightweight / Data Stack",
        label: "Design skill extraction & job-posting deduplication",
        prompt:
          "Design an open Python pipeline cleaning and deduplicating public postings, normalizing skills to ESCO/O*NET taxonomies, and computing quarterly trend indices.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Audit informal-sector bias vs national labor surveys",
        prompt:
          "Draft a statistical validation assessing online job-board bias (urban/tech over-representation, informal-economy blind spots) triangulated against national labor-force surveys.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Taxonomy Pipeline & Policy Brief",
        prompt:
          "Draft Abstract, Observatory Methodology, Data Coverage Caveats, and Vocational & Higher-Ed Policy Recommendations.",
      },
    ],
  },
  page_93: {
    summary:
      "Self-hosted, open-source AI teaching assistants (syllabus-grounded RAG + LTI 1.3) integrated into Moodle, Open edX, or low-cost school servers for full data sovereignty.",
    welcomeMessage:
      "Welcome to **Project 13 (Group 5)**. Many schools cannot afford per-seat commercial AI subscriptions. Let's architect affordable, teacher-controlled open-source LMS assistants.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Define AI assistant vs human instructor boundaries",
        prompt:
          "Outline clear pedagogical boundaries between LMS AI assistants (syllabus Q&A, adaptive practice, aggregate confusion digests) and human educators (mentoring, final grading, pastoral care).",
      },
      {
        category: "Lightweight / Self-Host Stack",
        label: "Design LTI 1.3 + local syllabus RAG for small servers",
        prompt:
          "Design a self-hosted stack (Moodle/Open edX LTI 1.3 bridge + per-course local vector store + quantized llama.cpp backend + class rate-limiting) with RAM/CPU sizing for 200 students.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan teacher workload, TCO & citation-accuracy checks",
        prompt:
          "Draft a one-semester pilot tracking instructor routine-Q&A hours saved, out-of-syllabus hallucination rates, Total Cost of Ownership (TCO) per student vs cloud SaaS, and adoption.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Self-Hosted Architecture & Governance",
        prompt:
          "Draft Abstract, Open-Source LMS Integration Blueprint, TCO Comparison Template, and Institutional Data Sovereignty.",
      },
    ],
  },
  page_94: {
    summary:
      "Empirical auditing of disparities in frontier AI access, effective token affordability, local-language quality, device capability, and critical AI literacy across socioeconomic strata.",
    welcomeMessage:
      "Welcome to **Project 14 (Group 5)**. The AI divide spans far beyond basic connectivity — purchasing-power pricing, language penalties, and critical literacy all widen or narrow inequality.",
    starterPrompts: [
      {
        category: "Inclusion Framework",
        label: "Formulate a 4-layer AI digital-divide index",
        prompt:
          "Build a 4-dimension measurement index: (1) device/infrastructure access, (2) purchasing-power affordability, (3) local-language/cultural model quality, and (4) critical usage literacy.",
      },
      {
        category: "Lightweight / Benchmark Stack",
        label: "Benchmark token-cost penalties across languages",
        prompt:
          "Design a Python benchmark measuring tokenizer *fertility cost penalties*, latency, and educational task accuracy between English and low-resource regional languages across open vs closed models.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan stratified surveys & productivity-gap audits",
        prompt:
          "Draft an empirical survey protocol across income deciles and urban/rural strata estimating productivity-gain disparities, wage-gap pressures, and public-infrastructure priorities.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Disparity Index & Policy Actions",
        prompt:
          "Draft Abstract, Multidimensional AI Divide Index, Token-Cost Inequality Analysis Template, and Public Digital Goods Recommendations.",
      },
    ],
  },
  page_95: {
    summary:
      "Fair mentor-mentee matching and *good first issue* scoping grounded in code skills, time-zone overlap, communication style, and mentor capacity limits in open-source communities.",
    welcomeMessage:
      "Welcome to **Project 15 (Group 5)**. Open-source maintainers burn out onboarding newcomers while beginners struggle to find realistic entry points. Let's build equitable, low-burden matching.",
    starterPrompts: [
      {
        category: "Pedagogical / Mentoring Framework",
        label: "Model cognitive apprenticeship & mentor burnout limits",
        prompt:
          "Formulate peer-mentoring progression (*legitimate peripheral participation* from docs to core patches) incorporating explicit maintainer time-capacity caps against burnout.",
      },
      {
        category: "Lightweight / Systems Stack",
        label: "Design fair matching algorithms & issue summaries",
        prompt:
          "Design a Python matching optimizer (skill fit, time-zone overlap, spoken language, max-mentee quota) paired with local GitHub *issue* context summarization.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan 90-day contributor retention & inclusion audits",
        prompt:
          "Draft a multi-repo pilot tracking first-PR merge rates, 90/180-day contributor retention, maintainer review hours, and equitable outcomes for underrepresented newcomers.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Matching Formulation & Equity",
        prompt:
          "Draft Abstract, Fair Mentorship Matching Framework, Community Evaluation Matrix, and Open-Source Sustainability Discussion.",
      },
    ],
  },
  page_96: {
    summary:
      "Strict citation-grounded historical and cultural preservation chatbots built on verified archival documents with uncertainty refusals and community heritage stewardship.",
    welcomeMessage:
      "Welcome to **Project 16 (Group 5)**. Historical hallucinations distort heritage and public memory. Let's architect strict provenance-grounded RAG respecting archival curators and descendant communities.",
    starterPrompts: [
      {
        category: "Pedagogical / Historical Framework",
        label: "Define primary-source citation & multiperspective rules",
        prompt:
          "Formulate epistemic rules distinguishing primary-archive evidence, historian interpretation, oral tradition, and missing records to foster critical historical inquiry.",
      },
      {
        category: "Lightweight / RAG Stack",
        label: "Design archival OCR ingest & strict citation verification",
        prompt:
          "Design a local RAG stack for regional museums/libraries (OCR/manuscript ingest, provenance JSON metadata, *strict refusal* without evidence, exact folio/archive citations).",
      },
      {
        category: "Learning / Inclusion Eval",
        label: "Plan curator hallucination audits & visitor usability",
        prompt:
          "Draft a curator-led audit testing *faithfulness/citation precision*, abstention on anachronistic or unanswerable prompts, and public/student learning engagement.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Provenance RAG & Heritage Ethics",
        prompt:
          "Draft Abstract, Citation-Grounded Archival Architecture, Cultural Stewardship & Consent Framework, and Limitations.",
      },
    ],
  },
  page_97: {
    summary:
      "Automated conversion of textbooks and scientific papers into print-ready Braille (including Nemeth/UEB math), descriptive chart/table audio, and *easy-read* simplified editions.",
    welcomeMessage:
      "Welcome to **Project 17 (Group 5)**. Countless textbooks remain inaccessible to blind or print-disabled learners. Let's design affordable, human-reviewable multi-format conversion pipelines.",
    starterPrompts: [
      {
        category: "Accessibility Framework",
        label: "Define pedagogical alt-text & easy-read guidelines",
        prompt:
          "Define STEM *alt-text* standards (conveying chart structure without spoiling quiz answers) and *easy-read* simplification rules aligned with WCAG and UDL.",
      },
      {
        category: "Lightweight / Conversion Stack",
        label: "Design offline PDF -> MathML/Braille/TTS pipelines",
        prompt:
          "Design a modular local Python pipeline converting textbooks (layout/table/LaTeX parsing to MathML/Liblouis Braille, lightweight VLM chart descriptions, and controllable SSML narration).",
      },
      {
        category: "Learning / Inclusion Eval",
        label: "Plan Braille-reader QA audits & math error rates",
        prompt:
          "Draft an evaluation with blind readers and inclusive-ed teachers measuring math/table error rates, audio-vs-Braille comprehension, and editing time saved over manual transcription.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Conversion Pipeline & Equity Impact",
        prompt:
          "Draft Abstract, Multi-Format Accessibility Architecture, Human-in-the-Loop QA Protocol, and Educational Equity Statement.",
      },
    ],
  },
  page_98: {
    summary:
      "Balanced evaluation comparing short-term productivity gains against latent *deskilling*, reduced critical vigilance, and impaired error detection in AI-augmented knowledge work.",
    welcomeMessage:
      "Welcome to **Project 18 (Group 5)**. Measuring speed alone hides whether workers lose the independent expertise needed to catch subtle, plausible AI errors. Let's build rigorous dual-horizon evaluations.",
    starterPrompts: [
      {
        category: "Cognitive / Work Framework",
        label: "Formulate automation bias & latent deskilling dynamics",
        prompt:
          "Derive a conceptual model separating *immediate augmentation* from *latent deskilling*, including *cognitive vigilance* when reviewing plausible yet flawed AI drafts.",
      },
      {
        category: "Lightweight / Experiment Stack",
        label: "Design task sandboxes with controlled planted errors",
        prompt:
          "Design a prototype evaluation harness for realistic knowledge tasks (document review, technical writing, spreadsheet audits) injecting controlled *planted errors* to measure human catch rates.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan switchback/longitudinal speed vs retention studies",
        prompt:
          "Draft a two-phase randomized design (AI-assisted vs periodic unassisted blocks) comparing speed, output quality, AI-error detection, and novice-vs-expert divergence.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Measurement Framework & Org Design",
        prompt:
          "Draft Abstract, Productivity-Deskilling Trade-off Model, Experimental Matrix Template, and Organizational Safeguards.",
      },
    ],
  },
  page_99: {
    summary:
      "Cryptographically verifiable *open badges* and transparent AI-assisted evaluation of practical work portfolios offering trustworthy, degree-independent competency proof.",
    welcomeMessage:
      "Welcome to **Project 19 (Group 5)**. Attendance certificates rarely signal real job readiness. Let's design auditable, anti-gaming portfolio verification employers can trust.",
    starterPrompts: [
      {
        category: "Pedagogical / Competency Framework",
        label: "Design authentic portfolio evidence & process proofs",
        prompt:
          "Formulate competency-based portfolio standards (finished artifacts, design-decision logs, brief oral defenses) preserving authenticity in the generative AI era.",
      },
      {
        category: "Lightweight / Verification Stack",
        label: "Design Open Badges JSON-LD & auditable reviewers",
        prompt:
          "Design an open verifiable-credential architecture (Open Badges JSON-LD, artifact hashes, cryptographic signatures) plus a local Python reviewer assisting human assessors.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan assessor agreement & employer trust surveys",
        prompt:
          "Draft an evaluation comparing AI+assessor consensus to industry panels, testing portfolio-gaming resistance, and surveying hiring-manager trust for non-degree candidates.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Trust Architecture & Inclusion",
        prompt:
          "Draft Abstract, Verifiable Portfolio Pipeline, Anti-Gaming Safeguards, and Impact on Non-Traditional Learners.",
      },
    ],
  },
  page_100: {
    summary:
      "Comprehensive K-12/secondary-school curricula teaching AI concepts, fact verification, bias awareness, data privacy, and critical prompt engineering in both connected and low-resource classrooms.",
    welcomeMessage:
      "Welcome to **Project 20 (Group 5)** — the 100th project completing our directory! Teaching AI literacy goes beyond writing prompts: it equips young learners to verify claims, recognize bias, and protect privacy.",
    starterPrompts: [
      {
        category: "Pedagogical Framework",
        label: "Build a Grades 7–12 AI literacy progression matrix",
        prompt:
          "Design a progressive secondary curriculum (core concepts, critical prompting & fact-checking, bias/deepfake awareness, privacy ethics, and responsible design projects) requiring no prior programming.",
      },
      {
        category: "Lightweight / Offline Stack",
        label: "Design unplugged activities & safe local sandboxes",
        prompt:
          "Design paired *unplugged* classroom activities (zero-internet schools) alongside age-safe local LLM sandboxes and printable Markdown/JSON hallucination-audit worksheets.",
      },
      {
        category: "Learning / Workforce Eval",
        label: "Plan performance-based literacy & teacher-readiness checks",
        prompt:
          "Draft a performance-assessment protocol (spotting flawed AI claims, judging prompt privacy, crafting structured tasks) coupled with teacher confidence and training-load surveys.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Curriculum Matrix & Policy Brief",
        prompt:
          "Draft Abstract, Secondary AI Literacy Framework, Implementation Matrix (Low-Resource vs Connected Schools), and Policy Recommendations.",
      },
    ],
  },
};
