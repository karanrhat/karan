import { useEffect, useRef, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'framer-motion';
import { PORTFOLIO_DATA, ProjectItem } from './data/portfolio';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroFolder } from './components/HeroFolder';
import { ProjectsEditorial } from './components/ProjectsEditorial';
import { AboutWhy } from './components/AboutWhy';
import { Contact } from './components/Contact';
import { CaseStudyModal } from './components/CaseStudyModal';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const projects = PORTFOLIO_DATA.projects;

  // Initialize Lenis smooth inertial scrolling
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause/resume Lenis while the project modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  // Track active navigation section while scrolling
  useEffect(() => {
    const sectionIds = PORTFOLIO_DATA.navItems.map((n) => n.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleNextProject = useCallback(() => {
    if (!selectedProject || projects.length === 0) return;
    const idx = projects.findIndex((p) => p.id === selectedProject.id);
    setSelectedProject(projects[(idx + 1) % projects.length]);
  }, [selectedProject, projects]);

  const handlePrevProject = useCallback(() => {
    if (!selectedProject || projects.length === 0) return;
    const idx = projects.findIndex((p) => p.id === selectedProject.id);
    setSelectedProject(projects[(idx - 1 + projects.length) % projects.length]);
  }, [selectedProject, projects]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full overflow-x-clip bg-[#070707] text-white">
        {/* Subtle full-page 48x48 architectural grid */}
        <div
          aria-hidden="true"
          className="architectural-grid pointer-events-none fixed inset-0 z-0"
        />

        {/* Cursor-illuminated architectural grid layer */}
        <div
          aria-hidden="true"
          className="architectural-grid-lit pointer-events-none fixed inset-0 z-[1]"
        />

        {/* Subtle film grain / noise overlay */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-[2]"
        />

        {/* Custom GPU-accelerated dual-layer cursor & ambient spotlight */}
        <CustomCursor />

        {/* Floating top navigation */}
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Main Page Flow */}
        <main className="relative z-10">
          <HeroFolder
            projects={projects}
            onSelectProject={setSelectedProject}
            onExploreWork={() => handleNavigate('projects')}
          />
          <ProjectsEditorial
            projects={projects}
            onSelectProject={setSelectedProject}
          />
          <AboutWhy />
        </main>

        {/* Contact & Footer */}
        <div className="relative z-10">
          <Contact projects={projects} />
        </div>

        {/* Project Detail Modal */}
        <CaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNext={handleNextProject}
          onPrev={handlePrevProject}
        />
      </div>
    </MotionConfig>
  );
}
