import type { EnglishPageContent } from "./translationsEnGroup1";

export const GROUP3_EN: Record<string, EnglishPageContent> = {
  page_41: {
    summary:
      "Lightweight computer vision models (INT8 quantized MobileNet/ViT-tiny) running on low-cost smartphones or microcontrollers to detect early crop disease symptoms offline on smallholder farms.",
    welcomeMessage:
      "Welcome to **Project 01 (Group 3: AI for Agriculture, Food Security & Climate)**. Our team is ready to tackle variable outdoor lighting, *domain shift* across local cultivars, offline compute budgets, and agronomic validation with field extension workers.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Map pathology symptoms & disease-triggering climate drivers",
        prompt:
          "Formulate the relationships between microclimate drivers (leaf wetness duration, temperature, humidity), crop phenology, and early visual symptoms of fungal, bacterial, and viral diseases. Explain distribution biases between lab datasets and smallholder fields.",
      },
      {
        category: "Edge-AI Architecture",
        label: "Design an offline INT8 classification pipeline & power budget",
        prompt:
          "Design an offline inference pipeline using INT8 TFLite/ONNX (model pruning, blur/glare image quality gate, and local result caching) for low-cost phones or ESP32-S3/Raspberry Pi Zero, including a Python latency and memory benchmark script.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan multi-season validation with plant pathologists",
        prompt:
          "Draft a multi-site, multi-season, cross-cultivar field trial comparing Edge-AI predictions against pathologist/PCR *ground-truth* diagnoses, reporting critical-class sensitivity, false-positive rate, and smallholder usability metrics.",
      },
      {
        category: "Paper Draft",
        label: "Draft Problem Formulation & Field Deployment sections",
        prompt:
          "Draft Markdown-ready Abstract, Problem Formulation, Offline Edge Architecture, and Smallholder Equity/Limitations sections for the Research Draft.",
      },
    ],
  },
  page_42: {
    summary:
      "Plot-scale weather forecasting (canopy temperature, relative humidity, wind, evapotranspiration) using Graph Neural Networks fusing DEM topography, NWP grids, and low-cost weather stations.",
    welcomeMessage:
      "Welcome to **Project 02 (Group 3)**. Hyper-local agricultural microclimates vary sharply with elevation, canopy cover, and sparse station spacing. Let's build a physically calibrated, low-power spatiotemporal model.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Formulate spatiotemporal graphs & energy-balance constraints",
        prompt:
          "Derive a hyper-local weather graph formulation (edge weights from distance, DEM elevation gradient, prevailing wind, and canopy roughness) with physics constraints (radiation balance / Penman-Monteith evapotranspiration) for 1–72 hour GNN forecasting.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design solar micro-weather nodes & LoRaWAN telemetry",
        prompt:
          "Design a solar-powered micro-weather station network (BME680/SHT4x, anemometer, radiation sensor) with LoRaWAN packet compression, flash buffering during outages, and a daily energy budget calculation.",
      },
      {
        category: "Field Trial Protocol",
        label: "Design leave-one-station-out CV against NWP baselines",
        prompt:
          "Create a spatiotemporal evaluation protocol (leave-one-station-out CV and rolling-origin temporal split) comparing the GNN against kriging, persistence, and bias-corrected NWP baselines using RMSE, CRPS, and calibration skill.",
      },
      {
        category: "Paper Draft",
        label: "Draft Methodology & Uncertainty Quantification",
        prompt:
          "Write Markdown drafts for Methodology, Physics-Informed Graph Construction, Evaluation Matrix Template, and Uncertainty Limitations.",
      },
    ],
  },
  page_43: {
    summary:
      "NPK and micronutrient fertilizer recommendation systems combining soil probes, satellite spectra, and crop-yield response curves to curb nitrogen/phosphorus runoff without sacrificing productivity.",
    welcomeMessage:
      "Welcome to **Project 03 (Group 3)**. Our focus is balancing farm profitability with watershed protection against excess fertilizer runoff through uncertainty-aware soil nutrient modeling.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model NPK soil balance & nitrate-leaching risk",
        prompt:
          "Formulate soil nutrient dynamics (N, P, K, pH, organic matter, cation exchange capacity) and estimate *nitrate leaching*/runoff risk under rainfall and soil texture variations, with a multi-objective yield-vs-runoff optimization.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Integrate EC/pH/moisture probes & field calibration",
        prompt:
          "Design a low-cost soil sensing stack (dielectric moisture, EC, pH, temperature, optional portable VIS-NIR) with sensor drift checks, temperature compensation, and an offline recommendation interface.",
      },
      {
        category: "Field Trial Protocol",
        label: "Design an RCBD fertilizer trial vs farmer practice",
        prompt:
          "Create a Randomized Complete Block Design (RCBD) comparing AI-recommended dosing, national standard rates, and farmer practice (control), measuring yield (t/ha), Nitrogen Use Efficiency (NUE), and drainage water NO₃⁻.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Optimization Model & Policy Impact",
        prompt:
          "Draft Abstract, Multi-Objective Fertilizer Optimization, Environmental Runoff Assessment, and Farmer Adoption Recommendations in Markdown.",
      },
    ],
  },
  page_44: {
    summary:
      "Coordinated autonomous drone swarms with onboard computer vision and acoustic detection to monitor reforestation seedling survival and flag illegal logging in hard-to-reach forest zones.",
    welcomeMessage:
      "Welcome to **Project 04 (Group 3)**. We are investigating energy-aware coverage planning, canopy RGB/multispectral fusion, and safe, community-respecting forest monitoring governance.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Formulate seedling survival & canopy-disturbance metrics",
        prompt:
          "Formulate reforestation monitoring indicators (canopy cover, NDVI/ExG indices, seedling survival by slope class) and probabilistic detection of new canopy gaps and illegal logging from multi-date orthomosaics.",
      },
      {
        category: "Edge-AI & Swarm Stack",
        label: "Design battery-aware path planning & offline mesh relays",
        prompt:
          "Design an autonomous swarm architecture (coverage path planning under wind/battery constraints, onboard anomaly detection on a low-power companion board, and store-and-forward mesh relay to ranger outposts without cellular coverage).",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan field accuracy audits & false-alarm evaluation",
        prompt:
          "Build a field validation protocol across replanted plots and secondary forest: manual transect verification, canopy-change precision/recall, chainsaw false-alarm rates, and flight safety / community consent procedures.",
      },
      {
        category: "Paper Draft",
        label: "Draft System Design & Conservation Ethics",
        prompt:
          "Draft Introduction, Cooperative Swarm Architecture, Field Safety & Community Governance, and Conclusion in Markdown.",
      },
    ],
  },
  page_45: {
    summary:
      "Predictive post-harvest loss modeling for perishable crops combining harvest forecasts, cold-chain temperature/humidity logs, seasonal road conditions, and distribution routing optimization.",
    welcomeMessage:
      "Welcome to **Project 05 (Group 3)**. Food loss in developing regions often stems from mistimed harvests, transit delays, and cold-chain gaps. Let's build pragmatic predictive models suited for local cooperatives and markets.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model Arrhenius spoilage kinetics & harvest weather effects",
        prompt:
          "Derive a shelf-life decay model driven by temperature, relative humidity, and mechanical shock for tropical perishables, coupled with a multi-period network flow optimization from farms to regional markets.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design low-cost cold-chain loggers & offline alerts",
        prompt:
          "Design a low-cost temperature-humidity-vibration logger architecture for crates and rural cold rooms (BLE/LoRa + local buffering) with a Python ingestion pipeline and threshold alert logic for cooperative managers.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan a pilot study on weight loss & farmer revenue",
        prompt:
          "Design a comparative corridor pilot (historical baseline vs prediction-guided routing/scheduling) tracking percent weight/quality loss, transit duration, farm-gate price variance, and peak-season controls.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Supply Network Model & Limitations",
        prompt:
          "Draft Abstract, Predictive Spoilage & Routing Model, Data Constraints in Developing Regions, and Socio-Economic Impact Template in Markdown.",
      },
    ],
  },
  page_46: {
    summary:
      "Machine learning and physics-surrogate optimization for anaerobic co-digestion (biogas yield) and biochar pyrolysis (long-term soil carbon stability) under heterogeneous agricultural feedstocks.",
    welcomeMessage:
      "Welcome to **Project 06 (Group 3)**. Agricultural biomass shifts across seasons and regions. Our team can help model reactor stability, biochar quality, and sensor-frugal control loops.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model C/N ratios, CH₄ yield & biochar carbon stability",
        prompt:
          "Formulate relationships between feedstock composition (C/N ratio, moisture, lignin/cellulose), reactor temperature/residence time, biogas (CH₄) output, and biochar H/Corg ratio as a proxy for long-term carbon stability.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design closed-loop monitoring & digester soft-sensors",
        prompt:
          "Design a village-scale digester/pyrolysis monitoring stack (Type-K thermocouples, pH, gas pressure, biogas flowmeter, plus ML *soft-sensors* estimating VFA/alkalinity) and a Python safe Bayesian optimization script.",
      },
      {
        category: "Field Trial Protocol",
        label: "Create a DoE plan for temperature, blends & lab validation",
        prompt:
          "Draft a Design of Experiments (Box-Behnken or factorial) across biomass blends, covering reproducibility runs, lab verification of gas/biochar quality, and net energy-carbon balance accounting.",
      },
      {
        category: "Paper Draft",
        label: "Draft Process Modeling & Life-Cycle Considerations",
        prompt:
          "Draft Abstract, Hybrid ML-Process Modeling, Experimental Matrix Template, and Life-Cycle Emissions Caveats in Markdown.",
      },
    ],
  },
  page_47: {
    summary:
      "Non-invasive early detection of respiratory illness, mastitis, heat stress, and discomfort in livestock by fusing barn acoustics (coughing, vocalizations) with infrared thermal anomaly imaging.",
    welcomeMessage:
      "Welcome to **Project 07 (Group 3)**. Continuous livestock welfare monitoring without stressing animals requires separating noisy barn backgrounds from subtle thermal and vocal cues.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Link heat-stress THI, thermography & vocal spectra",
        prompt:
          "Formulate links between the Temperature-Humidity Index (THI), eye/udder/ear surface temperatures corrected for emissivity and airflow, and acoustic spectral shifts (MFCC/mel-spectrogram) during heat stress or respiratory infection.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design dust-resistant audio-thermal edge monitoring nodes",
        prompt:
          "Design a non-invasive barn node (ammonia/dust-protected MEMS mic + low-res MLX90640 thermal array), onboard fan-noise suppression, and a Python multimodal anomaly-fusion pipeline.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan veterinary validation & false-alert control",
        prompt:
          "Draft a multi-barn field validation protocol with veterinarian clinical checks as *ground truth*, measuring early-warning lead time before visible symptoms and false-alerts per 100 head/day.",
      },
      {
        category: "Paper Draft",
        label: "Draft Multimodal Framework & Animal Welfare Ethics",
        prompt:
          "Draft Introduction, Acoustic-Thermal Fusion Architecture, Veterinary Validation Protocol, and Animal Welfare Statement in Markdown.",
      },
    ],
  },
  page_48: {
    summary:
      "Fusing optical imagery, cloud-penetrating SAR radar, thermal hotspots, and groundwater-table sensors to predict subsurface peatland fire risk and guide canal-blocking operations.",
    welcomeMessage:
      "Welcome to **Project 08 (Group 3)**. Tropical peatlands store vast carbon stocks and burn underground when water tables drop. Let's focus on cloud-resilient Earth observation and actionable hydrological early warnings.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model water-table thresholds & SAR soil-moisture signals",
        prompt:
          "Formulate relationships between peat groundwater table depth, organic fuel moisture, surface drought indices, Sentinel-1 SAR backscatter (VV/VH), and thermal anomalies for subsurface *smoldering* fire risk prediction.",
      },
      {
        category: "Edge-AI & EO Stack",
        label: "Design solar piezometer IoT & satellite ingest pipelines",
        prompt:
          "Design an integration stack combining solar piezometer water-table loggers (LoRa/satellite fallback) with an automated Python pipeline merging SAR/optical rasters into daily fire-risk maps.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan spatial-block validation & canal-block impact tests",
        prompt:
          "Create a strict spatiotemporal validation protocol (spatial-block CV avoiding hotspot leakage) measuring 7–30 day early-warning precision/recall and groundwater stabilization after canal blocking.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Data Fusion & Operational Policy",
        prompt:
          "Draft Abstract, Multi-Sensor Satellite & Piezometer Methodology, Spatial Validation Protocol, and Peatland Policy Integration in Markdown.",
      },
    ],
  },
  page_49: {
    summary:
      "Guided generative AI and crop-growth simulation workflows to explore trait combinations and drought/heat stress scenarios for breeding climate-resilient staple crops responsibly.",
    welcomeMessage:
      "Welcome to **Project 09 (Group 3)**. Modern breeding bridges genomics, phenotyping, and future climate ensembles. Let's keep generative simulations tightly grounded in biological constraints and real multi-environment trials.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model Genotype × Environment × Climate (G×E) interactions",
        prompt:
          "Derive a G×E modeling framework linking physiological crop traits (water-use efficiency, flowering heat tolerance, harvest index) to extreme-climate projections and *generative scenario sampling*.",
      },
      {
        category: "Edge-AI & Data Stack",
        label: "Design field phenotyping & local hybrid simulation flows",
        prompt:
          "Design a workflow feeding low-cost field phenotyping sensors (RGB/multispectral cameras, canopy temperature loggers) into a local workstation for candidate simulation without exposing sensitive genomic datasets.",
      },
      {
        category: "Field Trial Protocol",
        label: "Structure staged validation from simulation to MET plots",
        prompt:
          "Draft a staged validation protocol from *in silico* screening to controlled greenhouse drought stress and Multi-Environment Trials (MET), benchmarking against conventional breeding baselines and preserving local genetic diversity.",
      },
      {
        category: "Paper Draft",
        label: "Draft Methodology, Validation Gaps & Biosafety",
        prompt:
          "Draft Abstract, Generative G×E Simulation Framework, Experimental Validation Roadmap, and Ethics/Biodiversity Governance Statement.",
      },
    ],
  },
  page_50: {
    summary:
      "Safe Reinforcement Learning and low-cost soil moisture IoT scheduling for precision irrigation, saving water and pumping energy while preventing drought stress during critical crop stages.",
    welcomeMessage:
      "Welcome to **Project 10 (Group 3)**. Unconstrained RL risks damaging real crops during exploration. We will combine physics-grounded simulation with deterministic soil-moisture *safety shields*.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Formulate a root-zone water-balance MDP & safe reward",
        prompt:
          "Formulate irrigation scheduling as a Constrained MDP with root-zone water balance (rainfall, ETc evapotranspiration, deep percolation, field capacity, wilting point) and a reward balancing water/energy savings against yield risk.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design solar latching-valve controllers & failsafe edge logic",
        prompt:
          "Design a solar drip-irrigation IoT stack (calibrated capacitive soil probes, latching solenoid valves, local *rule-based failsafe* on sensor fault) plus a lightweight Python Gymnasium simulation skeleton.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan A/B trials measuring Water Use Efficiency (WUE)",
        prompt:
          "Create a full-season field trial comparing Safe-RL, fixed-timer schedules, and moisture-threshold rules, evaluating Water Use Efficiency (kg/m³), pump electricity, and root-zone moisture variance.",
      },
      {
        category: "Paper Draft",
        label: "Draft Problem Formulation, Safety Shield & Results Template",
        prompt:
          "Draft Abstract, Constrained MDP & Safety Shield Design, Field Trial Protocol, and Results Table Template in Markdown.",
      },
    ],
  },
  page_51: {
    summary:
      "Transparent MRV (*Monitoring, Reporting, Verification*) auditing of mangrove and tropical forest blue-carbon stocks using LiDAR/SAR/optical fusion, allometric equations, and uncertainty propagation.",
    welcomeMessage:
      "Welcome to **Project 11 (Group 3)**. Credible carbon auditing depends on honest uncertainty bounds across both above-ground biomass and deep sediment carbon. Let's design an auditable MRV workflow that respects coastal communities.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Derive allometric biomass & Monte Carlo carbon uncertainty",
        prompt:
          "Formulate above-ground biomass (AGB) and conservative *soil organic carbon* (SOC) estimation for mangroves using LiDAR/GEDI canopy height, SAR backscatter, and optical indices, with Monte Carlo error propagation.",
      },
      {
        category: "Edge-AI & MRV Stack",
        label: "Design offline field-plot capture & auditable manifests",
        prompt:
          "Design a reproducible MRV pipeline (offline DBH/species field logging with geotags, photo integrity checksums, and Python raster-fusion scripts outputting confidence intervals for open audits).",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan stratified sampling plots & cross-region checks",
        prompt:
          "Draft a stratified sampling protocol (tidal zone, stand age, dominant mangrove species) for satellite calibration without spatial bias, reporting relative bias and 90% prediction intervals.",
      },
      {
        category: "Paper Draft",
        label: "Draft MRV Methodology, Uncertainty & Governance",
        prompt:
          "Draft Abstract, Automated MRV Architecture, Uncertainty Budget Table, and Community Safeguards & Carbon Integrity Statement.",
      },
    ],
  },
  page_52: {
    summary:
      "Combining AIS/VMS vessel tracks, radar SAR (dark-vessel detection), and ocean health indicators (SST, chlorophyll, underwater acoustics) to monitor marine ecosystems and detect IUU fishing.",
    welcomeMessage:
      "Welcome to **Project 12 (Group 3)**. Separating illegal fishing from legitimate transit or small-scale artisanal fishers requires spatiotemporal context and strong false-positive safeguards.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model AIS track anomalies & sensitive marine zones",
        prompt:
          "Formulate behavioral indicators for potential IUU fishing (AIS-off *dark gaps*, trawling/transshipment speed signatures, MPA proximity) integrated with oceanographic drivers (SST, chlorophyll-a, upwelling) shaping fish stocks.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design AIS-SAR correlation & solar hydrophone buoys",
        prompt:
          "Design a maritime data-fusion pipeline (matching SAR vessel detections to AIS pings with speed/time tolerances) plus a conceptual solar hydrophone/temperature buoy for shallow protected reefs.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan precision-recall & artisanal-fisher bias audits",
        prompt:
          "Create a validation protocol using patrol logs and port landings as partial *ground truth* (positive-unlabeled setting), auditing false-positive rates on cargo/small-scale vessels and requiring *human-in-the-loop* review.",
      },
      {
        category: "Paper Draft",
        label: "Draft Detection Framework & Maritime Ethics",
        prompt:
          "Draft Abstract, Multi-Modal Maritime Monitoring, False-Alarm Safeguards, and Small-Scale Fisher Equity Considerations.",
      },
    ],
  },
  page_53: {
    summary:
      "Adaptive control of LED lighting (DLI/spectrum), HVAC/dehumidification, and recirculating hydroponic nutrients in urban vertical farms using Deep RL constrained by electricity pricing and plant physiology.",
    welcomeMessage:
      "Welcome to **Project 13 (Group 3)**. Vertical farms save land and water, but lighting and HVAC electricity dominate operating costs. Let's explore constrained control policies that lower kWh per kilogram of yield.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model photosynthesis, VPD, HVAC load & power tariffs",
        prompt:
          "Formulate indoor growing-chamber dynamics (air temperature, humidity, VPD, CO₂, net photosynthesis vs LED spectrum/PPFD) coupled with HVAC/dehumidification power equations in a kWh/kg cost objective.",
      },
      {
        category: "Edge-AI & Control Stack",
        label: "Design local PLC/edge controllers with physiological limits",
        prompt:
          "Design a hybrid control stack (local edge/server running DRL/MPC alongside *hard interlocks* for VPD, temperature, EC, and pH on a PLC/MCU) and a Python multi-tier chamber simulator skeleton.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan paired-chamber trials: DRL vs PID/rule-based",
        prompt:
          "Create a paired-chamber comparison protocol testing constrained DRL against fixed-lighting and PID/MPC baselines, tracking kWh/kg fresh weight, L water/kg, tipburn incidence, and nutrient consistency.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Energy Model & Urban Food Assessment",
        prompt:
          "Draft Abstract, Coupled Climate-Energy Optimization Model, Experimental Setup, and Economic Feasibility Caveats in Markdown.",
      },
    ],
  },
  page_54: {
    summary:
      "Multi-modal early warning systems for flash floods and landslides integrating weather radar, satellite precipitation, soil moisture, slope vibration, and elevation models to maximize evacuation lead time.",
    welcomeMessage:
      "Welcome to **Project 14 (Group 3)**. In hazard-prone tropical regions, life-saving alerts depend on storm-resilient sensors, offline failover pathways, and clear action thresholds for rural communities.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model rainfall-saturation thresholds & slope stability",
        prompt:
          "Formulate a hybrid hydrological-geotechnical model (antecedent cumulative rainfall, topographic wetness index TWI, *infinite-slope* safety factor, and catchment hydrograph) fusing radar, satellite, and ground gauges.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design storm-resilient sensors & offline siren failover",
        prompt:
          "Design a disaster-resilient warning architecture (tipping-bucket rain gauges, solar slope tiltmeters/piezometers, ridge LoRa repeaters, edge scoring, and automatic village siren triggers when backhaul drops).",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan historical hindcasting & lead-time metrics",
        prompt:
          "Draft an event-based temporal-split hindcasting protocol across historical flood/landslide events, reporting Probability of Detection (POD), False Alarm Ratio (FAR), Critical Success Index (CSI), and evacuation lead-time distribution.",
      },
      {
        category: "Paper Draft",
        label: "Draft Hazard Modeling & Community Alert Design",
        prompt:
          "Draft Abstract, Multi-Modal Hazard Fusion, Failure-Safe Alert Architecture, and Last-Mile Risk Communication in Markdown.",
      },
    ],
  },
  page_55: {
    summary:
      "Spatial and quality-aware matching of seasonal agricultural waste (husks, straw, empty fruit bunches, pomace) with industrial upcyclers using supply forecasts, chemical specs, and low-emission logistics.",
    welcomeMessage:
      "Welcome to **Project 15 (Group 3)**. Agricultural waste circularity breaks down when supply is fragmented, seasonal, and costly to haul. Let's build realistic matching and logistics optimization models.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model crop-residue stocks & avoided open-burn emissions",
        prompt:
          "Formulate seasonal residue-supply estimation from harvested area and residue-to-product ratios, alongside net emissions accounting (avoided open-burning emissions minus collection/haulage emissions).",
      },
      {
        category: "Edge-AI & Platform Stack",
        label: "Design cooperative matching & low-cost route optimization",
        prompt:
          "Design an offline-friendly matching architecture (moisture/ash quality schema, MILP/graph matching between farms and upcyclers, and a Python multi-stop collection routing script minimizing cost per ton).",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan a pilot evaluating uptake & farmer net income",
        prompt:
          "Create a regional commodity-hub pilot protocol measuring material spec compliance, industrial *match fill rate*, net added farmer income, and non-technical adoption barriers.",
      },
      {
        category: "Paper Draft",
        label: "Draft Platform Design, LCA & Economic Analysis",
        prompt:
          "Draft Abstract, Matching Optimization Formulation, Avoided-Emissions Assessment Template, and Stakeholder Governance in Markdown.",
      },
    ],
  },
  page_56: {
    summary:
      "Pond/cage water-quality monitoring (dissolved oxygen, pH, ammonia, temperature) paired with surface/underwater computer vision feeding optimization to cut feed waste and eutrophication.",
    welcomeMessage:
      "Welcome to **Project 16 (Group 3)**. Feed dominates aquaculture costs and drives water-quality degradation when over-supplied. Let's design biofouling-aware vision and sensor fusion systems.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model dissolved oxygen dynamics, FCR & feeding frenzy",
        prompt:
          "Formulate links between stocking biomass, temperature, dissolved oxygen (DO), total ammonia/pH, and video-derived *feeding frenzy* intensity toward optimal Feed Conversion Ratio (FCR) and hypoxia risk.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design anti-biofouling camera-sensor nodes & edge scoring",
        prompt:
          "Design a pond-side edge architecture (DO/pH/temp probes + sealed camera node, biofouling calibration/cleaning schedule, and Python optical-flow activity scoring modulating an automated feeder).",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan paired-pond cycle trials: CV vs manual feeding",
        prompt:
          "Draft a full-cycle paired-pond trial comparing CV+sensor adaptive feeding to fixed schedules, tracking FCR, Specific Growth Rate (SGR), aerator electricity use, and water-quality stability.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, Multimodal Sensing & Biofouling Limits",
        prompt:
          "Draft Abstract, Vision-Guided Feeding Architecture, Field Validation Protocol, and Environmental Water Impact in Markdown.",
      },
    ],
  },
  page_57: {
    summary:
      "Privacy-preserving spatiotemporal modeling of climate-induced population mobility (droughts, coastal flooding, crop yield shocks) using aggregate data to inform equitable regional infrastructure planning.",
    welcomeMessage:
      "Welcome to **Project 17 (Group 3)**. Modeling climate mobility raises serious data-bias and privacy risks. Our focus is transparent, aggregate modeling to prepare water, sanitation, healthcare, and housing in receiving regions.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Formulate gravity/ABM models of climate & livelihood shocks",
        prompt:
          "Formulate a *climate-augmented gravity* or *agent-based model* connecting climate anomalies (rainfall deficits, coastal salinity, extreme heat days) and crop shocks to seasonal vs permanent mobility while isolating non-climate economic drivers.",
      },
      {
        category: "Edge-AI & Privacy Stack",
        label: "Design aggregate data pipelines & scenario simulators",
        prompt:
          "Design a Python pipeline joining climate/crop rasters with aggregated demographic statistics (no individual tracking), enforcing spatial privacy aggregation and running water/sanitation/school capacity stress scenarios.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan out-of-time validation & household survey checks",
        prompt:
          "Create a retrospective *out-of-time* validation and qualitative triangulation protocol using census/community survey data, quantifying scenario uncertainty and auditing under-representation of vulnerable groups.",
      },
      {
        category: "Paper Draft",
        label: "Draft Causal Caveats, Privacy & Policy Brief",
        prompt:
          "Draft Abstract, Methodological Framework, Ethical & Privacy Safeguards (anti-surveillance), and Regional Infrastructure Planning Recommendations.",
      },
    ],
  },
  page_58: {
    summary:
      "Load balancing and battery dispatch for rural solar and micro-hydro microgrids supporting reliable irrigation pumps, crop cold storage, clinics, and village enterprises without continuous cloud connectivity.",
    welcomeMessage:
      "Welcome to **Project 18 (Group 3)**. Rural microgrids juggle passing-cloud solar swings, seasonal river-flow shifts, and agricultural motor spikes. Let's build resilient local forecasting and dispatch logic.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model solar irradiance, micro-hydro flow & battery balance",
        prompt:
          "Formulate hybrid microgrid *unit commitment / economic dispatch* equations (PV solar, run-of-river micro-hydro, LFP battery, shiftable agricultural loads) under battery SoC and voltage-drop constraints.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design offline dispatch controllers & Modbus/LoRa meters",
        prompt:
          "Design an edge dispatch stack (inverter/BMS telemetry via Modbus RTU, intake water-level sensing, local SBC optimization) accompanied by a Python 24-hour dispatch simulation prototype.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan wet- vs dry-season reliability & HIL testing",
        prompt:
          "Draft a field / hardware-in-the-loop (HIL) test protocol spanning dry-season (low hydro) and wet-season (low solar) regimes, measuring Loss of Load Probability (LOLP), battery throughput efficiency, and critical-load uptime.",
      },
      {
        category: "Paper Draft",
        label: "Draft Dispatch Architecture & Rural Equity Analysis",
        prompt:
          "Draft Abstract, Hybrid Solar-Hydro Dispatch Formulation, Resilience Evaluation Matrix, and Community Microgrid Governance in Markdown.",
      },
    ],
  },
  page_59: {
    summary:
      "Passive bioacoustic monitoring, ecoacoustic indices, and TinyML/edge audio classification to track tropical rainforest biodiversity (birds, amphibians, insects, mammals) while protecting sensitive species locations.",
    welcomeMessage:
      "Welcome to **Project 19 (Group 3)**. Tropical soundscapes are dense, overlapping, and full of rare species with limited labeled data. Let's design humid-weather recorders, minority-class accuracy checks, and anti-poaching location privacy.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model ecoacoustic indices & diurnal/seasonal chorus cycles",
        prompt:
          "Formulate relationships between ecoacoustic indices (ACI, ADI, BI, NDSI), weather noise (heavy rain, wind, streams), and species richness across dawn/dusk choruses and forest-degradation gradients.",
      },
      {
        category: "Edge-AI & Sensor Stack",
        label: "Design humid-proof passive recorders & on-device detectors",
        prompt:
          "Design a low-power tropical acoustic node (hydrophobic-shielded MEMS mic, chorus duty-cycling, quantized spectrogram classifier on MCU/edge) plus a Python feature-extraction and evaluation skeleton.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan recorder spacing, annotation & site-disjoint checks",
        prompt:
          "Draft an array placement protocol (accounting for dense-canopy attenuation), local taxonomist annotation sampling, *site-disjoint* macro-F1/mAP evaluation, and coordinate-obfuscation rules for threatened species.",
      },
      {
        category: "Paper Draft",
        label: "Draft Bioacoustic Pipeline & Sensitive-Species Ethics",
        prompt:
          "Draft Abstract, Passive Acoustic Methodology, Taxonomic Validation Gaps, and Data Obfuscation Policy against poaching risks.",
      },
    ],
  },
  page_60: {
    summary:
      "Predictive maintenance for rural water pumps, desalination membranes, and distribution pipes using low-cost vibration, current, and pressure sensors with on-device TinyML anomaly detection.",
    welcomeMessage:
      "Welcome to **Project 20 (Group 3)**. Many rural water systems fail prematurely when pump wear or membrane fouling goes unnoticed. Let's design affordable condition monitoring that local village technicians can act on.",
    starterPrompts: [
      {
        category: "Biophysical Modeling",
        label: "Model membrane fouling, cavitation & aquifer shifts",
        prompt:
          "Formulate physical degradation signatures in rural water infrastructure (pump cavitation, bearing wear, pipe-leak pressure drops, and RO/desalination *membrane fouling* vs source-water turbidity/salinity).",
      },
      {
        category: "Edge-AI & TinyML Stack",
        label: "Design vibration-current TinyML autoencoders & local alerts",
        prompt:
          "Design an ultra-low-power TinyML node (IMU vibration, current CT clamp, pressure transducer on Cortex-M/ESP32), SRAM-constrained anomaly quantization, and a Python FFT/RMS anomaly-detection demo script.",
      },
      {
        category: "Field Trial Protocol",
        label: "Plan station reliability tests & technician usability checks",
        prompt:
          "Draft a multi-station rural validation protocol capturing normal vs degraded states, measuring alert precision/recall and *mean time between false alerts*, plus evaluating whether alerts are actionable by local technicians.",
      },
      {
        category: "Paper Draft",
        label: "Draft Abstract, TinyML Maintenance & Sustainability",
        prompt:
          "Draft Abstract, On-Device Fault Detection Architecture, Field Validation Matrix, and Operational Sustainability Model for rural water utilities.",
      },
    ],
  },
};
