export type ProjectCategory =
  | 'All'
  | 'ML & AI'
  | 'Embedded & TinyML'
  | 'Security & Systems'
  | '3D & Quantum';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: string[];
  year: string;
  accent: string;
  glow: string;
  badge?: string;
  featured?: boolean;
  repoUrl?: string;
  summary: string;
  highlights: string[];
  architecture: string;
  metrics: ProjectMetric[];
  runCommand?: string;
  runLogs?: string[];
}

export const PROFILE = {
  name: 'KARAL MAKS T',
  firstName: 'Karal',
  lastName: 'Maks T',
  handle: 'Karal-maks',
  role: 'Machine Learning & Embedded AI Engineer',
  tagline: 'End-to-End ML Pipelines · TinyML & C99 · Privacy & Security · 3D Digital Twins',
  location: 'Chennai, Tamil Nadu, India',
  availability: 'Open to ML / Embedded AI / Data Roles (2026 Grad)',
  email: 'karalmaks24@gmail.com',
  phone: '+91 63821 88138',
  github: 'https://github.com/Karal-maks',
  linkedin: 'https://www.linkedin.com/in/karal-maks-9a8390259/',
  avatarUrl: 'https://avatars.githubusercontent.com/u/184477006?v=4',
  summary:
    'Electronics and Communication Engineering graduate (2026) building full-stack intelligent systems—from raw sensor waveforms and SQL feature stores to leakage-free ML pipelines, zero-dependency C99 TinyML inference, privacy-preserving federated learning, and real-time 3D digital twins.',
};

export const HERO_STATS = [
  { value: '10+', label: 'Public GitHub Repos', detail: 'ML · C99 · Quantum · 3D' },
  { value: '0.003ms', label: 'TinyML Inference', detail: 'Dependency-free C99 MLP' },
  { value: '2nd', label: 'ECE Hackathon Prize', detail: '30-Hour Build · 2024' },
  { value: '0.81→0.13', label: 'Masking CPA Drop', detail: 'AES Side-Channel Defense' },
];

export const TECH_MARQUEE_ROW_1 = [
  'Python',
  'PyTorch',
  'TensorFlow / Keras',
  'scikit-learn',
  'LightGBM',
  'NumPy & Pandas',
  'LangGraph',
  'SHAP',
  'Opacus (DP-SGD)',
  'MLflow',
  'ONNX Runtime',
  'FastAPI',
];

export const TECH_MARQUEE_ROW_2 = [
  'C99 / TinyML',
  'FOC & SVPWM',
  'Three.js / WebGL',
  'Next.js 15',
  'TypeScript',
  'Qiskit',
  'Verilog RTL',
  'PostgreSQL',
  'MongoDB',
  'Redis Streams',
  'Docker',
  'Prometheus & Grafana',
];

