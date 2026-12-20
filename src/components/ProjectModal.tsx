import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers } from 'lucide-react';
import { GithubIcon } from './Icons';
import type { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
          >
            {/* Top accent bar */}
            <div
              style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
              className="absolute top-0 right-0 left-0 h-1"
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex flex-wrap items-center gap-2 pr-10">
              <span
                style={{
                  backgroundColor: `${project.accent}1f`,
                  color: project.accent,
                  borderColor: `${project.accent}44`,
                }}
                className="rounded-full border px-3 py-0.5 font-mono text-[11px] font-semibold"
              >
                {project.category}
              </span>
              <span className="font-mono text-xs text-slate-400">{project.year}</span>
              {project.badge && (
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] text-white">
                  {project.badge}
                </span>
              )}
            </div>

            <h2
              id="modal-project-title"
              className="font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-400">{project.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>

            {/* Architecture Flow */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-black/35 p-4">
              <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-emerald-400 uppercase">
                <Layers className="h-3.5 w-3.5" />
                System Architecture
              </div>
              <p className="font-mono text-xs leading-relaxed text-slate-200">
                {project.architecture}
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5"
                >
                  <div className="font-mono text-[10px] text-slate-400">{m.label}</div>
                  <div className="mt-0.5 font-mono text-xs font-semibold text-white">{m.value}</div>
                </div>
              ))}
            </div>

            {/* Highlights */}
            <div className="mt-6">
              <h3 className="mb-3 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Engineering Highlights
              </h3>
              <ul className="space-y-2.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">
                    <CheckCircle2
                      style={{ color: project.accent }}
                      className="mt-0.5 h-4 w-4 shrink-0"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-white/[0.06] px-2.5 py-1 font-mono text-[11px] text-slate-200 ring-1 ring-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Footer CTA */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  <GithubIcon className="h-4 w-4" />
                  Open Repository on GitHub
                </a>
              ) : (
                <span className="font-mono text-xs text-slate-400">
                  Documented from Resume Archive
                </span>
              )}
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
