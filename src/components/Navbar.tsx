import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-5"
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
        {/* Minimal Geometric Brand Mark (Left) */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          data-cursor="pointer"
          aria-label="Scroll to top"
          className="hidden items-center gap-2.5 rounded-full border border-white/10 bg-[#101010]/70 px-3.5 py-2 backdrop-blur-md transition-colors hover:border-white/25 md:flex"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white"
            aria-hidden="true"
          >
            <path
              d="M12 2L22 12L12 22L2 12L12 2Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <circle cx="12" cy="12" r="2.6" fill="currentColor" />
          </svg>
          <span className="font-mono text-[10px] tracking-[0.2em] text-white/85">
            {PORTFOLIO_DATA.personal.name.split(' ')[0].toUpperCase()}
          </span>
        </button>

        {/* Centered Floating Navigation Pill */}
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex items-center gap-0.5 rounded-full border p-1 backdrop-blur-xl transition-all duration-300 sm:gap-1 ${
            scrolled
              ? 'border-white/18 bg-[#121212]/88 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
              : 'border-white/12 bg-[#101010]/72 shadow-[0_8px_24px_rgba(0,0,0,0.35)]'
          }`}
        >
          {PORTFOLIO_DATA.navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                data-cursor="pointer"
                className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-colors duration-200 sm:px-4 sm:py-2 sm:text-[12px] ${
                  isActive ? 'text-white' : 'text-[#8A8A8A] hover:text-white/90'
                }`}
              >
                {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 z-0 rounded-full border border-white/25 bg-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_4px_16px_rgba(0,0,0,0.45)]"
                />
              )}
              <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Far Right Status Badge */}
        <div
          className="hidden items-center gap-2 rounded-full border border-white/14 bg-[#121212]/80 px-3.5 py-2 backdrop-blur-xl lg:flex"
          title="Currently accepting freelance projects"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
          </span>
          <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-white/90">
            {PORTFOLIO_DATA.personal.availability}
          </span>
        </div>
      </div>
    </motion.header>
  );
}