export const PROJECTS: Project[] = [
  {
    id: 'rosso-twin-f1',
    title: 'ROSSO-TWIN SF-26',
    subtitle: '2026 Ferrari F1 3D Digital Twin & Pit-Wall Command Center',
    category: '3D & Quantum',
    tags: ['Three.js', 'Next.js 15', 'TypeScript', 'FastAPI', 'Redis', 'TimescaleDB', 'ONNX'],
    year: '2025-2026',
    accent: '#EF4444',
    glow: 'rgba(239, 68, 68, 0.28)',
    badge: 'Flagship 3D',
    featured: true,
    repoUrl: 'https://github.com/Karal-maks/rosso-twin-f1',
    summary:
      'A broadcast-grade 2026 Formula 1 digital twin and pit-wall command center featuring a photorealistic Three.js/WebGL Ferrari SF-26, 2026 FIA Active Aerodynamics, dual-driver telemetry, live weather radar, and real-time damage diagnostics.',
    highlights: [
      'Photorealistic PBR SF-26 3D model with dynamic steering knuckles (±22°), glowing carbon-ceramic brake discs (>550°C), and lockup smoke particles.',
      '2026 FIA Active Aero articulating both Front and Rear Wing flaps (-18° pitch) in Straight Mode with partial wet-weather rear lock.',
      'Dual-driver autonomous telemetry comparing Charles Leclerc (#16) vs. Lewis Hamilton (#44) with double-stack pit conflict detection.',
      'Dynamic asphalt wetness shader (roughness 0.85 → 0.12), 5 Pirelli compounds, 6-subsystem damage schematic, and AI pit-stop strategy deck.',
    ],
    architecture: 'Three.js WebGL ↔ Next.js 15 ↔ FastAPI ↔ Redis Streams ↔ TimescaleDB + ONNX Runtime',
    metrics: [
      { label: 'Frame Target', value: '60 FPS' },
      { label: 'MGU-K Power', value: '350 kW' },
      { label: 'Subsystems', value: '6 Live' },
      { label: 'Compounds', value: '5 Pirelli' },
    ],
  },
  {
    id: 'embedded-rtos-tinyml',
    title: 'FOC + TinyML Motor Guard',
    subtitle: 'Real-Time C99 Motor Control & Embedded Fault Classifier',
    category: 'Embedded & TinyML',
    tags: ['C99', 'TinyML', 'NumPy', 'DSP', 'FOC / SVPWM', 'Ping-Pong DMA'],
    year: '2023-2024',
    accent: '#22C55E',
    glow: 'rgba(34, 197, 94, 0.28)',
    badge: 'Edge AI',
    featured: true,
    repoUrl: 'https://github.com/Karal-maks/embedded-rtos-tinyml',
    summary:
      'Host-side HIL simulation of a 1 kHz Field-Oriented Control (FOC) loop paired with a hand-written NumPy 6-12-4 MLP exported directly to a zero-dependency C99 header for Cortex-M portable motor fault classification.',
    highlights: [
      '1 kHz fast control loop executing Clarke/Park transforms, dual PI current regulation, Inverse Park, and Min-Max SVPWM duty generation.',
      'Static ping-pong DMA double buffering (64 samples / 64 ms window) with deterministic bare-metal Xorshift32 PRNG and RTOS task notify flag.',
      'Engineered 6 time-domain DSP features (RMS, peak, crest factor, HF energy, Iq mean & ripple) classifying Normal, Bearing Wear, Rotor Imbalance, and Overload.',
      'Auto-exported weights to C header with leakage-free train-only z-score normalization; streams UART JSON telemetry with high-res latency profiling.',
    ],
    architecture: '1 kHz FOC ISR → Ping-Pong Buffer → DSP Features → 6-12-4 MLP (C99) → UART JSON',
    metrics: [
      { label: 'Latency', value: '0.002–0.004 ms' },
      { label: 'Control Loop', value: '1 kHz' },
      { label: 'Window', value: '64 samples' },
      { label: 'Fault Classes', value: '4 States' },
    ],
  },
  {
    id: 'server-anomaly-engine',
    title: 'Server Anomaly & Log Triage',
    subtitle: 'Streaming LSTM Autoencoder + DistilRoBERTa with Full MLOps',
    category: 'ML & AI',
    tags: ['PyTorch', 'DistilRoBERTa', 'Redis Streams', 'FastAPI', 'Prometheus', 'Grafana', 'MLflow'],
    year: '2025-2026',
    accent: '#06B6D4',
    glow: 'rgba(6, 182, 212, 0.28)',
    badge: 'MLOps',
    featured: true,
    repoUrl: 'https://github.com/Karal-maks/server-anomaly-engine',
    summary:
      'Production-style streaming anomaly detection on Server Machine Dataset (SMD) metrics paired with dual-head transformer log triage, human-in-the-loop review routing, and full Prometheus/Grafana/MLflow observability.',
    highlights: [
      'LSTM autoencoder (PyTorch) trained on 38 SMD server metrics over 60-step windows with standardized ±10 clipping and quiet-stream threshold calibration.',
      'Dual-head DistilRoBERTa classifier jointly predicting root cause and severity from error logs, routing predictions < 0.98 confidence to a review queue.',
      'Decoupled Redis Streams architecture between replay producer and scoring consumer calling FastAPI inference endpoints.',
      'Honest evaluation reporting point-adjusted F1 (0.89) alongside real false-alarm episodes and detection delay tradeoffs.',
    ],
    architecture: 'Producer → Redis Streams → Consumer → FastAPI (LSTM-AE + DistilRoBERTa) → Prometheus / Grafana',
    metrics: [
      { label: 'PA-F1 (p99)', value: '0.89' },
      { label: 'Metrics Dim', value: '38 SMD' },
      { label: 'Window', value: '60 Steps' },
      { label: 'Review Gate', value: '< 0.98 conf' },
    ],
  },
  {
    id: 'private-federated-learning',
    title: 'Private Federated Learning',
    subtitle: 'FedAvg, Differential Privacy (DP-SGD) & Membership Inference',
    category: 'Security & Systems',
    tags: ['PyTorch', 'Opacus', 'DP-SGD', 'scikit-learn', 'MLflow', 'Privacy AI'],
    year: '2025-2026',
    accent: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.28)',
    badge: 'Privacy AI',
    featured: true,
    repoUrl: 'https://github.com/Karal-maks/private-federated-learning',
    summary:
      'End-to-end study of accuracy, privacy, and attack resistance: trains a shared model across 5 decentralized clients with FedAvg from scratch, applies Opacus DP-SGD noise sweeps, and attacks it with membership inference.',
    highlights: [
      'Implemented Federated Averaging (FedAvg) from scratch across 5 clients under both IID and skewed non-IID (Dirichlet α = 0.5) splits.',
      'Swept 6 Gaussian noise levels (σ = 0.5 to 3.0) with Opacus per-client gradient clipping (norm = 1.0) tracking privacy budget ε (δ = 1e-5).',
      'Built a loss-threshold membership inference attacker proving DP drops attack AUC from 0.551 (centralized overfitting) down to ~0.501 (near random).',
      'Averaged across 3 random seeds with full MLflow experiment logging on the UCI Adult Census dataset.',
    ],
    architecture: '5 Local Clients (DP-SGD) → Weight Aggregation (FedAvg) → Loss-Threshold MIA Auditor',
    metrics: [
      { label: 'Best ε Budget', value: 'ε = 6.2' },
      { label: 'Attack AUC', value: '0.551 → 0.501' },
      { label: 'Clients', value: '5 (IID/Non-IID)' },
      { label: 'Noise Sweep', value: '6 σ Levels' },
    ],
  },
  {
    id: 'agentic-data-scientist',
    title: 'Autonomous Data Scientist',
    subtitle: 'Multi-Agent LangGraph Pipeline with Sandboxed Docker Critic',
    category: 'ML & AI',
    tags: ['LangGraph', 'Gemini', 'Docker', 'scikit-learn', 'Streamlit', 'AI Agents'],
    year: '2025-2026',
    accent: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.28)',
    badge: 'Multi-Agent',
    featured: true,
    repoUrl: 'https://github.com/Karal-maks/agentic-data-scientist',
    summary:
      'A 6-agent AI system that autonomously profiles, cleans, explores, models, critiques, and reports on any tabular CSV—complete with sandboxed Docker execution and self-repairing leakage checks.',
    highlights: [
      'Orchestrates Profiler → Cleaner → EDA → Modeler → Critic → Reporter using LangGraph with a max-3-round feedback loop back to Modeler.',
      'All LLM-generated Python executes strictly inside a network-isolated Docker container with strict CPU and memory limits.',
      'Hybrid rule-based + LLM critic detects data leakage, ID-like columns, overfitting, and weak baselines—eliminating false positives on unused features.',
      'Enforces leakage-safe preprocessing strictly inside cross-validated scikit-learn pipelines fitted on training folds only.',
    ],
    architecture: 'Profiler → Cleaner → EDA → Modeler → Critic (Docker Sandbox) ↺ Reporter',
    metrics: [
      { label: 'Agents', value: '6 Specialized' },
      { label: 'Max Retries', value: '3 Rounds' },
      { label: 'Execution', value: 'No-Net Docker' },
      { label: 'Stack', value: 'LangGraph + Gemini' },
    ],
  },
  {
    id: 'churn-analytics',
    title: 'Customer Churn Analytics',
    subtitle: 'SQL Feature Engineering, LightGBM, SHAP & Decision Cost Analysis',
    category: 'ML & AI',
    tags: ['PostgreSQL', 'LightGBM', 'SHAP', 'Streamlit', 'Docker', 'Python'],
    year: '2025-2026',
    accent: '#3B82F6',
    glow: 'rgba(59, 130, 246, 0.28)',
    repoUrl: 'https://github.com/Karal-maks/churn-analytics',
    summary:
      'End-to-end churn prediction on 1.04M transactions from UCI Online Retail II using PostgreSQL snapshot feature engineering, non-overlapping time splits, customer-level bootstrap CIs, and SHAP explainability.',
    highlights: [
      'Engineered 15 strict point-in-time SQL features across 16 monthly snapshots (47,933 customer-snapshot rows, 5,212 unique customers).',
      'Inserted 4 gap months between train, validation, and test sets—verified by assertions—so zero 90-day label windows overlap.',
      'Evaluated LightGBM (Test AUROC 0.769 [0.752, 0.784]) against recency baseline (0.663) and logistic regression with 1,000 customer-level bootstrap resamples.',
      'Includes SHAP drivers, cost-based threshold optimization, labelled A/B simulation, Streamlit app, Docker, and CI.',
    ],
    architecture: 'Excel → PostgreSQL SQL Views → Time-Split LightGBM → SHAP → Streamlit (Docker)',
    metrics: [
      { label: 'Test AUROC', value: '0.769' },
      { label: 'Transactions', value: '1.04M Rows' },
      { label: 'Snapshots', value: '16 Monthly' },
      { label: 'Bootstrap CIs', value: '1,000 Resamples' },
    ],
  },
  {
    id: 'pqc-sidechannel-iot-gateway',
    title: 'PQC Gateway & Side-Channel Lab',
    subtitle: 'Post-Quantum Key Exchange & AES CPA Masking Defense',
    category: 'Security & Systems',
    tags: ['Python', 'NumPy', 'AES-GCM', 'CPA Attack', 'pytest', 'Hardware Security'],
    year: '2024-2025',
    accent: '#14B8A6',
    glow: 'rgba(20, 184, 166, 0.28)',
    repoUrl: 'https://github.com/Karal-maks/pqc-sidechannel-iot-gateway',
    summary:
      'Dual cybersecurity showcase combining a lattice-inspired post-quantum IoT gateway key exchange with an AES S-box Correlation Power Analysis (CPA) attack and Boolean masking countermeasure benchmark.',
    highlights: [
      'Simulated 600 noisy power traces using a Hamming-weight leakage model and ranked all 256 AES key hypotheses via Pearson correlation.',
      'Recovered the secret key from unprotected traces at r ≈ 0.81; proved first-order Boolean masking collapses peak correlation to r ≈ 0.13.',
      'Built TCP client/gateway demonstrating lattice-style encapsulation/decapsulation and AES-GCM encrypted sensor telemetry.',
      'Automated verification of both attack recovery and masking effectiveness with pytest.',
    ],
    architecture: 'PQC TCP Gateway (AES-GCM) + Hamming-Weight Trace Sim → CPA Scorer → Masking Proof',
    metrics: [
      { label: 'Unprotected r', value: '0.81' },
      { label: 'Masked r', value: '0.13' },
      { label: 'Power Traces', value: '600 Sim' },
      { label: 'Hypotheses', value: '256 AES Keys' },
    ],
  },
  {
    id: 'quantum-vlsi-qec',
    title: 'Quantum QEC + Verilog Decoder',
    subtitle: 'Reversible Peres Full Adder with 3-Qubit Bit-Flip Error Correction',
    category: '3D & Quantum',
    tags: ['Qiskit', 'Verilog RTL', 'Quantum Computing', 'VLSI', 'Testbench'],
    year: '2024-2025',
    accent: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.28)',
    repoUrl: 'https://github.com/Karal-maks/quantum-vlsi-qec',
    summary:
      'A hybrid quantum-classical pipeline pairing a Qiskit reversible Peres-gate full adder and 3-qubit repetition code with a synthesizable Verilog syndrome decoder that corrects single bit-flip faults.',
    highlights: [
      'Constructed reversible Peres-gate full adder in Qiskit protecting the Sum qubit via 3-qubit bit-flip repetition encoding.',
      'Performed stabilizer checks (Z0Z1, Z1Z2) to extract 2-bit error syndromes across injected X-gate faults on any qubit.',
      'Designed synthesizable Verilog RTL syndrome decoder with async active-low reset, registered outputs, and self-checking testbench.',
      'Maps all 4 syndrome states (2\'b00, 2\'b01, 2\'b11, 2\'b10) accurately to fault location and corrected Sum output.',
    ],
    architecture: 'Qiskit Peres Adder → 3-Qubit Code → Stabilizer Syndrome → Verilog RTL Decoder',
    metrics: [
      { label: 'Code Type', value: '3-Qubit Rep' },
      { label: 'Syndromes', value: '4 Mapped' },
      { label: 'Hardware', value: 'Verilog RTL' },
      { label: 'Verification', value: 'Self-Checking TB' },
    ],
  },
  {
    id: 'ppg-health-lstm',
    title: 'PPG Predictive Health LSTM',
    subtitle: 'End-to-End Biosignal Pipeline for Early Disease Indicators',
    category: 'ML & AI',
    tags: ['Python', 'TensorFlow', 'Keras', 'Pandas', 'SQL', 'Signal Processing'],
    year: '2025-2026',
    accent: '#10B981',
    glow: 'rgba(16, 185, 129, 0.28)',
    summary:
      'From the resume archive: an end-to-end pipeline ingesting raw photoplethysmography (PPG) sensor waveforms, cleaning noise and missing samples, loading structured SQL records, and training an LSTM network.',
    highlights: [
      'Ingested noisy raw PPG sensor streams, applied signal normalization and missing-value recovery, and persisted structured tables in SQL.',
      'Conducted exploratory analysis to isolate meaningful waveform features for cleaner sequence training datasets.',
      'Trained a Keras/TensorFlow LSTM on processed time-series to flag early chronic-disease indicators.',
      'Automated scheduled batch jobs so incoming sensor batches remain continuously model-ready.',
    ],
    architecture: 'Raw PPG Stream → Denoise & SQL ETL → Feature Selection → Keras LSTM → Batch Alerts',
    metrics: [
      { label: 'Modality', value: 'PPG Signals' },
      { label: 'Model', value: 'LSTM (Keras)' },
      { label: 'Storage', value: 'SQL ETL' },
      { label: 'Year', value: '2025-2026' },
    ],
  },
  {
    id: 'iot-telemetry-gateway-lab',
    title: 'IoT Telemetry Gateway Lab',
    subtitle: 'Length-Prefixed TCP Framing Protocol & Multi-Client Server',
    category: 'Security & Systems',
    tags: ['Python', 'TCP/IP', 'Socket Framing', 'MQTT', 'Wireshark'],
    year: '2024-2025',
    accent: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.28)',
    repoUrl: 'https://github.com/Karal-maks/iot-telemetry-gateway-lab',
    summary:
      'Simulated IoT networking lab practicing TCP/IP fundamentals, custom 4-byte big-endian message framing over raw byte streams, concurrent client threading, RTT measurement, and Wireshark packet inspection.',
    highlights: [
      'Implemented recv_exact() and strict max-frame enforcement to eliminate TCP partial-read bugs and oversized-frame vulnerabilities.',
      'Multi-client threaded TCP server acknowledging every framed JSON payload with sequence numbers for RTT benchmarking.',
      'Zero external package dependencies (pure Python 3.9+ stdlib) structured for progressive UDP & MQTT QoS 0/1 lab phases.',
    ],
    architecture: 'Concurrent TCP Clients → 4-Byte Framed JSON → Threaded Gateway → Wireshark PCAP',
    metrics: [
      { label: 'Framing', value: '4-Byte BE' },
      { label: 'Concurrency', value: 'Multi-Thread' },
      { label: 'Deps', value: 'Zero Ext.' },
      { label: 'Analysis', value: 'Wireshark' },
    ],
  },
  {
    id: 'cert-extraction-hackathon',
    title: 'Certificate Extractor & Scorer',
    subtitle: '30-Hour ECE Hackathon Winner (2nd Prize) · Automation Pipeline',
    category: 'Embedded & TinyML',
    tags: ['Python', 'MongoDB', 'Automation', 'Classification', 'Hackathon'],
    year: '2023-2024',
    accent: '#F97316',
    glow: 'rgba(249, 115, 22, 0.28)',
    badge: '2nd Prize 🏆',
    summary:
      'Built in a high-pressure 30-hour hackathon at Kongu Engineering College: automatically parses and classifies uploaded academic certificates by type and institution tier, calculates points, and stores records in MongoDB.',
    highlights: [
      'Won 2nd Prize among competing teams at the 30-Hour ECE Hackathon 2024, Kongu Engineering College.',
      'Replaced slow manual data entry with automated document parsing, institution-tier classification, and point scoring.',
      'Persisted structured, queryable student records inside MongoDB for rapid verification.',
    ],
    architecture: 'Certificate Upload → Parser & Tier Classifier → Point Engine → MongoDB',
    metrics: [
      { label: 'Award', value: '2nd Place' },
      { label: 'Build Time', value: '30 Hours' },
      { label: 'Database', value: 'MongoDB' },
      { label: 'Impact', value: 'Zero Manual Entry' },
    ],
  },
  {
    id: 'omniboard',
    title: 'OmniBoard',
    subtitle: 'Interactive JavaScript Workspace Utility',
    category: '3D & Quantum',
    tags: ['JavaScript', 'Web UI', 'Interactive'],
    year: '2025-2026',
    accent: '#8B5CF6',
    glow: 'rgba(139, 92, 246, 0.25)',
    repoUrl: 'https://github.com/Karal-maks/OmniBoard',
    summary:
      'An open-source JavaScript repository on GitHub exploring interactive web board workflows and fast front-end state interactions.',
    highlights: [
      'Public repository available on GitHub at Karal-maks/OmniBoard.',
      'Built with pure JavaScript focusing on responsive interactive UI patterns.',
    ],
    architecture: 'Client-Side JavaScript Interactive Board',
    metrics: [
      { label: 'Language', value: 'JavaScript' },
      { label: 'Visibility', value: 'Public Repo' },
    ],
  },
];

