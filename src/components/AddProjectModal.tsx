import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Save, Link as LinkIcon, Github } from 'lucide-react';
import {
  FALLBACK_IMAGES,
  FOLDER_FAN_SLOTS,
  ProjectItem,
} from '../data/portfolio';

interface AddProjectModalProps {
  isOpen: boolean;
  editingProject: ProjectItem | null;
  nextIndex: number;
  onClose: () => void;
  onSave: (project: ProjectItem) => void;
}

export function AddProjectModal({
  isOpen,
  editingProject,
  nextIndex,
  onClose,
  onSave,
}: AddProjectModalProps) {
  const [title, setTitle] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [summary, setSummary] = useState('');
  const [tagsInput, setTagsInput] = useState('REACT, NODE.JS');
  const [year, setYear] = useState('2026');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('Full Stack');
  const [featuredInFolder, setFeaturedInFolder] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingProject) {
      setTitle(editingProject.title);
      setLiveUrl(editingProject.liveUrl);
      setRepoUrl(editingProject.repoUrl ?? '');
      setSummary(editingProject.summary);
      setTagsInput(editingProject.tags.join(', '));
      setYear(editingProject.year);
      setImage(editingProject.image);
      setCategory(editingProject.category);
      setFeaturedInFolder(editingProject.featuredInFolder);
    } else {
      setTitle('');
      setLiveUrl('');
      setRepoUrl('');
      setSummary('');
      setTagsInput('REACT, NODE.JS');
      setYear('2026');
      setImage('');
      setCategory('Full Stack');
      setFeaturedInFolder(true);
    }
    setError('');
  }, [isOpen, editingProject]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const normalizeUrl = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setError('Please enter a project title.');
      return;
    }

    const parsedTags = tagsInput
      .split(',')
      .map((t) => t.trim().toUpperCase())
      .filter(Boolean)
      .slice(0, 4);

    const formattedIndex =
      editingProject?.index ?? String(nextIndex).padStart(2, '0');
    const slot =
      editingProject?.folderStyle ??
      FOLDER_FAN_SLOTS[(nextIndex - 1) % FOLDER_FAN_SLOTS.length];
    const resolvedImage =
      image.trim() ||
      editingProject?.image ||
      FALLBACK_IMAGES[(nextIndex - 1) % FALLBACK_IMAGES.length];
    const resolvedLive = normalizeUrl(liveUrl) || 'https://example.com';
    const resolvedRepo = normalizeUrl(repoUrl) || undefined;

    const cleanSummary =
      summary.trim() || 'Full-stack web project built and deployed.';

    const savedProject: ProjectItem = {
      id: editingProject?.id ?? `custom-${Date.now()}`,
      index: formattedIndex,
      title: cleanTitle,
      subtitle: category.trim() || 'Web Project',
      category: category.trim() || 'Full Stack',
      client: editingProject?.client ?? 'Karan Bansal',
      year: year.trim() || '2026',
      tags: parsedTags.length ? parsedTags : ['WEB'],
      summary: cleanSummary,
      metric: 'LIVE',
      metricLabel: 'Website',
      image: resolvedImage,
      accentGradient:
        editingProject?.accentGradient ??
        'from-zinc-800/80 via-[#141414] to-[#080808]',
      liveUrl: resolvedLive,
      repoUrl: resolvedRepo,
      featuredInFolder,
      isCustom: true,
      folderStyle: slot,
      caseStudy: {
        overview: cleanSummary,
        challenge:
          editingProject?.caseStudy.challenge ??
          'Built to deliver a fast, clean, and reliable experience.',
        solution:
          editingProject?.caseStudy.solution ??
          `Engineered with ${(parsedTags.length ? parsedTags : ['modern web tech']).join(', ')}.`,
        deliverables:
          parsedTags.length > 0 ? parsedTags : ['Frontend', 'Backend', 'Deploy'],
        outcomes: [
          { value: parsedTags[0] || 'Web', label: 'Stack' },
          { value: year.trim() || '2026', label: 'Year' },
          { value: 'Live', label: 'Status' },
        ],
        timeline: editingProject?.caseStudy.timeline ?? '—',
      },
    };

    onSave(savedProject);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="add-project-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-end justify-center bg-black/80 backdrop-blur-xl sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-project-title"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 28, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="specular-edge relative flex max-h-[92vh] w-full max-w-[600px] flex-col overflow-hidden rounded-t-[26px] border border-white/18 bg-[#0e0e0e] shadow-[0_40px_120px_rgba(0,0,0,0.95)] sm:rounded-[28px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/16 bg-white/[0.06] text-white">
                  {editingProject ? (
                    <Save className="h-3.5 w-3.5" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
                  )}
                </span>
                <h2
                  id="add-project-title"
                  className="font-display text-lg font-semibold text-white"
                >
                  {editingProject ? 'Edit Project' : 'Add Website / Project'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                data-cursor="pointer"
                aria-label="Close dialog"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Form Body */}
            <form
              onSubmit={handleSubmit}
              className="flex-1 space-y-4 overflow-y-auto px-6 py-5"
              data-lenis-prevent
            >
              {error && (
                <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-3.5 py-2 text-[12px] text-red-200">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                    PROJECT NAME *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Task Manager App"
                    className="w-full rounded-xl border border-white/14 bg-[#141414] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                    YEAR
                  </label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2026"
                    className="w-full rounded-xl border border-white/14 bg-[#141414] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                  <LinkIcon className="h-3 w-3" />
                  WEBSITE URL
                </label>
                <input
                  type="text"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://yourwebsite.com"
                  className="w-full rounded-xl border border-white/14 bg-[#141414] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                  <Github className="h-3 w-3" />
                  GITHUB URL (OPTIONAL)
                </label>
                <input
                  type="text"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/username/repo"
                  className="w-full rounded-xl border border-white/14 bg-[#141414] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                  SHORT DESCRIPTION
                </label>
                <textarea
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="What does it do? Keep it simple."
                  className="w-full resize-none rounded-xl border border-white/14 bg-[#141414] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                    TECH TAGS (COMMA SEPARATED)
                  </label>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="REACT, NODE.JS, SQL"
                    className="w-full rounded-xl border border-white/14 bg-[#141414] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                    TYPE
                  </label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Full Stack / Website"
                    className="w-full rounded-xl border border-white/14 bg-[#141414] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] tracking-[0.16em] text-[#8A8A8A]">
                  IMAGE URL (OPTIONAL)
                </label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="Leave blank for default dark cover"
                  className="w-full rounded-xl border border-white/14 bg-[#141414] px-3.5 py-2.5 text-[14px] text-white placeholder:text-white/25 focus:border-white/45 focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-[13px] text-white/80">
                <input
                  type="checkbox"
                  checked={featuredInFolder}
                  onChange={(e) => setFeaturedInFolder(e.target.checked)}
                  className="h-4 w-4 rounded border-white/25 bg-[#141414] accent-white"
                />
                Show inside the Hero 3D Folder
              </label>

              <p className="font-mono text-[10px] text-[#8A8A8A]">
                Saved automatically in your browser so you can manage projects anytime.
              </p>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={onClose}
                  data-cursor="pointer"
                  className="rounded-full border border-white/16 px-5 py-2.5 font-mono text-[11px] tracking-[0.1em] text-white/80 transition-colors hover:border-white/40 hover:text-white"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[12px] font-semibold tracking-[0.04em] text-black transition-all hover:bg-black hover:text-white hover:ring-1 hover:ring-white/45"
                >
                  {editingProject ? (
                    <>
                      <Save className="h-3.5 w-3.5" />
                      Save Changes
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />
                      Add Project
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
