import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Pencil, Plus } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface ProjectsEditorialProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
  onAddProject: () => void;
  onEditProject: (project: ProjectItem) => void;
}

export function ProjectsEditorial({
  projects,
  onSelectProject,
  onAddProject,
  onEditProject,
}: ProjectsEditorialProps) {
  const showcaseRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-linked parallax for oversized background letterforms
  const wordXLeft = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const wordXRight = useTransform(scrollYProgress, [0, 1], ['5%', '-5%']);

  // Differential vertical parallax for asymmetric floating media cards
  const cardSlowY = useTransform(scrollYProgress, [0, 1], [45, -45]);
  const cardFastY = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const cardReverseY = useTransform(scrollYProgress, [0, 1], [-28, 48]);

  const first = projects[0];
  const second = projects[1];
  const third = projects[2];
  const fourth = projects[3];
  const remaining = projects.slice(4);

  return (
    <section
      id="projects"
      ref={showcaseRef}
      className="relative w-full overflow-hidden py-24 sm:py-36"
    >
      {/* Top header + simple "+ Add Project" button */}
      <div className="mx-auto mb-10 flex max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 sm:mb-16 sm:px-10">
        <div>
          <p className="mb-2 font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
            [ 01 / PROJECTS ]
          </p>
          <p className="max-w-md text-[14px] leading-relaxed text-[#8A8A8A]">
            Websites and full-stack apps. Add your own live links anytime.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A] sm:inline">
            {String(projects.length).padStart(2, '0')} ITEMS
          </span>
          <button
            type="button"
            onClick={onAddProject}
            data-cursor="pointer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-black transition-all duration-200 hover:bg-black hover:text-white hover:ring-1 hover:ring-white/45"
          >
            <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
            Add Project
          </button>
        </div>
      </div>

      {/* Empty state if user deletes every project */}
      {projects.length === 0 && (
        <div className="mx-auto max-w-[720px] px-5 py-20 text-center">
          <div className="rounded-[26px] border border-white/14 bg-[#101010]/85 p-12 backdrop-blur-md">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
              NO PROJECTS YET
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-white">
              Add your first website or app
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-[13.5px] text-[#8A8A8A]">
              Include a title, live website URL, tech stack, and short summary.
            </p>
            <button
              type="button"
              onClick={onAddProject}
              data-cursor="pointer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[12px] font-semibold text-black transition-all hover:bg-black hover:text-white hover:ring-1 hover:ring-white/45"
            >
              <Plus className="h-4 w-4" />
              Add Project
            </button>
          </div>
        </div>
      )}

      {/* ================================
          BAND 1 — "SELECTED" Editorial Collage
         ================================ */}
      {(first || second) && (
        <div className="relative mx-auto min-h-[680px] max-w-[1520px] px-5 sm:min-h-[820px] sm:px-10">
          {/* Massive edge-to-edge background geometric typography */}
          <motion.div
            aria-hidden="true"
            style={{ x: wordXLeft }}
            className="pointer-events-none absolute inset-x-0 top-[20%] z-0 flex select-none items-center justify-center overflow-hidden sm:top-[24%]"
          >
            <span className="whitespace-nowrap font-syne text-[clamp(4.8rem,19vw,18rem)] font-extrabold leading-[0.82] tracking-[-0.055em] text-white">
              SELECTED
            </span>
          </motion.div>

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
            {first && (
              <>
                <div className="flex flex-col justify-between lg:col-span-3 lg:pt-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-2"
                  >
                    <p className="font-mono text-[10px] tracking-[0.2em] text-white/90">
                      {first.index} / {first.category.toUpperCase()}
                    </p>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                      {first.title}
                    </h3>
                    <p className="max-w-[260px] text-[13px] leading-relaxed text-[#8A8A8A]">
                      {first.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {first.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/16 bg-[#0b0b0b]/80 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-white/80 backdrop-blur-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(first)}
                        data-cursor="pointer"
                        className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.06em] text-black transition-all duration-200 hover:bg-black hover:text-white hover:ring-1 hover:ring-white/40"
                      >
                        OPEN
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditProject(first)}
                        data-cursor="pointer"
                        aria-label={`Edit ${first.title}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/18 bg-[#0e0e0e]/85 px-3.5 py-2.5 font-mono text-[10px] tracking-[0.1em] text-white/80 transition-colors hover:border-white/50 hover:text-white"
                      >
                        <Pencil className="h-3 w-3" />
                        EDIT
                      </button>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  style={{ y: cardSlowY }}
                  className="lg:col-span-5 lg:pt-2"
                >
                  <EditorialCard
                    project={first}
                    aspectClass="aspect-[4/4]"
                    onSelect={() => onSelectProject(first)}
                  />
                </motion.div>
              </>
            )}

            {second && (
              <motion.div
                style={{ y: cardFastY }}
                className="flex flex-col gap-5 lg:col-span-4 lg:mt-40"
              >
                <EditorialCard
                  project={second}
                  aspectClass="aspect-[4/3.1]"
                  onSelect={() => onSelectProject(second)}
                  compact
                />
                <div className="rounded-[20px] border border-white/10 bg-[#0d0d0d]/82 p-5 backdrop-blur-md">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-white/85">
                      {second.index} / {second.title.toUpperCase()}
                    </span>
                    <button
                      type="button"
                      onClick={() => onEditProject(second)}
                      data-cursor="pointer"
                      className="inline-flex items-center gap-1 font-mono text-[9px] tracking-[0.12em] text-[#8A8A8A] transition-colors hover:text-white"
                    >
                      <Pencil className="h-3 w-3" />
                      EDIT
                    </button>
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#8A8A8A]">
                    {second.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {second.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(second)}
                      data-cursor="pointer"
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-white transition-opacity hover:opacity-70"
                    >
                      VIEW <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* ================================
          BAND 2 — "WORK" Asymmetric Showcase
         ================================ */}
      {(third || fourth) && (
        <div className="relative mx-auto mt-20 min-h-[680px] max-w-[1520px] px-5 sm:mt-28 sm:min-h-[820px] sm:px-10">
          <motion.div
            aria-hidden="true"
            style={{ x: wordXRight }}
            className="pointer-events-none absolute inset-x-0 top-[26%] z-0 flex select-none items-center justify-center overflow-hidden sm:top-[22%]"
          >
            <span className="whitespace-nowrap font-syne text-[clamp(6rem,26vw,24rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-white">
              WORK
            </span>
          </motion.div>

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
            {third && (
              <motion.div
                style={{ y: cardReverseY }}
                className="lg:col-span-5 lg:mt-6"
              >
                <EditorialCard
                  project={third}
                  aspectClass="aspect-[4/3.3]"
                  onSelect={() => onSelectProject(third)}
                />
                <div className="mt-5 flex flex-wrap items-end justify-between gap-4 rounded-[20px] border border-white/10 bg-[#0d0d0d]/82 p-5 backdrop-blur-md">
                  <div className="max-w-xs space-y-2">
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                      {third.index} / {third.category.toUpperCase()}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {third.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-[#8A8A8A]">
                      {third.summary}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEditProject(third)}
                      data-cursor="pointer"
                      aria-label={`Edit ${third.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/16 bg-[#111] text-white/80 transition-colors hover:border-white/50 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(third)}
                      data-cursor="pointer"
                      className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.06em] text-black transition-all duration-200 hover:bg-black hover:text-white hover:ring-1 hover:ring-white/40"
                    >
                      OPEN
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            <div className="hidden lg:col-span-2 lg:flex lg:h-full lg:flex-col lg:items-center lg:pt-56">
              <div className="rounded-full border border-white/18 bg-[#0b0b0b]/85 px-4 py-2 backdrop-blur-md">
                <span className="font-mono text-[10px] tracking-[0.18em] text-white/80">
                  {third?.index ?? '03'} — {fourth?.index ?? '04'}
                </span>
              </div>
            </div>

            {fourth && (
              <motion.div
                style={{ y: cardFastY }}
                className="lg:col-span-5 lg:mt-20"
              >
                <EditorialCard
                  project={fourth}
                  aspectClass="aspect-[4/3.9]"
                  onSelect={() => onSelectProject(fourth)}
                />
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-white/10 bg-[#0d0d0d]/82 p-5 backdrop-blur-md">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap gap-1.5">
                      {fourth.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {fourth.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEditProject(fourth)}
                      data-cursor="pointer"
                      aria-label={`Edit ${fourth.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/16 bg-[#111] text-white/80 transition-colors hover:border-white/50 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(fourth)}
                      data-cursor="pointer"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105"
                      aria-label={`Open ${fourth.title}`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}

      {/* ================================
          BAND 3 — Extra Projects Added by User
         ================================ */}
      {remaining.length > 0 && (
        <div className="mx-auto mt-20 max-w-[1440px] px-5 sm:mt-28 sm:px-10">
          <div className="mb-8 flex items-end justify-between border-b border-white/10 pb-5">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
                [ MORE PROJECTS ]
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                Added websites & builds
              </h3>
            </div>
            <button
              type="button"
              onClick={onAddProject}
              data-cursor="pointer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/18 px-4 py-2 font-mono text-[10px] tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-black"
            >
              <Plus className="h-3.5 w-3.5" />
              ADD MORE
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {remaining.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 2) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col"
              >
                <EditorialCard
                  project={project}
                  aspectClass="aspect-[16/10]"
                  onSelect={() => onSelectProject(project)}
                />
                <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                      {project.index} · {project.year}
                    </span>
                    <h4 className="font-display text-xl font-semibold tracking-[-0.02em] text-white sm:text-2xl">
                      {project.title}
                    </h4>
                    <p className="max-w-md text-[13px] leading-relaxed text-[#8A8A8A]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEditProject(project)}
                      data-cursor="pointer"
                      aria-label={`Edit ${project.title}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/16 bg-[#121212] text-white/80 transition-colors hover:border-white/50 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      data-cursor="pointer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#121212] px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-white transition-all hover:border-white hover:bg-white hover:text-black"
                    >
                      OPEN
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

interface EditorialCardProps {
  project: ProjectItem;
  aspectClass: string;
  onSelect: () => void;
  compact?: boolean;
}

function EditorialCard({
  project,
  aspectClass,
  onSelect,
  compact = false,
}: EditorialCardProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      data-cursor="project"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`specular-edge group relative w-full overflow-hidden rounded-[22px] border border-white/16 bg-[#121212] text-left shadow-specular-card sm:rounded-[28px] ${aspectClass}`}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.accentGradient}`}
      />

      <img
        src={project.image}
        alt={project.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15 transition-opacity duration-500 group-hover:from-black/85" />

      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
        <span className="rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-white/90 backdrop-blur-md">
          {project.index} — {project.year}
        </span>

        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white opacity-80 backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black group-hover:opacity-100">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>

      <div
        className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 ${
          compact ? 'p-4' : 'p-5 sm:p-6'
        }`}
      >
        <div>
          <p className="font-mono text-[9px] tracking-[0.18em] text-white/65 sm:text-[10px]">
            {project.category.toUpperCase()}
          </p>
          <p
            className={`font-display font-semibold tracking-[-0.03em] text-white ${
              compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {project.title}
          </p>
        </div>
      </div>
    </motion.button>
  );
}