export interface SkillGroup {
  id: string;
  label: string;
  color: string;
  skills: { name: string; level: number; note: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ml',
    label: 'ML & Deep Learning',
    color: '#22C55E',
    skills: [
      { name: 'Python & NumPy / Pandas', level: 92, note: 'Core stack, backprop from scratch' },
      { name: 'PyTorch / TensorFlow / Keras', level: 86, note: 'LSTM, Autoencoders, DistilRoBERTa' },
      { name: 'Feature Eng. & Leakage-Free Eval', level: 94, note: 'Time splits, bootstrap CIs, SHAP' },
      { name: 'LightGBM & scikit-learn', level: 88, note: 'Tabular modeling & CV pipelines' },
      { name: 'LangGraph & Multi-Agent AI', level: 80, note: 'Sandboxed code-critic loops' },
    ],
  },
  {
    id: 'embedded',
    label: 'TinyML, Embedded & Signals',
    color: '#06B6D4',
    skills: [
      { name: 'C99 & Zero-Dep Inference', level: 88, note: '0.002–0.004 ms MLP C export' },
      { name: 'DSP & Time-Series Signals', level: 90, note: 'PPG waveforms, RMS, Crest, HF energy' },
      { name: 'FOC Motor Control & SVPWM', level: 82, note: 'Clarke/Park, 1 kHz HIL loop' },
      { name: 'Verilog RTL & Quantum (Qiskit)', level: 76, note: 'Syndrome decoder, Peres full adder' },
    ],
  },
  {
    id: 'security',
    label: 'Security, Data & MLOps',
    color: '#A855F7',
    skills: [
      { name: 'Side-Channel CPA & Masking', level: 85, note: 'Hamming weight, Boolean masking' },
      { name: 'Federated Learning & Opacus DP', level: 83, note: 'FedAvg, DP-SGD, MIA auditing' },
      { name: 'PostgreSQL / SQL / MongoDB', level: 86, note: '1M+ row ETL & snapshot views' },
      { name: 'Docker, Redis, FastAPI, MLflow', level: 82, note: 'Streaming & Prometheus/Grafana' },
      { name: 'Three.js / Next.js / TypeScript', level: 78, note: 'Interactive 3D digital twins' },
    ],
  },
];

