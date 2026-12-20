import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Folder, FolderOpen, FileCode2, FileText, Cpu, CheckCircle2 } from 'lucide-react';
import type { Project } from '../data/portfolioData';

interface FileLaunchOverlayProps {
  project: Project | null;
  onComplete: (project: Project) => void;
  onSkip: () => void;
}

const DUMMY_FOLDERS = [
  'rosso-twin-f1',
  'embedded-rtos-tinyml',
  'server-anomaly-engine',
  'private-federated-learning',
  'agentic-data-scientist',
  'churn-analytics',
];

function getProjectFiles(project: Project): { name: string; type: 'code' | 'doc' | 'cfg' }[] {
  switch (project.id) {
    case 'embedded-rtos-tinyml':
      return [
        { name: 'include/tinyml_weights.h', type: 'code' },
        { name: 'src/foc_dsp_engine.c', type: 'code' },
        { name: 'ml_pipeline/train_export.py', type: 'cfg' },
        { name: 'README.md', type: 'doc' },
      ];
    case 'rosso-twin-f1':
      return [
        { name: 'models/ferrari_sf26.glb', type: 'cfg' },
        { name: 'frontend/DamageReportPanel.tsx', type: 'code' },
        { name: 'backend/telemetry_stream.py', type: 'code' },
        { name: 'docker-compose.yml', type: 'doc' },
      ];
    case 'quantum-vlsi-qec':
      return [
        { name: 'quantum/circuit_quantum_alu.py', type: 'code' },
        { name: 'vlsi/syndrome_decoder.v', type: 'code' },
        { name: 'vlsi/tb_decoder.v', type: 'cfg' },
        { name: 'README.md', type: 'doc' },
      ];
    case 'pqc-sidechannel-iot-gateway':
      return [
        { name: 'pqc_gateway/pqc_node_gateway.py', type: 'code' },
        { name: 'hardware_sca/cpa_attack_masking.py', type: 'code' },
        { name: 'tests/test_masking.py', type: 'cfg' },
        { name: 'README.md', type: 'doc' },
      ];
    case 'server-anomaly-engine':
      return [
        { name: 'models/lstm_autoencoder.py', type: 'code' },
        { name: 'models/distilroberta_triage.py', type: 'code' },
        { name: 'infra/prometheus.yml', type: 'cfg' },
        { name: 'docker-compose.yml', type: 'doc' },
      ];
    default:
      return [
        { name: 'src/main.py', type: 'code' },
        { name: 'src/pipeline.py', type: 'code' },
        { name: 'tests/test_suite.py', type: 'cfg' },
        { name: 'README.md', type: 'doc' },
      ];
  }
}

