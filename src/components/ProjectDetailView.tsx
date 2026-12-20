import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Layers,
  Play,
  RotateCcw,
  Terminal,
  Activity,
  ExternalLink,
  Copy,
  Check,
  GitBranch,
} from 'lucide-react';
import type { Project } from '../data/portfolioData';
import { GithubIcon } from './Icons';

interface ProjectDetailViewProps {
  project: Project | null;
  allProjects: Project[];
  onClose: () => void;
  onSelect: (project: Project) => void;
}

function getRunMeta(project: Project): { command: string; logs: string[] } {
  switch (project.id) {
    case 'rosso-twin-f1':
      return {
        command: 'docker compose up --build && npm run dev',
        logs: [
          '[BOOT] Loading ferrari_sf26.glb PBR clearcoat asset (2026 FIA spec)...',
          '[TELEM] Connected Redis Streams ↔ TimescaleDB @ 60 Hz frame sync',
          '[AERO] Active Aero Straight Mode engaged: Front/Rear flap -18.0°',
          '[DUAL] #16 Leclerc (Soft C5) vs #44 Hamilton (Medium C3) — Gap: 1.42s',
          '[ERS] MGU-K Deploy: 350 kW peak · Brake Disc Temp: 618°C (#FF3B00 glow)',
          '[WEATHER] Pre-Rain Warning T-3 laps · Tarmac roughness: 0.85 → 0.12',
          '[STATUS] 60 FPS WebGL Digital Twin RUNNING ✓',
        ],
      };
    case 'embedded-rtos-tinyml':
      return {
        command: 'gcc -O2 -std=c99 src/*.c -Iinclude -lm -o motor_guard && ./motor_guard',
        logs: [
          '[INIT] 1 kHz TIM1 ISR started (dt = 1.0 ms) · Bare-metal Xorshift32 PRNG ready',
          '[DMA] Ping-Pong buffer[0] filled (64 samples / 64 ms) → swapped active index',
          '[FOC] Clarke/Park → PI regulator → SVPWM duty: A=0.61 B=0.44 C=0.22',
          '[DSP] Extracted 6 features: RMS=1.42g, Peak=3.88g, Crest=2.73, Iq_ripple=0.19A',
          '[MLP] Running dependency-free 6-12-4 C99 inference (train-only z-score)...',
          '[UART_TX] {"class":"NORMAL_OPERATION","conf":0.994,"latency_ms":0.003}',
          '[STATUS] Real-time HIL TinyML loop RUNNING ✓',
        ],
      };
    case 'server-anomaly-engine':
      return {
        command: 'docker compose up -d && pytest tests/ -q',
        logs: [
          '[STREAM] Replaying SMD machine-1-1 (38 metrics, 60-step window) → Redis',
          '[LSTM-AE] Reconstruction error: 0.041 (threshold p99 = 0.088) → OK',
          '[NLP] DistilRoBERTa dual-head log triage: root_cause="DB_POOL" sev="HIGH"',
          '[GATE] Confidence 0.94 < 0.98 → routed to human review_queue stream',
          '[PROM] Scraped /metrics · latency_p95=18.4ms · alerts_total=4',
          '[EVAL] Point-adjusted F1 (p99): 0.89 · Honest delay & false alarms logged',
          '[STATUS] Streaming MLOps pipeline RUNNING ✓',
        ],
      };
    case 'private-federated-learning':
      return {
        command: 'python -m src.train_fedavg --clients 5 --dp-sigma 2.0 --seeds 3',
        logs: [
          '[DATA] Partitioning UCI Adult (102 features) → 5 clients (Dirichlet α=0.5)',
          '[ROUND 01/15] Local DP-SGD clip_norm=1.0, σ=2.0 (Opacus accountant active)',
          '[ROUND 10/15] Aggregating client weights via scratch FedAvg server...',
          '[ROUND 15/15] Test Macro F1: 0.764 · Test Acc: 83.7% · Privacy ε = 10.6',
          '[ATTACK] Running loss-threshold Membership Inference Attack (MIA)...',
          '[RESULT] Attack AUC dropped: 0.551 (centralized) → 0.504 (DP σ=3.0, ε=6.2)',
          '[STATUS] MLflow run logged & privacy proof VERIFIED ✓',
        ],
      };
    case 'agentic-data-scientist':
      return {
        command: 'streamlit run app/main.py -- --sandbox docker-no-net',
        logs: [
          '[PROFILER] Parsed uploaded CSV · Detected task: Binary Classification',
          '[CLEANER] Stripped text, dropped duplicates & ID-like columns in Docker',
          '[EDA] Generated distributions & correlation insights with verified metrics',
          '[MODELER] Fitted leakage-safe CV scikit-learn pipeline on train folds only',
          '[CRITIC] Rule + LLM audit: checking target leakage & overfitting... PASSED',
          '[REPORTER] Compiled plain-language stakeholder report with charts',
          '[STATUS] 6-Agent LangGraph loop COMPLETED ✓',
        ],
      };
    case 'churn-analytics':
      return {
        command: 'docker compose up app && python -m src.evaluate --bootstrap 1000',
        logs: [
          '[PG] Loaded 1,044,848 UCI Online Retail II rows → removed Dec 2010 overlap',
          '[SQL] Built 16 monthly snapshots (47,933 rows, 5,212 unique customers)',
          '[SPLIT] Verified 4 gap months between train/val/test → zero leakage ✓',
          '[TRAIN] LightGBM (15 point-in-time features) · Val AUROC: 0.773',
          '[TEST] Test AUROC: 0.769 [95% CI: 0.752, 0.784] vs Recency rule: 0.663',
          '[SHAP] Top drivers: recency_ratio, order_gap_mean, spend_90d',
          '[STATUS] Streamlit decision app RUNNING ✓',
        ],
      };
    case 'pqc-sidechannel-iot-gateway':
      return {
        command: 'python -m pqc_gateway && python hardware_sca/cpa_attack_masking.py && pytest -q',
        logs: [
          '[PQC] Gateway published lattice parameter → client encapsulated secret',
          '[AES-GCM] Telemetry packet encrypted & decapsulated cleanly over TCP ✓',
          '[CPA] Simulating 600 noisy Hamming-weight AES S-box power traces...',
          '[ATTACK] Ranking all 256 key hypotheses by Pearson correlation...',
          '[LEAK] Unprotected trace peak correlation: r ≈ 0.81 (secret key recovered!)',
          '[DEFEND] First-order Boolean masking ON → peak correlation: r ≈ 0.13',
          '[PYTEST] All attack & masking defense assertions PASSED ✓',
        ],
      };
    case 'quantum-vlsi-qec':
      return {
        command: 'python quantum/circuit_quantum_alu.py && iverilog vlsi/*.v && vvp a.out',
        logs: [
          '[QISKIT] Built reversible Peres-gate full adder circuit (Sum, Cout)',
          '[QEC] Encoded Sum qubit with 3-qubit bit-flip repetition code',
          '[FAULT] Injected single X-gate bit-flip fault on Qubit 0',
          '[SYNDROME] Stabilizer checks (Z0Z1, Z1Z2) → {S1,S0} = 2\'b01',
          '[VERILOG] syndrome_decoder.v registered output → INVERT raw sum',
          '[TB] Self-checking testbench verified all 4 syndrome states (00/01/11/10)',
          '[STATUS] Hybrid Quantum-VLSI QEC pipeline VERIFIED ✓',
        ],
      };
    case 'iot-telemetry-gateway-lab':
      return {
        command: 'python src/tcp_server.py & python src/tcp_client.py 5',
        logs: [
          '[SERVER] Threaded TCP gateway listening on 127.0.0.1:9000',
          '[PROTO] 4-byte big-endian length prefix + UTF-8 JSON framing active',
          '[TX #1] Sent 128 bytes → recv_exact() ACK seq=1 · RTT=0.42 ms',
          '[TX #2] Sent 128 bytes → recv_exact() ACK seq=2 · RTT=0.38 ms',
          '[SAFE] Max-frame guard active (blocks malformed oversized headers)',
          '[PCAP] Ready for Wireshark TCP/MQTT QoS 0 vs 1 inspection',
          '[STATUS] Multi-client IoT socket lab RUNNING ✓',
        ],
      };
    case 'ppg-health-lstm':
      return {
        command: 'python pipeline/run_ppg_lstm.py --batch scheduled',
        logs: [
          '[INGEST] Reading raw PPG biosignal stream (100 Hz sampling)...',
          '[CLEAN] Filtered baseline wander, imputed missing frames, normalized',
          '[SQL] Loaded structured signal windows into relational database table',
          '[EDA] Selected systolic/dicrotic peak & HRV feature set',
          '[LSTM] Forward pass on TensorFlow/Keras sequence model...',
          '[BATCH] Scheduled job updated chronic-disease indicator flags',
          '[STATUS] End-to-end PPG health pipeline RUNNING ✓',
        ],
      };
    case 'cert-extraction-hackathon':
      return {
        command: 'python app.py --mode hackathon-demo',
        logs: [
          '[UPLOAD] Received batch of academic & event certificates...',
          '[PARSE] Extracting issuer, event type, and institution tier...',
          '[SCORE] Calculated credit points automatically (zero manual entry)',
          '[MONGO] Inserted structured records into MongoDB collection ✓',
          '[AWARD] 2nd Prize — 30-Hour ECE Hackathon 2024 (Kongu Engg College)',
          '[STATUS] Automation scoring engine RUNNING ✓',
        ],
      };
    default:
      return {
        command: 'npm run dev',
        logs: [
          '[BOOT] Initializing interactive JavaScript board state...',
          '[SYNC] Connected client-side event listeners & UI grid',
          '[REPO] Public source synced from github.com/Karal-maks/OmniBoard',
          '[STATUS] Workspace board RUNNING ✓',
        ],
      };
  }
}