export const TIMELINE = [
  {
    period: '2025 – 2026',
    title: 'Data & AI/ML Systems Era',
    org: 'GitHub Portfolio · ML, MLOps, Multi-Agent & 3D Digital Twins',
    description:
      'Built ROSSO-TWIN SF-26 3D digital twin, streaming server anomaly engine (LSTM-AE + DistilRoBERTa), private federated learning lab (Opacus DP-SGD), autonomous LangGraph data scientist, customer churn analytics (LightGBM + SHAP), and PPG health LSTM.',
    accent: '#22C55E',
  },
  {
    period: '2024 – 2025',
    title: 'VLSI, Quantum & Networks Era',
    org: 'Hardware Security, RTL Design & IoT Protocols',
    description:
      'Engineered the Qiskit reversible Peres full adder + synthesizable Verilog syndrome decoder, PQC lattice IoT gateway with AES CPA masking defense (r = 0.81 → 0.13), and multi-client framed TCP telemetry gateway lab.',
    accent: '#06B6D4',
  },
  {
    period: 'Sep 2024',
    title: '2nd Prize — 30-Hour ECE Hackathon 2024',
    org: 'Kongu Engineering College, Perundurai',
    description:
      'Won 2nd place building the Certificate Data Extraction & Scoring System (Python + MongoDB) in 30 hours—automating certificate classification, institution-tier scoring, and structured storage to replace manual entry.',
    accent: '#F59E0B',
  },
  {
    period: '2023 – 2024',
    title: 'Embedded, TinyML & Robotics Era',
    org: 'Kongu Engineering College & CEG, Anna University',
    description:
      'Built the 1 kHz FOC + C99 TinyML motor fault classifier (~0.002–0.004 ms inference) and competed in the PacBot autonomous maze-navigating robot competition using real-time sensor feedback.',
    accent: '#F97316',
  },
  {
    period: '2022 – 2026',
    title: 'B.E. Electronics & Communication Engineering',
    org: 'Kongu Engineering College, Perundurai, Tamil Nadu',
    description:
      'Strong foundations in signal processing, embedded systems, digital VLSI hardware, and applied machine learning.',
    accent: '#A855F7',
  },
  {
    period: '2020 – 2022',
    title: 'HSC & SSLC',
    org: 'SRV Matric Higher Secondary School',
    description: 'Higher Secondary and Secondary School education with strong mathematics and science focus.',
    accent: '#64748B',
  },
];
