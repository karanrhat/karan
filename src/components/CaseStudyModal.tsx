import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import { ProjectItem } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  onEdit: (project: ProjectItem) => void;
  onDelete: (projectId: string) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onNext,
  onPrev,
  onEdit,
  onDelete,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/80 backdrop-blur-xl sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          data-lenis-prevent
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 48, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="specular-edge relative flex max-h-[92vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-t-[28px] border border-white/18 bg-[#0e0e0e] shadow-[0_40px_120px_rgba(0,0,0,0.95)] sm:rounded-[30px]"
          >
            {/* Top Modal Bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/90">
                  PROJECT {project.index}
                </span>
                <span className="h-3 w-px bg-white/20" />
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                  {project.category.toUpperCase()} · {project.year}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(project)}
                  data-cursor="pointer"
                  aria-label="Edit project"
                  className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/14 bg-white/[0.04] px-3 font-mono text-[10px] tracking-[0.1em] text-white/85 transition-colors hover:border-white/40 hover:text-white"
                >
                  <Pencil className="h-3 w-3" />
                  <span className="hidden sm:inline">EDIT</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(project.id)}
                  data-cursor="pointer"
                  aria-label="Delete project"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-white/75 transition-colors hover:border-red-400/50 hover:bg-red-500/15 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onPrev}
                  data-cursor="pointer"
                  aria-label="Previous project"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-white/80 transition-colors hover:border-white/40 hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  data-cursor="pointer"
                  aria-label="Next project"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-white/80 transition-colors hover:border-white/40 hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  data-cursor="pointer"
                  aria-label="Close modal"
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div
              className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-8"
              data-lenis-prevent
            >
              {/* Hero Media Frame */}
              <div className="relative mb-8 aspect-[16/9] w-full overflow-hidden rounded-[22px] border border-white/14 bg-[#141414]">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.accentGradient}`}
                />
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 sm:p-7">
                  <div>
                    <p className="mb-1 font-mono text-[10px] tracking-[0.2em] text-white/70">
                      {project.category.toUpperCase()}
                    </p>
                    <h2
                      id="case-study-title"
                      className="font-display text-3xl font-bold tracking-[-0.035em] text-white sm:text-5xl"
                    >
                      {project.title}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="pointer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-4 py-2.5 font-mono text-[10px] tracking-[0.1em] text-white backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-black"
                      >
                        <Github className="h-3.5 w-3.5" />
                        CODE
                      </a>
                    )}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="pointer"
                      className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.06em] text-black transition-all hover:bg-black hover:text-white hover:ring-1 hover:ring-white/40"
                    >
                      VISIT WEBSITE
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Outcome Metrics Strip */}
              <div className="mb-8 grid grid-cols-3 gap-3 sm:gap-4">
                {project.caseStudy.outcomes.map((outcome) => (
                  <div
                    key={outcome.label}
                    className="rounded-[18px] border border-white/12 bg-[#141414] p-4 sm:p-5"
                  >
                    <p className="font-display text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                      {outcome.value}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#8A8A8A] sm:text-[10px]">
                      {outcome.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Narrative Grid */}
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="space-y-6 md:col-span-8">
                  <div>
                    <h3 className="mb-2 font-mono text-[10px] tracking-[0.2em] text-white/60">
                      OVERVIEW
                    </h3>
                    <p className="text-[15px] leading-relaxed text-white/90">
                      {project.caseStudy.overview}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="rounded-[18px] border border-white/10 bg-[#121212] p-5">
                      <h4 className="mb-2 font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                        THE CHALLENGE
                      </h4>
                      <p className="text-[13.5px] leading-relaxed text-[#B3B3B3]">
                        {project.caseStudy.challenge}
                      </p>
                    </div>
                    <div className="rounded-[18px] border border-white/10 bg-[#121212] p-5">
                      <h4 className="mb-2 font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                        THE SOLUTION
                      </h4>
                      <p className="text-[13.5px] leading-relaxed text-[#B3B3B3]">
                        {project.caseStudy.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metadata Sidebar */}
                <div className="space-y-6 md:col-span-4">
                  <div className="rounded-[18px] border border-white/10 bg-[#121212] p-5">
                    <p className="mb-3 font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                      DELIVERABLES
                    </p>
                    <ul className="space-y-2">
                      {project.caseStudy.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[13px] text-white/85"
                        >
                          <span className="h-1 w-1 rounded-full bg-white/60" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 border-t border-white/10 pt-4">
                      <p className="font-mono text-[10px] tracking-[0.18em] text-[#8A8A8A]">
                        TIMELINE
                      </p>
                      <p className="mt-1 font-display text-lg font-medium text-white">
                        {project.caseStudy.timeline}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/16 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