interface SetupStep {
  title: string;
  cmd: string;
}

function getSetupSteps(project: Project): SetupStep[] {
  const repoUrl = project.repoUrl;
  switch (project.id) {
    case 'rosso-twin-f1':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd rosso-twin-f1` },
        { title: 'Start backend stack (FastAPI, Redis, TimescaleDB, MLflow)', cmd: 'docker compose up --build -d' },
        { title: 'Install & run the 3D Next.js frontend', cmd: 'cd frontend && npm install && npm run dev' },
        { title: 'Open in browser', cmd: 'http://localhost:3000' },
      ];
    case 'embedded-rtos-tinyml':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd embedded-rtos-tinyml` },
        { title: '(Optional) Retrain MLP & regenerate C header', cmd: 'pip install numpy\npython ml_pipeline/train_export_tinyml.py' },
        { title: 'Compile dependency-free C99 HIL simulation', cmd: 'gcc -O2 -std=c99 src/*.c -Iinclude -lm -o motor_guard' },
        { title: 'Run 1 kHz FOC + TinyML inference', cmd: './motor_guard' },
      ];
    case 'server-anomaly-engine':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd server-anomaly-engine` },
        { title: 'Start full MLOps stack (Redis, FastAPI, Prometheus, Grafana)', cmd: 'docker compose up --build -d' },
        { title: 'Run automated tests', cmd: 'pytest tests/ -q' },
        { title: 'Open Grafana / API docs', cmd: 'http://localhost:3000  (Grafana)\nhttp://localhost:8000/docs  (FastAPI)' },
      ];
    case 'private-federated-learning':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd private-federated-learning` },
        { title: 'Create virtual environment & install dependencies', cmd: 'python -m venv .venv\n# Windows: .venv\\Scripts\\activate | Linux/Mac: source .venv/bin/activate\npip install -r requirements.txt' },
        { title: 'Run FedAvg + DP-SGD + MIA experiment', cmd: 'python -m src.train_fedavg --clients 5 --dp-sigma 2.0 --seeds 3' },
        { title: 'Inspect logged runs in MLflow UI', cmd: 'mlflow ui' },
      ];
    case 'agentic-data-scientist':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd agentic-data-scientist` },
        { title: 'Install Python dependencies & configure .env', cmd: 'pip install -r requirements.txt\ncp .env.example .env  # Add your GEMINI_API_KEY' },
        { title: 'Build sandboxed Docker runner image', cmd: 'docker build -t agentic-sandbox -f Dockerfile.sandbox .' },
        { title: 'Launch the Streamlit multi-agent app', cmd: 'streamlit run app/main.py' },
      ];
    case 'churn-analytics':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd churn-analytics` },
        { title: 'Install dependencies', cmd: 'pip install -r requirements.txt' },
        { title: 'Launch PostgreSQL + Streamlit demo app', cmd: 'docker compose up --build' },
        { title: 'Run evaluation & leakage tests', cmd: 'pytest -q' },
      ];
    case 'pqc-sidechannel-iot-gateway':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd pqc-sidechannel-iot-gateway` },
        { title: 'Install dependencies', cmd: 'python -m pip install -r requirements.txt' },
        { title: 'Run the PQC gateway telemetry demo', cmd: 'python -m pqc_gateway' },
        { title: 'Run CPA attack & Boolean masking benchmark', cmd: 'python hardware_sca/cpa_attack_masking.py\npytest -q' },
      ];
    case 'quantum-vlsi-qec':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd quantum-vlsi-qec` },
        { title: 'Install Qiskit & run quantum adder + syndrome extraction', cmd: 'pip install qiskit\npython quantum/circuit_quantum_alu.py' },
        { title: 'Simulate Verilog syndrome decoder (Icarus Verilog)', cmd: 'iverilog -o sim.out vlsi/syndrome_decoder.v vlsi/tb_decoder.v\nvvp sim.out' },
      ];
    case 'iot-telemetry-gateway-lab':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd iot-telemetry-gateway-lab` },
        { title: 'Start multi-client TCP server (Terminal 1)', cmd: 'python src/tcp_server.py' },
        { title: 'Send framed telemetry messages (Terminal 2)', cmd: 'python src/tcp_client.py 5' },
      ];
    case 'omniboard':
      return [
        { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git\ncd OmniBoard` },
        { title: 'Run locally', cmd: '# Open index.html in a browser or serve with:\nnpx serve .' },
      ];
    case 'ppg-health-lstm':
      return [
        { title: 'Environment setup', cmd: 'python -m venv .venv\npip install pandas numpy scikit-learn tensorflow sqlalchemy' },
        { title: 'Run PPG ETL & LSTM pipeline', cmd: '# Resume archive project (repo not yet public)\npython pipeline/ingest_ppg_sql.py\npython model/train_lstm.py' },
      ];
    case 'cert-extraction-hackathon':
      return [
        { title: 'Environment setup', cmd: 'pip install pymongo pandas pillow pytesseract' },
        { title: 'Start MongoDB & run extractor', cmd: '# Resume archive project (30-Hr ECE Hackathon 2nd Prize)\nmongod --dbpath ./data\npython app.py' },
      ];
    default:
      return repoUrl
        ? [
            { title: 'Clone the repository', cmd: `git clone ${repoUrl}.git` },
            { title: 'Follow repository README', cmd: 'ls -la && cat README.md' },
          ]
        : [];
  }
}

