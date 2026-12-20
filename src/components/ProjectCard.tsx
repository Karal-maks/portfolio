import { useRef, type MouseEvent } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import type { Project } from '../data/portfolioData';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
  index: number;
}

export function ProjectCard({ project, onSelect, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRX = useSpring(rotateX, { stiffness: 220, damping: 20 });
  const springRY = useSpring(rotateY, { stiffness: 220, damping: 20 });

  const spotlightBg = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${project.glow}, transparent 70%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    const rx = ((y - rect.height / 2) / (rect.height / 2)) * -5;
    const ry = ((x - rect.width / 2) / (rect.width / 2)) * 5;
    rotateX.set(rx);
    rotateY.set(ry);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      style={{ perspective: 900 }}
      className={project.featured ? 'md:col-span-1' : ''}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        style={{
          rotateX: springRX,
          rotateY: springRY,
          transformStyle: 'preserve-3d',
        }}
        className="group glass-panel relative flex h-full cursor-pointer flex-col justify-between overflow-hidden rounded-2xl p-6 transition-colors duration-300 hover:border-white/20 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
      >
        {/* Cursor-tracking Spotlight Glow */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Top Accent Line */}
        <div
          aria-hidden="true"
          style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
          className="absolute top-0 right-0 left-0 h-[2px] opacity-60 transition-opacity group-hover:opacity-100"
        />

        <div className="relative z-10">
          {/* Header Row */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                style={{
                  backgroundColor: `${project.accent}1f`,
                  color: project.accent,
                  borderColor: `${project.accent}44`,
                }}
                className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide uppercase"
              >
                {project.category}
              </span>
              {project.badge && (
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-200">
                  {project.badge}
                </span>
              )}
            </div>
            <span className="font-mono text-[11px] text-slate-400">{project.year}</span>
          </div>

          {/* Title */}
          <h3 className="font-display text-xl font-bold tracking-tight text-white transition group-hover:text-emerald-200">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-slate-400">{project.subtitle}</p>
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300">
            {project.summary}
          </p>
        </div>

        <div className="relative z-10 mt-5">
          {/* Key Metrics Pills */}
          <div className="mb-4 grid grid-cols-2 gap-2">
            {project.metrics.slice(0, 2).map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/8 bg-black/30 px-3 py-2"
              >
                <div className="font-mono text-[10px] text-slate-400">{m.label}</div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-white">{m.value}</div>
              </div>
            ))}
          </div>

          {/* Tech Tags */}
          <div className="mb-4 flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[10px] text-slate-300 ring-1 ring-white/8"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                +{project.tags.length - 4}
              </span>
            )}
          </div>

          {/* Footer Action */}
          <div className="flex items-center justify-between border-t border-white/8 pt-3.5 text-xs font-medium">
            <span className="flex items-center gap-1 text-emerald-400 transition group-hover:translate-x-0.5">
              Open &amp; Run Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`View ${project.title} on GitHub`}
                className="flex items-center gap-1 text-slate-400 transition hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                Code
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
