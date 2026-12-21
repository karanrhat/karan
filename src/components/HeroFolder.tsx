import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Plus } from 'lucide-react';
import { FOLDER_FAN_SLOTS, PORTFOLIO_DATA, ProjectItem } from '../data/portfolio';

interface HeroFolderProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onAddProject: () => void;
  onExploreWork: () => void;
}

export function HeroFolder({
  projects,
  onSelectProject,
  onAddProject,
  onExploreWork,
}: HeroFolderProps) {
  const folderWrapRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTappedOpen, setIsTappedOpen] = useState(false);

  const [isMobile, setIsMobile] = useState(false);

  const isOpen = isHovered || isTappedOpen;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Normalized mouse coordinates (-0.5 to 0.5) relative to the folder
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, { stiffness: 180, damping: 24, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 24, mass: 0.6 });

  // 3D tilt angles
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  // Moving dynamic matte sheen across the front flap
  const sheenX = useTransform(smoothX, [-0.5, 0.5], ['12%', '88%']);
  const sheenY = useTransform(smoothY, [-0.5, 0.5], ['10%', '90%']);
  const sheenBackground = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(480px circle at ${x} ${y}, rgba(255, 255, 255, 0.14) 0%, rgba(255, 255, 255, 0.04) 36%, rgba(255, 255, 255, 0) 70%)`
  );

  const featured = projects.filter((p) => p.featuredInFolder);
  const folderProjects = (featured.length > 0 ? featured : projects).slice(0, 4);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = folderWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(x);
    rawY.set(y);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const handleFolderToggle = () => {
    // Support tap-to-open cleanly on touch/mobile and click toggle when desired
    if (window.matchMedia('(hover: none)').matches) {
      setIsTappedOpen((prev) => !prev);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 pb-20 pt-28 sm:px-8"
    >
      {/* Subtle overhead ambient studio key light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[28%] h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 45%, transparent 72%)',
        }}
      />

      {/* Mobile status badge */}
      <div className="mb-6 flex items-center gap-2 rounded-full border border-white/14 bg-[#121212]/80 px-3.5 py-1.5 backdrop-blur-md lg:hidden">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <span className="font-mono text-[10px] tracking-[0.14em] text-white/90">
          {PORTFOLIO_DATA.personal.availability}
        </span>
      </div>

      {/* Main 3D Interactive Matte Folder */}
      <motion.div
        initial={{ opacity: 0, y: 42, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-[780px] flex-col items-center justify-center"
        style={{ perspective: 1600 }}
      >
        <motion.div
          ref={folderWrapRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleFolderToggle}
          data-cursor="folder"
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative mt-16 aspect-[16/10.5] w-full max-w-[720px] select-none sm:mt-20"
        >
          {/* Ambient ground shadow beneath the physical folder */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: isOpen ? 0.95 : 0.72,
              scaleX: isOpen ? 1.04 : 0.96,
              y: isOpen ? 18 : 10,
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -bottom-10 left-[8%] right-[8%] h-14 rounded-full bg-black/90 blur-2xl"
          />

          {/* BACK PANEL + TOP TAB */}
          <div
            className="matte-folder-back absolute inset-0 rounded-[22px] border border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_40px_90px_-15px_rgba(0,0,0,0.9)] sm:rounded-[28px]"
            style={{ transform: 'translateZ(-18px)' }}
          >
            {/* Raised folder back tab (left-side classic physical profile) */}
            <div className="absolute -top-[30px] left-0 flex h-[38px] w-[42%] items-center rounded-t-[16px] border-l border-r border-t border-white/16 bg-gradient-to-b from-[#232323] to-[#161616] px-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] sm:-top-[38px] sm:h-[46px] sm:w-[36%] sm:rounded-t-[20px]">
              <span className="font-mono text-[9px] tracking-[0.2em] text-white/55 sm:text-[10px]">
                PROJECTS // {String(projects.length).padStart(2, '0')}
              </span>
            </div>

            {/* Minimal geometric logo mark on top-right of back rim */}
            <div className="absolute right-5 top-4 flex items-center gap-2 sm:right-7 sm:top-5">
              <span className="hidden font-mono text-[9px] tracking-[0.2em] text-white/35 sm:inline">
                EDITION {PORTFOLIO_DATA.personal.year}
              </span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                className="text-white/65"
                aria-hidden="true"
              >
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M12 7L17 12L12 17L7 12L12 7Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </div>

            {/* Subtle inner dark pocket lining */}
            <div className="absolute inset-x-3 bottom-3 top-12 rounded-[16px] border border-white/[0.04] bg-[#060606]/90 sm:inset-x-5 sm:top-14 sm:rounded-[20px]" />
          </div>

          {/* FANNING PROJECT PREVIEW CARDS INSIDE THE FOLDER */}
          <div
            className="pointer-events-none absolute inset-x-0 top-6 bottom-6 flex items-center justify-center sm:top-8 sm:bottom-8"
            style={{ transform: 'translateZ(6px)' }}
          >
            {folderProjects.length === 0 ? (
              <motion.button
                type="button"
                data-cursor="pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddProject();
                }}
                initial={false}
                animate={{
                  y: isOpen ? (isMobile ? -68 : -106) : 18,
                  scale: isOpen ? 1 : 0.88,
                  opacity: isOpen ? 1 : 0.72,
                }}
                whileHover={isOpen ? { y: isMobile ? -80 : -122, scale: 1.04 } : undefined}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="pointer-events-auto flex h-[145px] w-[195px] flex-col items-center justify-center gap-2 rounded-[18px] border border-dashed border-white/25 bg-[#121212] p-4 text-center shadow-[0_24px_48px_rgba(0,0,0,0.85)] sm:h-[195px] sm:w-[240px]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white">
                  <Plus className="h-5 w-5" />
                </span>
                <span className="font-display text-[13px] font-semibold text-white">
                  Add Project
                </span>
                <span className="font-mono text-[9px] tracking-[0.12em] text-[#8A8A8A]">
                  NO PROJECTS YET
                </span>
              </motion.button>
            ) : (
              folderProjects.map((project, idx) => {
              const { rotate, xOffset, yLift, zIndex } =
                FOLDER_FAN_SLOTS[idx % FOLDER_FAN_SLOTS.length];
              const spreadFactor = isMobile ? 0.56 : 1;
              const liftFactor = isMobile ? 0.68 : 1;
              const restingY = (isMobile ? 8 : 16) + idx * 3;
              const restingRotate = (idx - 1.5) * 1.4;
              const restingX = (idx - 1.5) * (isMobile ? 8 : 14);

              return (
                <motion.button
                  key={project.id}
                  type="button"
                  data-cursor="project"
                  aria-label={`Open ${project.title} case study`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(project);
                  }}
                  initial={false}
                  animate={{
                    x: isOpen ? xOffset * spreadFactor : restingX,
                    y: isOpen ? yLift * liftFactor : restingY,
                    rotate: isOpen ? rotate : restingRotate,
                    scale: isOpen ? 1 : 0.86,
                    opacity: isOpen ? 1 : 0.72,
                  }}
                  whileHover={
                    isOpen
                      ? {
                          y: yLift * liftFactor - (isMobile ? 16 : 28),
                          scale: 1.07,
                          rotate: rotate * 0.45,
                          zIndex: 45,
                        }
                      : undefined
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                    delay: isOpen ? idx * 0.045 : 0,
                  }}
                  style={{ zIndex }}
                  className="pointer-events-auto group absolute h-[145px] w-[132px] overflow-hidden rounded-[16px] border border-white/22 bg-[#141414] text-left shadow-[0_24px_48px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.28)] sm:h-[215px] sm:w-[195px] sm:rounded-[20px]"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.accentGradient}`}
                  />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-2.5 sm:p-3.5">
                    <div>
                      <p className="font-mono text-[8px] tracking-[0.16em] text-white/65 sm:text-[9px]">
                        {project.index}
                      </p>
                      <p className="font-display text-[11px] font-semibold leading-tight text-white sm:text-[13px]">
                        {project.title}
                      </p>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-white/80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </motion.button>
              );
            }))}
          </div>

          {/* FRONT MATTE-BLACK FLAP (Tilts forward in 3D on hover/tap) */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 top-[9%] z-30"
            style={{ transform: 'translateZ(26px)', transformStyle: 'preserve-3d' }}
          >
            <motion.div
              animate={{
                rotateX: isOpen ? -22 : 0,
                y: isOpen ? 18 : 0,
              }}
              transition={{
                type: 'spring',
                stiffness: 220,
                damping: 22,
                mass: 0.75,
              }}
              style={{
                transformOrigin: 'bottom center',
                transformStyle: 'preserve-3d',
              }}
              className="matte-folder-surface specular-edge pointer-events-auto absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] border border-white/16 p-6 shadow-[0_32px_70px_-10px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.28)] sm:rounded-[28px] sm:p-10"
            >
            {/* Dynamic cursor-tracked matte light sheen */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-90"
              style={{ background: sheenBackground }}
            />

            {/* Subtle horizontal metallic crease groove */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[1px] h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 bottom-5 h-[1px] bg-white/[0.06] sm:inset-x-10"
            />

            {/* Top row of flap: diagonal arrow + interactive hint pill */}
            <div className="relative z-10 flex items-start justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] sm:h-11 sm:w-11">
                <ArrowDownRight
                  className={`h-4 w-4 text-white/90 transition-transform duration-300 sm:h-5 sm:w-5 ${
                    isOpen ? 'rotate-45 text-white' : ''
                  }`}
                />
              </div>

              <span className="rounded-full border border-white/14 bg-black/35 px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-white/65 backdrop-blur-sm sm:text-[10px]">
                {isOpen
                  ? folderProjects.length > 0
                    ? 'SELECT A PROJECT ↑'
                    : 'ADD A PROJECT ↑'
                  : 'HOVER TO OPEN'}
              </span>
            </div>

            {/* Center/Bottom massive display title & role subtitle */}
            <div className="relative z-10 mt-auto pb-2 sm:pb-4">
              <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A] sm:mb-3 sm:text-[12px]">
                {PORTFOLIO_DATA.personal.roleSubtitle}
              </p>

              <div className="flex items-end justify-between gap-4">
                <h1 className="font-display pb-1 text-[clamp(2.4rem,6.8vw,5rem)] font-bold leading-[1.04] tracking-[-0.04em] text-white">
                  {PORTFOLIO_DATA.personal.name}
                </h1>

                <div className="flex shrink-0 flex-col items-end pb-1">
                  <span className="font-mono text-lg font-medium tracking-[-0.02em] text-white/90 sm:text-2xl">
                    {PORTFOLIO_DATA.personal.year}
                  </span>
                </div>
              </div>
            </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Subtle tactile caption & CTA directly beneath folder */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:mt-12"
        >
          <button
            type="button"
            onClick={onExploreWork}
            data-cursor="pointer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[12px] font-semibold tracking-[0.06em] text-black transition-all duration-250 hover:bg-black hover:text-white hover:ring-1 hover:ring-white/40"
          >
            VIEW PROJECTS
            <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>

          <div className="hidden items-center gap-5 rounded-full border border-white/10 bg-[#111111]/70 px-5 py-2.5 backdrop-blur-sm sm:flex">
            {PORTFOLIO_DATA.heroMetrics.map((m) => (
              <div key={m.label} className="flex items-baseline gap-1.5">
                <span className="font-display text-[13px] font-semibold text-white">
                  {m.value}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#8A8A8A]">
                  {m.label.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Fixed/anchored minimal corner branding at bottom-left */}
      <div className="absolute bottom-6 left-5 z-20 flex items-center gap-2 sm:bottom-8 sm:left-8">
        <span className="h-1.5 w-1.5 rounded-full bg-white/75" />
        <span className="font-mono text-[10px] tracking-[0.2em] text-white/75">
          {PORTFOLIO_DATA.personal.brandMark}
        </span>
        <span className="font-mono text-[10px] text-white/25">|</span>
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
          {PORTFOLIO_DATA.personal.studioTag}
        </span>
      </div>

      {/* Subtle scroll indicator bottom-right */}
      <div className="absolute bottom-6 right-5 z-20 hidden items-center gap-2.5 sm:bottom-8 sm:right-8 sm:flex">
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
          SCROLL TO EXPLORE
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-xs text-white/70"
        >
          ↓
        </motion.span>
      </div>
    </section>
  );
}
