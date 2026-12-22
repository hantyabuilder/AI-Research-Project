import type { EnglishPageContent } from "./translationsEnGroup1";

export const GROUP7_EN: Record<string, EnglishPageContent> = {
  page_121: {
    summary:
      "Alternative credit scoring models leveraging non-traditional signals (mobile-money cash flows, utility payments, wholesale restock logs, and seasonal revenue patterns) to safely expand financing for unbanked micro-entrepreneurs.",
    welcomeMessage:
      "Welcome to **Project 01 (Group 7: AI for Economic Development, MSMEs & Financial Inclusion)**. Our team is ready to dissect credit information asymmetry, design privacy-preserving alternative credit scoring pipelines, build default and fairness validation protocols, and assemble a complete manuscript in `paperSections`.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze credit asymmetry & micro-enterprise collateral barriers",
        prompt:
          "Analyze structural barriers facing unbanked micro-entrepreneurs in accessing formal credit (lack of collateral, thin credit files, high underwriting costs) and formulate an economic framework for cash-flow-based alternative credit scoring.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design an offline-friendly, privacy-safe scoring pipeline",
        prompt:
          "Design a low-cost, low-bandwidth alternative credit scoring architecture using mobile-money, utility, and daily inventory signals, including gaming resistance, loan-officer explainability, and personal data protection.",
      },
      {
        category: "Impact & Metrics",
        label: "Build NPL, approval-rate & fairness evaluation protocols",
        prompt:
          "Create an out-of-time and out-of-region validation protocol measuring credit-access expansion, NPL/PD default ratios, underwriting cost per borrower, and gender/urban-rural approval disparities.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Edit all paperSections into a download-ready paper",
        prompt:
          "Synthesize all sections in `paperSections` into a formal, download-ready development-economics paper or policy brief complete with inclusive-credit recommendations and structured references.",
      },
    ],
  },
  page_122: {
    summary:
      "Automated bookkeeping from receipt photos and voice notes, simplified tax compliance, and short-term cash-flow forecasting to help MSMEs cut administrative overhead and prevent liquidity crunches.",
    welcomeMessage:
      "Welcome to **Project 02 (Group 7)**. Many viable MSMEs fail due to commingled cash records and poor liquidity visibility. Let's design practical bookkeeping and tax-compliance AI built for entry-level smartphones.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Examine tax-compliance burdens & MSME formalization costs",
        prompt:
          "Identify structural bookkeeping and tax-compliance bottlenecks for informal MSMEs and build an incentive framework showing how lightweight digital ledgers lower administrative costs and unlock formal banking.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design receipt OCR, voice entry & offline sync architecture",
        prompt:
          "Design an offline-first bookkeeping AI stack (receipt OCR, local voice entry, automated ledger tagging, parametric tax rules, and 30–90 day cash-flow forecasts) with a clean journal JSON schema.",
      },
      {
        category: "Impact & Metrics",
        label: "Design time-savings & cash-flow forecast impact trials",
        prompt:
          "Outline a cluster-RCT field protocol measuring weekly bookkeeping hours saved, transaction classification errors, cash-flow forecast MAPE, on-time tax filing, and MSME liquidity resilience.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft a complete MSME bookkeeping & tax automation paper",
        prompt:
          "Edit all `paperSections` into a formal, download-ready manuscript or policy brief on AI bookkeeping and cash-flow forecasting for MSME formalization.",
      },
    ],
  },
  page_123: {
    summary:
      "Low-compute, real-time fraud and scam detection tailored to mobile-money networks, cash-in/cash-out agents, and instant payment rails to protect low-income users from social engineering and account takeovers.",
    welcomeMessage:
      "Welcome to **Project 03 (Group 7)**. Trust underpins financial inclusion. Let's design real-time anti-fraud controls that catch scams accurately without unfairly freezing legitimate micro-merchant accounts.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze economic costs of scams vs false-positive exclusions",
        prompt:
          "Examine how mobile-money scams and social engineering erode trust among newly banked populations, and frame the trade-off between fraud loss prevention and merchant exclusion from false-positive freezes.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design a low-latency hybrid rule & transaction-graph detector",
        prompt:
          "Design a hybrid anomaly-detection architecture (deterministic rules + lightweight ML + mule-account graph features) for instant payments supporting USSD/offline merchants and human-in-the-loop review.",
      },
      {
        category: "Impact & Metrics",
        label: "Define AUPRC, false-block & recovery evaluation metrics",
        prompt:
          "Create a defensive simulation and evaluation protocol measuring extreme-imbalance AUPRC, legitimate MSME false-block rates, account recovery time, and prevented fraud loss per 100,000 transactions.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft an instant-payment consumer protection policy brief",
        prompt:
          "Edit all `paperSections` into a download-ready paper on inclusive payment security with dispute-resolution recommendations and structured references.",
      },
    ],
  },
  page_124: {
    summary:
      "Hyper-local demand forecasting using small-shop sales logs, holiday calendars, weather, and neighborhood price signals so micro-retailers minimize stockouts, perishable waste, and trapped working capital.",
    welcomeMessage:
      "Welcome to **Project 04 (Group 7)**. Micro-retailers operate on thin cash buffers and uncertain daily footfall. Our team is ready to design data-efficient hyper-local demand forecasting workflows.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze working-capital drag & perishable waste in micro-retail",
        prompt:
          "Analyze how demand volatility, staple stockouts, and fresh-goods spoilage erode small-retailer margins, and explain the economics of pooled neighborhood-level forecasting.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design a data-sparse pooled forecasting pipeline",
        prompt:
          "Design a cross-learning (hierarchical/pooled time-series) demand-forecasting architecture with simple WhatsApp/budget-POS inputs, calendar and weather signals, and offline-friendly daily restock cues.",
      },
      {
        category: "Impact & Metrics",
        label: "Build stockout, waste & cash-turnover field evaluation",
        prompt:
          "Create a multi-market field protocol measuring wMAPE/pinball loss, stockout frequency reduction, perishable waste savings, and inventory-turnover improvements.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Edit paperSections into an MSME inventory optimization paper",
        prompt:
          "Synthesize all sections in `paperSections` into a formal, download-ready manuscript on hyper-local demand forecasting for micro-retail resilience.",
      },
    ],
  },
  page_125: {
    summary:
      "Multilingual voice-based financial literacy and micro-investment guidance assistants (supporting local dialects) for informal workers with limited text literacy, protected by strict anti-misleading-advice guardrails.",
    welcomeMessage:
      "Welcome to **Project 05 (Group 7)**. Account ownership alone does not deliver financial well-being without literacy. Let's build an ethical, low-bandwidth multilingual voice advisor grounded in verified guidance.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Diagnose literacy, language & predatory-finance gaps",
        prompt:
          "Analyze financial-literacy gaps, script/language barriers, and exposure of low-income households to predatory lending or investment scams to anchor an inclusive voice-advisory framework.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design low-bandwidth ASR/TTS & advice safety guardrails",
        prompt:
          "Design a low-bandwidth multilingual voice dialog stack (IVR/WhatsApp audio/edge ASR-TTS) grounded via RAG on official regulator curricula, with hard guardrails against speculative return promises.",
      },
      {
        category: "Impact & Metrics",
        label: "Build longitudinal savings & scam-avoidance impact metrics",
        prompt:
          "Outline a longitudinal trial (baseline, 3 months, 6 months) tracking compounding/risk comprehension, separated savings habits, scam-resistance tests, and dialect Word Error Rate.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft a complete voice financial-inclusion paper",
        prompt:
          "Edit all `paperSections` into a formal, download-ready paper covering automated financial-guidance ethics, evaluation templates, conclusion, and references.",
      },
    ],
  },
  page_126: {
    summary:
      "AI-enabled supply-chain financing platforms (invoice factoring and purchase-order finance) verifying harvest contracts, delivery records, and institutional-buyer reliability to lower working-capital costs for smallholders.",
    welcomeMessage:
      "Welcome to **Project 06 (Group 7)**. Small farmers often borrow from informal middlemen at punishing rates due to delayed buyer settlements. Let's design transparent, evidence-backed value-chain financing.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze harvest liquidity gaps & informal lender margins",
        prompt:
          "Examine seasonal working-capital gaps for small farmers, reliance on high-interest middlemen, and how offtaker-anchored value-chain finance lowers effective borrowing costs.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design invoice factoring & contract-verification architecture",
        prompt:
          "Design an AI supply-chain financing platform integrating cooperative warehouse e-receipts, institutional-buyer validation, delivery-delay risk scoring, and direct digital disbursements.",
      },
      {
        category: "Impact & Metrics",
        label: "Simulate APR reductions & invoice cash-conversion cycles",
        prompt:
          "Create an impact protocol and cash-flow simulation measuring effective APR reductions, shorter cash conversion cycles, invoice default ratios, and net smallholder income per season.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft an agricultural supply-chain finance policy brief",
        prompt:
          "Edit all `paperSections` into a formal, download-ready paper or policy brief on AI-driven supply-chain financing for small farmers.",
      },
    ],
  },
  page_127: {
    summary:
      "Low-cost smartphone computer-vision grading and quality-control systems for agricultural commodities (coffee, cocoa, spices) and artisan goods to meet export standards and reduce lot rejections.",
    welcomeMessage:
      "Welcome to **Project 07 (Group 7)**. Objective producer-side grading prevents unfair price markdowns and cuts costly export rejections. Let's design an edge-ready quality-control workflow.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Examine quality markdown losses & export barriers for MSMEs",
        prompt:
          "Explain how quality-information asymmetry between producers and exporters creates arbitrary markdowns and rejected shipments, and frame a fair digital grading standard.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design offline mobile vision grading & QR lot certificates",
        prompt:
          "Design an offline smartphone inspection pipeline (lighting/color-card calibration, quantized defect detection, standardized grading rubric, and QR-verifiable lot hashes for buyers and lenders).",
      },
      {
        category: "Impact & Metrics",
        label: "Validate grader agreement & export price-premium gains",
        prompt:
          "Build a multi-cooperative validation protocol measuring Cohen's kappa against certified inspectors, shipment-rejection drops, producer price premiums, and per-kilogram inspection costs.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Edit paperSections into an AI export-grading manuscript",
        prompt:
          "Synthesize all `paperSections` into a download-ready paper on automated quality control and grading for artisan and agricultural exports.",
      },
    ],
  },
  page_128: {
    summary:
      "Economic modeling of Universal Basic Compute (UBC) grants for emerging-market startups, researchers, and tech MSMEs: quota design, anti-abuse governance, fiscal sustainability, and local innovation multipliers.",
    welcomeMessage:
      "Welcome to **Project 08 (Group 7)**. As GPU compute becomes a binding barrier to entry, can Universal Basic Compute grants be fiscally sound and genuinely boost emerging-economy innovation? Let's model it rigorously.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Model compute access gaps & UBC innovation multipliers",
        prompt:
          "Build a theoretical economic model of compute-cost barriers for emerging tech startups, compare cash grants vs UBC vouchers vs public compute clusters, and flag market-distortion risks.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design open GPU metering, quota & anti-abuse governance",
        prompt:
          "Design a transparent UBC allocation architecture using open-source schedulers, eligibility checks, anti-sybil/anti-resale controls, and public utilization telemetry.",
      },
      {
        category: "Impact & Metrics",
        label: "Simulate fiscal efficiency & startup survival outcomes",
        prompt:
          "Create a quasi-experimental evaluation plan (regression discontinuity at selection cutoffs) and fiscal cost-benefit template tracking product launches, 24-month survival, local model adoption, and public ROI.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft a Universal Basic Compute policy brief",
        prompt:
          "Edit all `paperSections` into a formal, download-ready technology-economics policy brief on UBC grants with allocation recommendations and references.",
      },
    ],
  },
  page_129: {
    summary:
      "Local AI management assistants for village-owned enterprises, cooperatives, and credit unions: transparent member ledgers, liquidity early-warning alerts, business-unit diagnostics, and automated annual meeting reports.",
    welcomeMessage:
      "Welcome to **Project 09 (Group 7)**. Cooperatives and village enterprises anchor rural economies but often struggle with manual bookkeeping and governance turnover. Let's build transparent, easy-to-run AI tools.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze governance & scale bottlenecks in rural cooperatives",
        prompt:
          "Diagnose structural hurdles facing credit unions and village enterprises (manual books, member delinquency, profit-sharing opacity, committee turnover) and build a collective-trust framework.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design offline-first ledgers & automated annual-report summaries",
        prompt:
          "Design a lightweight cooperative management stack (open double-entry ledger, liquidity/NPL early warnings, local-language dividend & annual-meeting report generator, and tamper-evident audit logs).",
      },
      {
        category: "Impact & Metrics",
        label: "Outline multi-village trials for efficiency & PAR30 health",
        prompt:
          "Design a multi-village pilot tracking monthly close-out hours saved, dividend calculation accuracy, PAR30 delinquency trends, member participation, and fee sustainability.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Edit paperSections into a cooperative AI manuscript",
        prompt:
          "Synthesize all `paperSections` into a download-ready paper or policy brief on local AI tooling for cooperatives and village enterprises.",
      },
    ],
  },
  page_130: {
    summary:
      "Algorithmic fairness auditing methodologies for micro-lending models to detect and mitigate proxy bias tied to gender, age, remote geography, or device ownership that could exclude creditworthy borrowers.",
    welcomeMessage:
      "Welcome to **Project 10 (Group 7)**. Alternative data can expand access—or quietly encode historical inequities if left unaudited. Let's build rigorous, operational fairness audits for micro-lending.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Expose gender & geographic proxy bias in micro-lending data",
        prompt:
          "Analyze how proxy features (phone model, usage hours, postal code, household asset ownership) create indirect bias against women and rural entrepreneurs, and compare competing fairness definitions.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design automated fairness audits & mitigation pipelines",
        prompt:
          "Design an operational audit workflow (proxy-correlation detection, demographic parity vs equalized odds vs calibration, lawful threshold tuning, and plain-language adverse-action notices).",
      },
      {
        category: "Impact & Metrics",
        label: "Test profitability vs credit-equity trade-offs",
        prompt:
          "Build a portfolio-simulation protocol measuring true-positive-rate shifts, NPL ratios, lender net returns, and approval-gap reductions across gender and rural-urban segments.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft a micro-lending fairness audit standard & paper",
        prompt:
          "Edit all `paperSections` into a formal, download-ready paper on algorithmic fairness audits in inclusive micro-lending.",
      },
    ],
  },
  page_131: {
    summary:
      "Generative AI marketing and e-commerce localization tools (clean product photos from basic cameras, authentic cultural storytelling, multilingual listings, and SEO) enabling rural craftsmen to reach global buyers without erasing local identity.",
    welcomeMessage:
      "Welcome to **Project 11 (Group 7)**. High-quality rural crafts often lose online sales due to poor photography and language barriers. Let's design localization tools that boost margins while preserving cultural authenticity.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze e-commerce entry barriers & craft authenticity risks",
        prompt:
          "Identify barriers keeping rural artisans out of global e-commerce (photo/copy skills, foreign languages, broker markups) and establish protections against cultural or geographical-indication misrepresentation.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design a low-data photo-to-multilingual-listing workflow",
        prompt:
          "Design a mobile-friendly catalog tool (non-destructive background cleanup preserving real texture, voice-note storytelling from artisans, export-market translation, and open marketplace export).",
      },
      {
        category: "Impact & Metrics",
        label: "Build A/B trials for CTR, conversion & return rates",
        prompt:
          "Design a cross-cluster A/B evaluation measuring click-through rate, order conversion, average selling price, listing prep time, and product-mismatch return rates.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Edit paperSections into an inclusive artisan marketing paper",
        prompt:
          "Synthesize all `paperSections` into a download-ready paper on ethical generative AI marketing for rural craftsmen.",
      },
    ],
  },
  page_132: {
    summary:
      "Predictive modeling of commodity price volatility (agriculture, fisheries, estate crops) using weather, regional stocks, exchange rates, and wholesale feeds to help smallholders time sales, storage, and crop diversification.",
    welcomeMessage:
      "Welcome to **Project 12 (Group 7)**. Post-harvest price swings can wipe out smallholder profits. Our team is ready to design uncertainty-calibrated price alerts delivered over SMS, radio, and voice.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze price-shock transmission & distress selling",
        prompt:
          "Examine global-to-local commodity price transmission, storage constraints driving distress selling, and how calibrated price forecasts strengthen smallholder bargaining power.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design probabilistic price-interval forecasts & SMS alerts",
        prompt:
          "Design a probabilistic forecasting pipeline (P10/P50/P90 uncertainty bands) fusing wholesale prices, weather, and harvest calendars, distributed via WhatsApp/SMS/community radio.",
      },
      {
        category: "Impact & Metrics",
        label: "Build rolling-origin calibration & net-margin evaluations",
        prompt:
          "Create a rolling-origin backtest and field protocol tracking prediction-interval coverage, CRPS, reductions in trough-price distress sales, and net margins after storage costs.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft a smallholder price-volatility protection brief",
        prompt:
          "Edit all `paperSections` into a formal, download-ready paper or policy brief on protecting smallholder producers from commodity price volatility.",
      },
    ],
  },
  page_133: {
    summary:
      "Automated contract review and early legal-aid chatbots for small business owners (shop leases, supplier terms, financing, labor agreements) that flag high-risk clauses in plain language and escalate to qualified legal counsel.",
    welcomeMessage:
      "Welcome to **Project 13 (Group 7)**. Small business owners frequently sign one-sided contracts because legal review is unaffordable. Let's design safe, private contract-flagging tools that augment—not replace—legal aid.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Diagnose legal-access gaps & MSME contract dispute costs",
        prompt:
          "Analyze economic losses from unequal legal access for MSMEs (punitive penalties, lease eviction risks, supplier arrears) and define clear boundaries between legal information and licensed counsel.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design private local RAG review & risk-clause escalation",
        prompt:
          "Design an offline-friendly contract-review stack (paper contract OCR, local-law RAG clause flagging, plain-language summaries, and mandatory escalation hooks to legal-aid organizations).",
      },
      {
        category: "Impact & Metrics",
        label: "Validate risky-clause recall & hallucination safeguards",
        prompt:
          "Build a lawyer-annotated benchmark protocol measuring high-risk clause recall/precision, statutory-citation hallucination rates, owner comprehension, and initial consultation cost savings.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Edit paperSections into an MSME legal-aid AI paper",
        prompt:
          "Synthesize all `paperSections` into a download-ready paper or policy brief on automated contract review and legal protection for small businesses.",
      },
    ],
  },
  page_134: {
    summary:
      "AI last-mile route optimization and shared-freight / backhaul matching to lower distribution costs for essential goods and village produce across remote networks with poor road and signal infrastructure.",
    welcomeMessage:
      "Welcome to **Project 14 (Group 7)**. High rural freight costs inflate consumer staples while depressing farm-gate prices. Let's design low-bandwidth shared-freight routing tailored to rural realities.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze rural logistics penalties & empty-backhaul waste",
        prompt:
          "Examine how fragmented shipments, seasonal road disruptions, and empty return trips drive urban-rural price wedges, and frame fair shared-freight tariff splitting among MSMEs.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design a low-bandwidth VRP & backhaul-matching solver",
        prompt:
          "Design an offline-tolerant VRP and shared-freight engine accounting for seasonal road passability, mixed local vehicle/boat capacity, backhaul consolidation, and SMS/lightweight dispatch.",
      },
      {
        category: "Impact & Metrics",
        label: "Simulate ton-km cost drops, load factor & emissions",
        prompt:
          "Create a rural network simulation and pilot protocol measuring cost per ton-km, vehicle load-factor gains, on-time delivery, and fuel-emission reductions.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft a rural shared-freight optimization manuscript",
        prompt:
          "Edit all `paperSections` into a formal, download-ready paper on last-mile logistics optimization and shared freight for rural distribution.",
      },
    ],
  },
  page_135: {
    summary:
      "Econometric frameworks measuring the macroeconomic impact of AI adoption across service-based developing economies (BPO, tourism, retail, finance, logistics): labor productivity, digital trade balances, wage inequality, and MSME spillovers.",
    welcomeMessage:
      "Welcome to **Project 15 (Group 7)**. AI reshapes service-led emerging economies very differently from industrial leaders. Let's build causal, hype-free macroeconomic measurement frameworks.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Build a task-based productivity & service-export framework",
        prompt:
          "Formulate a task-based macroeconomic framework for service-oriented developing economies (BPO, retail, finance, tourism) separating augmentation, export-substitution risk, and distributional wage shifts.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design open high-frequency AI-adoption indicator pipelines",
        prompt:
          "Design a low-cost, privacy-preserving data pipeline combining firm surveys, job postings, digital payment/service-export flows, and MSME adoption indicators into reproducible indices.",
      },
      {
        category: "Impact & Metrics",
        label: "Outline causal DiD/IV & GDP sensitivity strategies",
        prompt:
          "Specify an econometric identification strategy (sector-level difference-in-differences, shift-share IV, sensitivity checks) estimating TFP, service-GDP growth, youth employment, and real wages.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Edit paperSections into a macroeconomic AI policy brief",
        prompt:
          "Synthesize all `paperSections` into a download-ready development-economics paper or policy brief with fiscal and workforce-policy implications.",
      },
    ],
  },
  page_136: {
    summary:
      "AI-assisted philanthropic impact valuation combining recipient voice/text reports, aggregated transaction proof, and local economic indicators to cut reporting burdens while preventing *impact washing*.",
    welcomeMessage:
      "Welcome to **Project 16 (Group 7)**. Micro-grant programs either spend heavily on manual audits or lose sight of real outcomes. Let's design accountable impact tracking that respects beneficiaries' time and privacy.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Diagnose attribution gaps, impact washing & audit overhead",
        prompt:
          "Critique traditional micro-grant monitoring (self-report bias, costly manual audits, output vs outcome fixation) and formulate a Theory of Change with cost-per-outcome valuation.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design voice-intake tracking & de-identified donor dashboards",
        prompt:
          "Design a lightweight impact pipeline (WhatsApp/voice grantee updates, structured outcome extraction, duplicate-anomaly screening, and privacy-preserving aggregate dashboards for funders).",
      },
      {
        category: "Impact & Metrics",
        label: "Build random-audit verification & SROI evaluation protocols",
        prompt:
          "Design a mixed-methods validation protocol (random human audit samples + comparison cohorts) tracking admin-overhead drops, outcome-classification accuracy, and SROI estimates.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft an AI philanthropic impact-valuation brief",
        prompt:
          "Edit all `paperSections` into a formal, download-ready paper or policy brief on transparent micro-grant impact valuation using AI.",
      },
    ],
  },
  page_137: {
    summary:
      "Decentralized identity (DID / Verifiable Credentials) and AI-verified reputation systems for informal-sector workers (couriers, tradespeople, domestic and gig workers) so work histories become portable rather than trapped on single platforms.",
    welcomeMessage:
      "Welcome to **Project 17 (Group 7)**. Millions of informal workers lose their reputation when switching platforms or applying for credit. Let's design portable, privacy-safe identity and appealable reputation systems.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze reputation lock-in & signaling costs for informal labor",
        prompt:
          "Analyze how lacking portable work histories traps informal workers (platform lock-in, thin credit files) and define an economic framework for fair, contestable, time-decaying reputation credentials.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design portable DID/VC wallets & fake-review detection",
        prompt:
          "Design a lightweight decentralized-identity stack (DID, selective-disclosure Verifiable Credentials, social-recovery mobile wallets) paired with AI collusion/fake-review screening.",
      },
      {
        category: "Impact & Metrics",
        label: "Test cross-platform job access, credit & manipulation resistance",
        prompt:
          "Create a simulation and pilot protocol measuring cross-platform hiring gains, borrowing-cost reductions, resistance to review collusion, and safeguards against permanent exclusion.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Edit paperSections into an informal-worker DID paper",
        prompt:
          "Synthesize all `paperSections` into a download-ready paper or policy brief on decentralized identity and AI-verified reputation for informal workers.",
      },
    ],
  },
  page_138: {
    summary:
      "Dynamic parametric micro-insurance pricing models (using open rainfall, flood, extreme-heat, and satellite data) for climate-vulnerable small businesses to enable rapid payouts, affordable premiums, and low *basis risk*.",
    welcomeMessage:
      "Welcome to **Project 18 (Group 7)**. A single flood or heatwave can wipe out uninsured micro-enterprises. Let's model fair, transparent parametric micro-insurance with fast mobile-money payouts.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze climate protection gaps & parametric basis risk",
        prompt:
          "Examine why traditional indemnity insurance fails climate-exposed MSMEs (high loss-adjuster costs, unaffordable premiums, moral hazard) and frame parametric designs that minimize basis risk.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design dynamic weather-indexed pricing & auto-payout flows",
        prompt:
          "Design a dynamic pricing architecture driven by open weather/satellite indices, transparent local payout triggers, mobile-money micro-premium collection, and automated claim settlement.",
      },
      {
        category: "Impact & Metrics",
        label: "Run actuarial stress tests, loss ratios & payout-speed metrics",
        prompt:
          "Build a historical weather backtest and solvency stress-test protocol tracking basis-risk rates, loss ratios, premium affordability relative to MSME cash flows, payout speed, and renewal rates.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft a climate micro-insurance pricing manuscript",
        prompt:
          "Edit all `paperSections` into a formal, download-ready paper or policy brief on dynamic micro-insurance pricing for climate-vulnerable MSMEs.",
      },
    ],
  },
  page_139: {
    summary:
      "AI tourism route optimization balancing ecological carrying capacity, traveler preferences, and fair spending redistribution to rural villages, homestays, local eateries, and artisans beyond congested hubs.",
    welcomeMessage:
      "Welcome to **Project 19 (Group 7)**. Tourism revenue often clusters in single hotspots while surrounding villages bear traffic and congestion. Let's design route optimization that distributes economic value sustainably.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze overtourism, leakage & rural carrying capacity",
        prompt:
          "Examine *overtourism* and economic leakage from host communities, then formulate a redistribution framework channeling visitor spending toward village MSMEs within ecological carrying limits.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design a multi-objective route engine favoring rural MSMEs",
        prompt:
          "Design a multi-objective tourism route recommender (travel time, site capacity caps, village-spread diversity, local transit access) with low-friction WhatsApp inventory updates for homestays and artisans.",
      },
      {
        category: "Impact & Metrics",
        label: "Simulate spending Gini, village income & visitor satisfaction",
        prompt:
          "Build a spatial simulation and field protocol tracking concentration drops (visit Gini/entropy), participating village MSME revenue gains, traveler satisfaction, and ecological pressure.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Edit paperSections into an inclusive rural-tourism paper",
        prompt:
          "Synthesize all `paperSections` into a download-ready paper or policy brief on AI-driven tourism route optimization for rural economic equity.",
      },
    ],
  },
  page_140: {
    summary:
      "On-premise/air-gapped local AI extensions for open-source core banking platforms (such as Apache Fineract/Mifos) at community microfinance institutions: ledger anomaly checks, field-officer copilots, local KYC extraction, and portfolio monitoring.",
    welcomeMessage:
      "Welcome to **Project 20 (Group 7)**. Community microfinance institutions need operational intelligence without sacrificing member data sovereignty or paying steep cloud fees. Let's architect local AI extensions for open core banking.",
    starterPrompts: [
      {
        category: "Development Economics",
        label: "Analyze MFI IT costs & community data sovereignty",
        prompt:
          "Examine vendor lock-in, high IT overhead, and staffing constraints at community microfinance institutions, and show how open-source core banking paired with local AI lowers service costs for low-income borrowers.",
      },
      {
        category: "Inclusive FinTech",
        label: "Design local AI extensions for Apache Fineract/Mifos",
        prompt:
          "Design a modular, offline-capable extension stack integrating with open core banking via REST/webhooks (read-only audit mirror, on-premise LLM, local KYC extraction, human-in-the-loop officer copilot, strict RBAC).",
      },
      {
        category: "Impact & Metrics",
        label: "Evaluate 3-year TCO, officer efficiency & zero-egress compliance",
        prompt:
          "Outline an MFI pilot protocol measuring 3-year TCO savings, KYC/loan-review time saved, reconciliation anomaly accuracy, and zero-data-egress privacy verification.",
      },
      {
        category: "Manuscript / Policy Brief",
        label: "Draft a complete open-source core banking AI paper",
        prompt:
          "Edit all `paperSections` into a formal, download-ready paper or policy brief featuring reference architecture, conclusion, and structured references.",
      },
    ],
  },
};