export function FileLaunchOverlay({ project, onComplete, onSkip }: FileLaunchOverlayProps) {
  const [stage, setStage] = useState<'scan' | 'select' | 'open'>('scan');

  useEffect(() => {
    if (!project) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete(project);
      return;
    }

    setStage('scan');
    const t1 = window.setTimeout(() => setStage('select'), 420);
    const t2 = window.setTimeout(() => setStage('open'), 880);
    const t3 = window.setTimeout(() => onComplete(project), 1380);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [project, onComplete]);

  const files = project ? getProjectFiles(project) : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="file-launch-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.28 }}
          onClick={onSkip}
          className="fixed inset-0 z-[60] flex cursor-pointer items-center justify-center overflow-hidden bg-[#04060B]/95 p-4 backdrop-blur-2xl"
          role="status"
          aria-live="polite"
          aria-label={`Opening ${project.title}`}
        >
          {/* Animated Perspective Grid Floor */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ perspective: '900px' }}
          >
            <motion.div
              initial={{ opacity: 0, rotateX: 62, y: 120 }}
              animate={{ opacity: 0.45, rotateX: 62, y: 60 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -inset-x-40 top-1/3 bottom-[-40%]"
              style={{
                backgroundImage: `linear-gradient(to right, ${project.accent}33 1px, transparent 1px), linear-gradient(to bottom, ${project.accent}33 1px, transparent 1px)`,
                backgroundSize: '48px 48px',
                maskImage: 'radial-gradient(ellipse at center, black 25%, transparent 72%)',
              }}
            />
          </div>

          {/* Radial Accent Core Glow */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: stage === 'open' ? 1.8 : 1.1, opacity: 0.85 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            style={{
              background: `radial-gradient(circle, ${project.glow} 0%, transparent 62%)`,
            }}
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full blur-2xl"
          />

          {/* Main Holographic File Explorer Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.86, rotateX: 16, y: 36 }}
            animate={{
              opacity: 1,
              scale: stage === 'open' ? 1.04 : 1,
              rotateX: 0,
              y: 0,
            }}
            exit={{ opacity: 0, scale: 1.12 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: 1200 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#070B14]/90 p-5 shadow-[0_30px_120px_rgba(0,0,0,0.85)] sm:p-7"
          >
            {/* Laser Scan Beam */}
            <motion.div
              aria-hidden="true"
              initial={{ top: '-10%' }}
              animate={{ top: '110%' }}
              transition={{ duration: 0.9, repeat: 1, ease: 'linear' }}
              style={{
                background: `linear-gradient(to bottom, transparent, ${project.accent}55, transparent)`,
              }}
              className="pointer-events-none absolute right-0 left-0 z-20 h-16"
            />

            {/* Window Header */}
            <div className="mb-5 flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-300">
                  ~/Karal-maks/repositories/
                  <span style={{ color: project.accent }} className="font-semibold">
                    {stage === 'scan' ? '...' : project.id}
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={onSkip}
                className="cursor-pointer rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                Skip
              </button>
            </div>

            {/* Stage 1 & 2: Selecting Folder from File Grid */}
            <AnimatePresence mode="wait">
              {stage !== 'open' ? (
                <motion.div
                  key="folder-grid"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-2 gap-3 sm:grid-cols-3"
                >
                  {(DUMMY_FOLDERS.includes(project.id)
                    ? DUMMY_FOLDERS
                    : [project.id, ...DUMMY_FOLDERS.slice(0, 5)]
                  ).map((folderName, idx) => {
                    const isTarget = folderName === project.id;
                    const highlighted = stage === 'select' && isTarget;
                    const dimmed = stage === 'select' && !isTarget;

                    return (
                      <motion.div
                        key={folderName}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{
                          opacity: dimmed ? 0.22 : 1,
                          scale: highlighted ? 1.08 : dimmed ? 0.94 : 1,
                          y: 0,
                        }}
                        transition={{
                          duration: 0.28,
                          delay: stage === 'scan' ? idx * 0.04 : 0,
                        }}
                        style={{
                          borderColor: highlighted ? project.accent : 'rgba(255,255,255,0.08)',
                          boxShadow: highlighted ? `0 0 32px ${project.glow}` : 'none',
                        }}
                        className="relative flex flex-col items-start gap-2 rounded-2xl border bg-black/40 p-3.5"
                      >
                        <div className="flex w-full items-center justify-between">
                          {highlighted ? (
                            <FolderOpen
                              style={{ color: project.accent }}
                              className="h-6 w-6"
                            />
                          ) : (
                            <Folder className="h-6 w-6 text-slate-400" />
                          )}
                          {highlighted && (
                            <span
                              style={{ color: project.accent }}
                              className="font-mono text-[9px] font-bold tracking-wider uppercase"
                            >
                              LOCKED
                            </span>
                          )}
                        </div>
                        <span
                          className={`w-full truncate font-mono text-[11px] font-medium ${
                            highlighted ? 'text-white' : 'text-slate-400'
                          }`}
                        >
                          {folderName}
                        </span>
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                /* Stage 3: Bursting Open Files Inside Chosen Project */
                <motion.div
                  key="file-burst"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-black/50 p-4">
                    <div
                      style={{
                        backgroundColor: `${project.accent}22`,
                        color: project.accent,
                      }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                    >
                      <FolderOpen className="h-6 w-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-display text-lg font-bold text-white">
                          {project.title}
                        </span>
                        <CheckCircle2
                          style={{ color: project.accent }}
                          className="h-4 w-4 shrink-0"
                        />
                      </div>
                      <div className="font-mono text-[11px] text-slate-400">
                        Opening project files &amp; launching live runner...
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {files.map((file, i) => {
                      const Icon =
                        file.type === 'code'
                          ? FileCode2
                          : file.type === 'doc'
                            ? FileText
                            : Cpu;
                      return (
                        <motion.div
                          key={file.name}
                          initial={{ opacity: 0, x: -16, scale: 0.95 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          transition={{ delay: i * 0.055, duration: 0.25 }}
                          style={{ borderColor: `${project.accent}35` }}
                          className="flex items-center gap-2.5 rounded-xl border bg-black/45 px-3.5 py-2.5 font-mono text-[11px] text-slate-200"
                        >
                          <Icon style={{ color: project.accent }} className="h-4 w-4 shrink-0" />
                          <span className="truncate">{file.name}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Progress & Status */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-wider uppercase">
                <span style={{ color: project.accent }}>
                  {stage === 'scan' && '01 · Scanning Repository Vault'}
                  {stage === 'select' && `02 · Selecting ${project.id}`}
                  {stage === 'open' && '03 · Opening Files & Launching View'}
                </span>
                <span className="text-slate-400">
                  {stage === 'scan' ? '34%' : stage === 'select' ? '72%' : '100%'}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: stage === 'scan' ? 0.34 : stage === 'select' ? 0.72 : 1,
                  }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    background: `linear-gradient(90deg, ${project.accent}, #06B6D4)`,
                  }}
                  className="h-full origin-left rounded-full"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