export function ProjectDetailView({
  project,
  allProjects,
  onClose,
  onSelect,
}: ProjectDetailViewProps) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const runMeta = useMemo(
    () => (project ? getRunMeta(project) : { command: '', logs: [] }),
    [project],
  );
  const setupSteps = useMemo(
    () => (project ? getSetupSteps(project) : []),
    [project],
  );

  const copyText = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const currentIndex = project
    ? allProjects.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIndex > 0 ? allProjects[currentIndex - 1] : allProjects[allProjects.length - 1];
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : allProjects[0];

  const archSteps = project
    ? project.architecture
        .split(/\s*(?:→|↔)\s*/)
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  useEffect(() => {
    if (!project) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  useEffect(() => {
    if (!project) return;
    setVisibleLines(0);
    const timers: number[] = [];
    runMeta.logs.forEach((_, i) => {
      const id = window.setTimeout(() => {
        setVisibleLines(i + 1);
      }, 280 + i * 380);
      timers.push(id);
    });
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [project, runKey, runMeta.logs]);

  const progress = runMeta.logs.length
    ? Math.round((visibleLines / runMeta.logs.length) * 100)
    : 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-detail-overlay"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#05060A]/98 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Ambient radial glow matching project accent */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(circle at 75% 12%, ${project.glow}, transparent 48%)`,
            }}
            className="pointer-events-none fixed inset-0 opacity-80"
          />

          {/* Sticky Top Bar */}
          <div className="sticky top-0 z-20 border-b border-white/10 bg-[#05060A]/80 backdrop-blur-md">
            <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={onClose}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition hover:border-emerald-400/50 hover:bg-white/10"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                Back to Portfolio
              </button>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono text-xs text-slate-400 sm:inline">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(allProjects.length).padStart(2, '0')}
                </span>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    GitHub
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Animated Content Body */}
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14"
          >
            {/* Badges */}
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span
                style={{
                  backgroundColor: `${project.accent}1f`,
                  color: project.accent,
                  borderColor: `${project.accent}55`,
                }}
                className="rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase"
              >
                {project.category}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold text-slate-200">
                {project.year}
              </span>
              {project.badge && (
                <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-white">
                  {project.badge}
                </span>
              )}
              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] text-emerald-300">
                <Activity className="h-3 w-3 animate-pulse" />
                {progress < 100 ? 'RUNNING DEMO...' : 'EXECUTION COMPLETE'}
              </span>
            </div>

            {/* Title & Summary */}
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-2 font-mono text-xs font-medium text-cyan-300 sm:text-sm">
              {project.subtitle}
            </p>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.summary}
            </p>

            {/* Key Metrics Strip */}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.metrics.map((m, i) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05 }}
                  className="glass-panel rounded-2xl p-4"
                >
                  <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    {m.label}
                  </div>
                  <div
                    style={{ color: project.accent }}
                    className="mt-1 font-display text-lg font-bold sm:text-xl"
                  >
                    {m.value}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* LIVE RUNNING EXECUTION TERMINAL */}
            <div className="glass-panel mt-10 overflow-hidden rounded-3xl border border-white/15">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/50 px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-300">
                    <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                    Live Execution Trace
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setRunKey((k) => k + 1)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] font-semibold text-white transition hover:bg-white/15"
                >
                  {progress < 100 ? (
                    <>
                      <Play className="h-3 w-3 text-emerald-400" />
                      Running {progress}%
                    </>
                  ) : (
                    <>
                      <RotateCcw className="h-3 w-3 text-cyan-400" />
                      Replay Run
                    </>
                  )}
                </button>
              </div>

              {/* Animated Progress Bar */}
              <div className="h-[2px] w-full bg-white/5">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: progress / 100 }}
                  transition={{ duration: 0.3 }}
                  style={{ backgroundColor: project.accent }}
                  className="h-full origin-left"
                />
              </div>

              <div className="bg-[#04060B] p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                <div className="mb-3 text-emerald-400">
                  <span className="text-slate-500">$ </span>
                  {runMeta.command}
                </div>
                <div className="space-y-2">
                  {runMeta.logs.slice(0, visibleLines).map((line, i) => (
                    <motion.div
                      key={`${runKey}-${i}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25 }}
                      className={
                        line.includes('✓')
                          ? 'text-emerald-300'
                          : line.includes('LEAK')
                            ? 'text-red-300'
                            : 'text-slate-300'
                      }
                    >
                      {line}
                    </motion.div>
                  ))}
                  {progress < 100 && (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="inline-block h-4 w-2 bg-emerald-400 align-middle"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Animated Architecture Pipeline */}
            <div className="mt-10">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
                <Layers className="h-4 w-4" />
                System Architecture Pipeline
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {archSteps.map((step, i) => (
                  <div key={`${step}-${i}`} className="flex items-center gap-2.5">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                      style={{ borderColor: `${project.accent}40` }}
                      className="glass-panel rounded-xl border px-4 py-2.5 font-mono text-xs text-white"
                    >
                      <span
                        style={{ color: project.accent }}
                        className="mr-2 font-bold"
                      >
                        0{i + 1}
                      </span>
                      {step}
                    </motion.div>
                    {i < archSteps.length - 1 && (
                      <ArrowRight
                        style={{ color: project.accent }}
                        className="h-4 w-4 shrink-0 opacity-75"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights & Stack */}
            <div className="mt-10 grid gap-6 md:grid-cols-[1.4fr_0.6fr]">
              <div className="glass-panel rounded-3xl p-6">
                <h2 className="mb-4 font-mono text-xs font-semibold tracking-widest text-slate-400 uppercase">
                  Engineering Details &amp; Highlights
                </h2>
                <ul className="space-y-3">
                  {project.highlights.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.06 }}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                    >
                      <CheckCircle2
                        style={{ color: project.accent }}
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="glass-panel rounded-3xl p-6">
                <h2 className="mb-4 font-mono text-xs font-semibold tracking-widest text-slate-400 uppercase">
                  Tech Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* HOW TO RUN LOCALLY (FROM GIT CLONE) */}
            {setupSteps.length > 0 && (
              <div className="glass-panel mt-10 overflow-hidden rounded-3xl border border-white/12 p-6 sm:p-7">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
                      <GitBranch className="h-4 w-4" />
                      How to Run Locally
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      Step-by-step procedure starting from{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-slate-200">
                        git clone
                      </code>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        setupSteps.map((s) => `# ${s.title}\n${s.cmd}`).join('\n\n'),
                        'all',
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[11px] font-medium text-white transition hover:border-cyan-400/50 hover:bg-white/10"
                  >
                    {copiedId === 'all' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied All!
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-cyan-400" />
                        Copy All Steps
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-3">
                  {setupSteps.map((step, i) => {
                    const stepId = `step-${i}`;
                    return (
                      <motion.div
                        key={step.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.08 + i * 0.05 }}
                        className="rounded-2xl border border-white/8 bg-[#04060B] p-4"
                      >
                        <div className="mb-2 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-200">
                            <span
                              style={{
                                backgroundColor: `${project.accent}22`,
                                color: project.accent,
                              }}
                              className="flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-bold"
                            >
                              {i + 1}
                            </span>
                            {step.title}
                          </div>
                          <button
                            type="button"
                            onClick={() => copyText(step.cmd, stepId)}
                            aria-label={`Copy command for ${step.title}`}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-slate-300 transition hover:bg-white/10 hover:text-white"
                          >
                            {copiedId === stepId ? (
                              <>
                                <Check className="h-3 w-3 text-emerald-400" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-emerald-300">
                          <code>{step.cmd}</code>
                        </pre>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Previous / Next Project Switcher */}
            <div className="mt-12 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => onSelect(prevProject)}
                className="group glass-panel flex cursor-pointer items-center gap-3 rounded-2xl p-4 text-left transition hover:border-white/25"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:-translate-x-1 group-hover:text-white" />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-slate-400 uppercase">
                    Previous Project
                  </div>
                  <div className="truncate font-display text-sm font-bold text-white">
                    {prevProject.title}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => onSelect(nextProject)}
                className="group glass-panel flex cursor-pointer items-center justify-end gap-3 rounded-2xl p-4 text-right transition hover:border-emerald-400/40"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-emerald-400 uppercase">
                    Next Project
                  </div>
                  <div className="truncate font-display text-sm font-bold text-white">
                    {nextProject.title}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-emerald-400 transition group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
