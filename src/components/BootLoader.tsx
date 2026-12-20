import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function BootLoader() {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const start = performance.now();
    const duration = 900;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setPct(Math.round(progress * 100));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => setVisible(false), 180);
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="boot-loader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#04060A]"
          aria-hidden="true"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative flex flex-col items-center"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-[11px] tracking-[0.28em] text-emerald-400 uppercase">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Initializing Portfolio
            </div>

            <div className="font-display text-3xl font-bold tracking-tight whitespace-nowrap text-white sm:text-5xl">
              KARAL <span className="text-gradient-animated">MAKS T</span>
            </div>

            <div className="mt-6 h-[2px] w-56 overflow-hidden rounded-full bg-white/10 sm:w-64">
              <motion.div
                style={{ scaleX: pct / 100 }}
                className="h-full origin-left bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500"
              />
            </div>

            <div className="mt-2.5 flex w-56 items-center justify-between font-mono text-[10px] text-slate-400 sm:w-64">
              <span>ML · TinyML · Systems</span>
              <span className="text-emerald-300">{String(pct).padStart(3, '0')}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
