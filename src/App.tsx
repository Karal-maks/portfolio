import { useState, useRef, useCallback } from 'react';
import {
  MotionConfig,
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Sparkles,
  Trophy,
  Cpu,
  Code2,
  Zap,
  ExternalLink,
} from 'lucide-react';
import {
  PROFILE,
  HERO_STATS,
  TECH_MARQUEE_ROW_1,
  TECH_MARQUEE_ROW_2,
  PROJECTS,
  SKILL_GROUPS,
  TIMELINE,
  type Project,
  type ProjectCategory,
} from './data/portfolioData';
import { NeuralCanvas } from './components/NeuralCanvas';
import { Navbar } from './components/Navbar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDetailView } from './components/ProjectDetailView';
import { FileLaunchOverlay } from './components/FileLaunchOverlay';
import { SignalLab } from './components/SignalLab';
import { BootLoader } from './components/BootLoader';
import { CursorAura } from './components/CursorAura';
import { BackToTop } from './components/BackToTop';
import { GithubIcon, LinkedinIcon } from './components/Icons';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'ML & AI',
  'Embedded & TinyML',
  'Security & Systems',
  '3D & Quantum',
];

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [launchingProject, setLaunchingProject] = useState<Project | null>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeSkillTab, setActiveSkillTab] = useState(SKILL_GROUPS[0].id);
  const [copied, setCopied] = useState(false);

  const handleOpenProject = useCallback((project: Project) => {
    setLaunchingProject(project);
  }, []);

  const handleLaunchComplete = useCallback((project: Project) => {
    setLaunchingProject(null);
    setActiveProject(project);
  }, []);

  const handleLaunchSkip = useCallback(() => {
    setLaunchingProject((curr) => {
      if (curr) setActiveProject(curr);
      return null;
    });
  }, []);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroTextY = useTransform(heroScroll, [0, 1], [0, -56]);
  const heroOrbY = useTransform(heroScroll, [0, 1], [0, 64]);
  const heroOrbScale = useTransform(heroScroll, [0, 1], [1, 0.86]);

  const marqueeRef = useRef<HTMLElement>(null);
  const { scrollYProgress: marqueeScroll } = useScroll({
    target: marqueeRef,
    offset: ['start end', 'end start'],
  });
  const marqueeShiftLeft = useTransform(marqueeScroll, [0, 1], [40, -60]);
  const marqueeShiftRight = useTransform(marqueeScroll, [0, 1], [-40, 60]);

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 60%'],
  });
  const timelineScaleY = useTransform(timelineProgress, [0, 1], [0, 1]);

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const currentSkillGroup = SKILL_GROUPS.find((g) => g.id === activeSkillTab)!;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-grid-pattern relative min-h-dvh text-slate-100">
        <BootLoader />
        <CursorAura />
        <NeuralCanvas />
        <Navbar />

        <main className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* ================= HERO SECTION ================= */}
          <section
            id="home"
            ref={heroRef}
            className="flex min-h-[92dvh] flex-col justify-center pt-28 pb-16 sm:pt-32"
          >
            <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
              <motion.div style={{ y: heroTextY }}>
                {/* Live Availability Pill */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-[11px] font-medium text-emerald-300"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {PROFILE.availability}
                </motion.div>

                {/* Main Display Headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl"
                >
                  Hi, I&apos;m{' '}
                  <span className="text-gradient-animated block whitespace-nowrap">
                    {PROFILE.name}
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.16 }}
                  className="mt-4 font-mono text-xs font-medium tracking-wide text-cyan-300 sm:text-sm"
                >
                  {PROFILE.tagline}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.24 }}
                  className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
                >
                  {PROFILE.summary}
                </motion.p>

                {/* Action CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.32 }}
                  className="mt-8 flex flex-wrap items-center gap-3"
                >
                  <a
                    href="#projects"
                    className="btn-shimmer group inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(34,197,94,0.4)]"
                  >
                    Explore 12 Projects
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10"
                  >
                    <GithubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                    LinkedIn
                  </a>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.44 }}
                  className="mt-6 flex items-center gap-2 font-mono text-xs text-slate-400"
                >
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{PROFILE.location}</span>
                </motion.div>
              </motion.div>

              {/* Right Orbital Identity Core */}
              <motion.div
                style={{ y: heroOrbY, scale: heroOrbScale }}
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80"
              >
                {/* Rotating Outer Rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-full border border-dashed border-emerald-500/35"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-5 rounded-full border border-cyan-400/25"
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_16px_#06b6d4]" />
                </motion.div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-10 rounded-full border border-purple-500/25"
                >
                  <span className="absolute right-0 bottom-4 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_#22c55e]" />
                </motion.div>

                {/* Center Avatar Glass Orb */}
                <div className="relative h-40 w-40 overflow-hidden rounded-full border-2 border-emerald-400/50 bg-[#0b101d] p-1 shadow-[0_0_60px_rgba(34,197,94,0.25)] sm:h-44 sm:w-44">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={PROFILE.name}
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>

                {/* Floating Domain Badges */}
                <motion.div
                  animate={{ y: [-4, 5, -4] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="glass-panel absolute top-4 -right-2 flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] text-emerald-300 shadow-lg"
                >
                  <Cpu className="h-3 w-3" />
                  TinyML · C99
                </motion.div>
                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="glass-panel absolute bottom-5 -left-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] text-cyan-300 shadow-lg"
                >
                  <Sparkles className="h-3 w-3" />
                  ML &amp; Agents
                </motion.div>
                <motion.div
                  animate={{ y: [-3, 6, -3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="glass-panel absolute -bottom-2 right-6 flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[10px] text-orange-300 shadow-lg"
                >
                  <Trophy className="h-3 w-3" />
                  2nd Hackathon
                </motion.div>
              </motion.div>
            </div>

            {/* Hero Telemetry Stats */}
            <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {HERO_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.38 + idx * 0.07 }}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className="glass-panel rounded-2xl p-4 transition-colors hover:border-emerald-500/35 sm:p-5"
                >
                  <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-emerald-300">
                    {stat.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                    {stat.detail}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* ================= INFINITE TECH MARQUEE ================= */}
          <section ref={marqueeRef} aria-label="Technology Stack" className="py-8">
            <div className="marquee-wrapper space-y-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <motion.div style={{ x: marqueeShiftLeft }}>
                <div className="animate-marquee-left gap-3">
                  {[...TECH_MARQUEE_ROW_1, ...TECH_MARQUEE_ROW_1].map((item, i) => (
                    <span
                      key={`r1-${i}`}
                      className="mr-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-200 whitespace-nowrap"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
              <motion.div style={{ x: marqueeShiftRight }}>
                <div className="animate-marquee-right gap-3">
                  {[...TECH_MARQUEE_ROW_2, ...TECH_MARQUEE_ROW_2].map((item, i) => (
                    <span
                      key={`r2-${i}`}
                      className="mr-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-slate-300 whitespace-nowrap"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          {/* ================= PROJECTS SECTION ================= */}
          <section id="projects" className="scroll-mt-24 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
            >
              <div>
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-emerald-400 uppercase">
                  <Code2 className="h-3.5 w-3.5" />
                  Selected Builds &amp; GitHub Repos
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Engineered Across the Full Stack
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-400">
                  Real repositories synced from{' '}
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-emerald-400 underline decoration-emerald-500/40 underline-offset-4 hover:text-emerald-300"
                  >
                    github.com/Karal-maks
                  </a>{' '}
                  plus flagship resume builds. Click any card to inspect architecture &amp; metrics.
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`relative cursor-pointer rounded-full px-3.5 py-2 text-xs font-medium transition ${
                        active ? 'text-slate-950' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="project-filter-pill"
                          transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-emerald-400"
                        />
                      )}
                      {cat}
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Animated Grid */}
            <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onSelect={handleOpenProject}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </section>

          {/* ================= INTERACTIVE SIGNAL LAB ================= */}
          <section id="lab" className="scroll-mt-24 py-20">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-cyan-400 uppercase">
                <Zap className="h-3.5 w-3.5" />
                Interactive Telemetry Playground
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Live Signal &amp; Security Lab
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">
                Real-time browser simulations inspired by my PPG LSTM pipeline, 1 kHz FOC + TinyML motor controller, and AES side-channel masking benchmark.
              </p>
            </motion.div>
            <SignalLab />
          </section>

          {/* ================= SKILLS MATRIX ================= */}
          <section id="skills" className="scroll-mt-24 py-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10"
            >
              <span className="font-mono text-xs font-semibold tracking-widest text-purple-400 uppercase">
                Technical Capabilities
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From Silicon Physics to Production AI
              </h2>
            </motion.div>

            <div className="mb-6 flex flex-wrap gap-2">
              {SKILL_GROUPS.map((group) => {
                const isActive = activeSkillTab === group.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveSkillTab(group.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition ${
                      isActive ? 'text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skills-tab-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        style={{
                          backgroundColor: `${group.color}26`,
                          borderColor: `${group.color}66`,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border"
                      />
                    )}
                    {group.label}
                  </button>
                );
              })}
            </div>

            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSkillGroup.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="grid gap-5 sm:grid-cols-2"
                >
                  {currentSkillGroup.skills.map((skill, idx) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-white/8 bg-black/25 p-4"
                    >
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-white">{skill.name}</span>
                        <span
                          style={{ color: currentSkillGroup.color }}
                          className="font-mono text-xs font-bold"
                        >
                          {skill.level}%
                        </span>
                      </div>
                      <p className="mb-3 font-mono text-[11px] text-slate-400">{skill.note}</p>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: skill.level / 100 }}
                          transition={{
                            duration: 0.7,
                            delay: idx * 0.06,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{ backgroundColor: currentSkillGroup.color }}
                          className="h-full origin-left rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </section>

          {/* ================= TIMELINE / JOURNEY ================= */}
          <section id="journey" className="scroll-mt-24 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="mb-12"
            >
              <span className="font-mono text-xs font-semibold tracking-widest text-orange-400 uppercase">
                Education &amp; Milestones
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                The Engineering Journey
              </h2>
            </motion.div>

            <div ref={timelineRef} className="relative ml-3 pl-8 sm:ml-6 sm:pl-10">
              {/* Background Track */}
              <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-white/10" />
              {/* Scroll-linked Glowing Line */}
              <motion.div
                style={{ scaleY: timelineScaleY }}
                className="absolute top-0 bottom-0 left-0 w-[2px] origin-top bg-gradient-to-b from-emerald-400 via-cyan-400 to-purple-500 shadow-[0_0_12px_rgba(34,197,94,0.6)]"
              />

              <div className="space-y-8">
                {TIMELINE.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="relative"
                  >
                    <span
                      style={{
                        backgroundColor: item.accent,
                        boxShadow: `0 0 14px ${item.accent}`,
                      }}
                      className="absolute top-2 -left-[39px] h-3.5 w-3.5 rounded-full ring-4 ring-[#05060A] sm:-left-[47px]"
                    />
                    <div className="glass-panel rounded-2xl p-5 transition hover:border-white/20">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-lg font-bold text-white">
                          {item.title}
                        </h3>
                        <span
                          style={{ color: item.accent }}
                          className="font-mono text-xs font-semibold"
                        >
                          {item.period}
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-slate-400">
                        {item.org}
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ================= CONTACT SECTION ================= */}
          <section id="contact" className="scroll-mt-24 py-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              className="glass-panel relative overflow-hidden rounded-3xl p-8 text-center sm:p-12"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,197,94,0.16),transparent_60%)]"
              />
              <span className="relative inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 font-mono text-[11px] font-semibold text-emerald-300">
                Let&apos;s Build Something High-Impact
              </span>
              <h2 className="relative mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Ready for ML, TinyML &amp; Data Roles
              </h2>
              <p className="relative mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
                Available for full-time roles, research internships, and engineering collaborations starting 2026. Reach out directly—I reply fast.
              </p>

              {/* Contact Cards */}
              <div className="relative mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 hover:shadow-[0_0_28px_rgba(34,197,94,0.45)]"
                >
                  <Mail className="h-4 w-4" />
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-mono text-xs text-slate-200 transition hover:border-emerald-400/40 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-400" />
                  {PROFILE.phone}
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-mono text-xs text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
                >
                  <GithubIcon className="h-3.5 w-3.5 text-cyan-400" />
                  github.com/Karal-maks
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-mono text-xs text-slate-200 transition hover:border-purple-400/40 hover:text-white"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 text-purple-400" />
                  in/karal-maks-9a8390259
                  <ExternalLink className="h-3 w-3 opacity-60" />
                </a>
              </div>
            </motion.div>
          </section>

          {/* ================= FOOTER ================= */}
          <footer className="flex flex-col items-center justify-between gap-3 border-t border-white/8 py-8 font-mono text-xs text-slate-500 sm:flex-row">
            <div>© 2026 {PROFILE.name}. Engineered with React, TypeScript &amp; Framer Motion.</div>
            <div>Smooth 60fps · GPU-accelerated · Reduced-motion ready</div>
          </footer>
        </main>

        {/* Floating Back-to-Top Button with Circular Scroll Progress */}
        <BackToTop />

        {/* High-Graphics 3D File Vault Launch Animation */}
        <FileLaunchOverlay
          project={launchingProject}
          onComplete={handleLaunchComplete}
          onSkip={handleLaunchSkip}
        />

        {/* Full-Page Animated Project Showcase & Live Runner */}
        <ProjectDetailView
          project={activeProject}
          allProjects={PROJECTS}
          onClose={() => setActiveProject(null)}
          onSelect={(proj) => setActiveProject(proj)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
