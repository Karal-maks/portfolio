import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cpu, ShieldCheck } from 'lucide-react';

type LabMode = 'ppg' | 'foc' | 'cpa';

const LAB_MODES: {
  id: LabMode;
  label: string;
  tag: string;
  color: string;
  icon: typeof Activity;
  statA: string;
  statB: string;
  caption: string;
}[] = [
  {
    id: 'ppg',
    label: 'PPG Biosignal',
    tag: 'LSTM Health Analytics',
    color: '#22C55E',
    icon: Activity,
    statA: '100 Hz Sampling',
    statB: 'Denoised → SQL ETL',
    caption: 'Synthetic photoplethysmography systolic/dicrotic pulse waveform modeled for LSTM time-series ingestion.',
  },
  {
    id: 'foc',
    label: 'FOC 3-Phase SVPWM',
    tag: 'C99 TinyML Motor Guard',
    color: '#06B6D4',
    icon: Cpu,
    statA: '1 kHz Fast Loop',
    statB: '0.002–0.004 ms MLP',
    caption: 'Clarke/Park transformed 3-phase inverter modulation waves feeding a 64-sample ping-pong TinyML buffer.',
  },
  {
    id: 'cpa',
    label: 'AES CPA Correlation',
    tag: 'Side-Channel Defense',
    color: '#A855F7',
    icon: ShieldCheck,
    statA: 'Unprotected r ≈ 0.81',
    statB: 'Masked r ≈ 0.13',
    caption: 'Pearson correlation across 256 AES key hypotheses: Boolean masking suppresses the secret-key spike.',
  },
];

export function SignalLab() {
  const [mode, setMode] = useState<LabMode>('ppg');
  const [masked, setMasked] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const activeConfig = LAB_MODES.find((m) => m.id === mode)!;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let phase = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(rect.width, 300);
      const h = Math.max(rect.height, 220);

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Grid lines
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 44) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      if (mode === 'ppg') {
        const mid = h * 0.62;
        ctx.save();
        ctx.shadowColor = '#22C55E';
        ctx.shadowBlur = 12;
        ctx.strokeStyle = '#22C55E';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 2) {
          const u = ((x * 0.016 + phase * 0.025) % 1 + 1) % 1;
          const systolic = Math.exp(-Math.pow((u - 0.24) / 0.055, 2)) * 95;
          const dicrotic = Math.exp(-Math.pow((u - 0.45) / 0.075, 2)) * 34;
          const baseline = Math.sin(x * 0.01 + phase * 0.03) * 4;
          const y = mid - systolic - dicrotic + baseline;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      } else if (mode === 'foc') {
        const mid = h * 0.5;
        const phases = [
          { offset: 0, color: '#06B6D4', label: 'U' },
          { offset: (2 * Math.PI) / 3, color: '#22C55E', label: 'V' },
          { offset: (4 * Math.PI) / 3, color: '#EF4444', label: 'W' },
        ];
        phases.forEach((p) => {
          ctx.save();
          ctx.strokeStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 2) {
            const theta = x * 0.024 + phase * 0.045 + p.offset;
            // SVPWM third-harmonic injected waveform
            const wave = Math.sin(theta) + (1 / 6) * Math.sin(3 * theta);
            const y = mid - wave * (h * 0.31);
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
        });
      } else {
        // CPA correlation chart across 256 AES key hypotheses
        const baseY = h * 0.84;
        const chartH = h * 0.68;
        const secretIdx = 142;

        // Baseline threshold
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(0, baseY - chartH * 0.25);
        ctx.lineTo(w, baseY - chartH * 0.25);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = masked ? '#22C55E' : '#EF4444';
        ctx.shadowColor = masked ? '#22C55E' : '#EF4444';
        ctx.shadowBlur = 10;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i < 256; i++) {
          const x = (i / 255) * w;
          const noise = Math.abs(Math.sin(i * 12.9898 + phase * 0.04) * Math.cos(i * 78.233)) * 0.11;
          const r = i === secretIdx ? (masked ? 0.13 : 0.81) : 0.03 + noise;
          const y = baseY - r * chartH;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Peak label
        const px = (secretIdx / 255) * w;
        const py = baseY - (masked ? 0.13 : 0.81) * chartH;
        ctx.fillStyle = masked ? '#4ADE80' : '#F87171';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(
          masked ? 'Key 0x8E: r ≈ 0.13 (DEFENDED)' : 'Key 0x8E: r ≈ 0.81 (LEAKED)',
          Math.min(px + 10, w - 210),
          Math.max(py - 8, 22),
        );
      }

      phase += 1;
      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, [mode, masked]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      className="glass-panel overflow-hidden rounded-3xl p-5 sm:p-7"
    >
      {/* Tabs */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {LAB_MODES.map((m) => {
            const Icon = m.icon;
            const isActive = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`relative flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  isActive ? 'text-slate-950' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="signal-lab-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    style={{ backgroundColor: m.color }}
                    className="absolute inset-0 -z-10 rounded-full"
                  />
                )}
                <Icon className="h-3.5 w-3.5" />
                {m.label}
              </button>
            );
          })}
        </div>

        {mode === 'cpa' && (
          <button
            type="button"
            onClick={() => setMasked((v) => !v)}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
              masked
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                : 'border-red-400/40 bg-red-500/15 text-red-300'
            }`}
          >
            {masked ? 'Boolean Masking: ON' : 'Boolean Masking: OFF'}
          </button>
        )}
      </div>

      {/* Live Canvas Display */}
      <div className="signal-scanline relative h-60 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#04060B] sm:h-72">
        <canvas ref={canvasRef} className="h-full w-full" />
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="rounded-md border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-slate-300 backdrop-blur">
            {activeConfig.tag}
          </span>
          <span
            style={{ color: activeConfig.color }}
            className="rounded-md border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[10px] backdrop-blur"
          >
            LIVE SIM
          </span>
        </div>
        <div className="pointer-events-none absolute right-3 bottom-3 flex flex-wrap gap-2">
          <span className="rounded-md border border-white/10 bg-black/65 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur">
            {activeConfig.statA}
          </span>
          <span className="rounded-md border border-white/10 bg-black/65 px-2.5 py-1 font-mono text-[10px] text-emerald-300 backdrop-blur">
            {activeConfig.statB}
          </span>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-400 sm:text-sm">
        {activeConfig.caption}
      </p>
    </motion.div>
  );
}
