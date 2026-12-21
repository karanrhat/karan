import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Layers,
  Sparkles,
  Zap,
  ShieldCheck,
  Code2,
} from 'lucide-react';
import { BentoCardItem, PORTFOLIO_DATA } from '../data/portfolio';

const ICON_MAP = {
  compass: Compass,
  layers: Layers,
  sparkles: Sparkles,
  zap: Zap,
  shield: ShieldCheck,
  code: Code2,
};

export function AboutWhy() {
  return (
    <div className="relative mx-auto max-w-[1440px] space-y-28 px-5 py-20 sm:space-y-36 sm:px-10 sm:py-28">
      {/* ABOUT ME SECTION */}
      <section id="about" className="scroll-mt-28">
        <div className="mb-10 flex flex-col justify-between gap-6 border-t border-white/10 pt-10 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
              [ 02 / ABOUT ME ]
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5.2vw,4.25rem)] font-bold leading-[1.1] tracking-[-0.035em] text-white">
              Frontend to backend.{' '}
              <span className="text-[#8A8A8A]">Built simply.</span>
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[#8A8A8A]">
            I&apos;m {PORTFOLIO_DATA.personal.name}, a Full Stack Developer
            focused on fast, clean, and dependable web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {PORTFOLIO_DATA.aboutCards.map((card, idx) => (
            <SpotlightBentoCard key={card.index} card={card} delay={idx * 0.09} />
          ))}
        </div>
      </section>

      {/* WHY ME SECTION */}
      <section id="why" className="scroll-mt-28">
        <div className="mb-10 flex flex-col justify-between gap-6 border-t border-white/10 pt-10 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#8A8A8A]">
              [ 03 / WHY ME ]
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5.2vw,4.25rem)] font-bold leading-[1.1] tracking-[-0.035em] text-white">
              Clean code.{' '}
              <span className="text-[#8A8A8A]">Fast delivery.</span>
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[#8A8A8A]">
            Practical engineering, responsive layouts, and reliable deployments
            without unnecessary complexity.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
          {PORTFOLIO_DATA.whyMeCards.map((card, idx) => (
            <SpotlightBentoCard key={card.index} card={card} delay={idx * 0.09} />
          ))}
        </div>
      </section>
    </div>
  );
}

interface SpotlightBentoCardProps {
  card: BentoCardItem;
  delay: number;
}

function SpotlightBentoCard({ card, delay }: SpotlightBentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: -200, y: -200, active: false });
  const Icon = ICON_MAP[card.icon];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[22px] bg-[#121212] p-[1px]"
    >
      {/* Dynamic cursor-following spotlight border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[22px] transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0.45,
          background: coords.active
            ? `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(255,255,255,0.55), rgba(255,255,255,0.12) 45%, rgba(255,255,255,0.06) 80%)`
            : 'linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)',
        }}
      />

      {/* Inner matte charcoal surface */}
      <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[21px] bg-gradient-to-b from-[#171717] to-[#0f0f0f] p-7 sm:p-8">
        {/* Soft inner cursor glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(320px circle at ${coords.x}px ${coords.y}px, rgba(255,255,255,0.065), transparent 65%)`,
          }}
        />

        {/* Top header row */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/14 bg-white/[0.04] text-white/90 transition-colors group-hover:border-white/30 group-hover:bg-white/[0.08]">
            <Icon className="h-4 w-4" />
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#8A8A8A]">
            {card.index} / {card.label}
          </span>
        </div>

        {/* Copy block */}
        <div className="relative z-10 mt-10 space-y-2.5">
          <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-white sm:text-[22px]">
            {card.title}
          </h3>
          <p className="text-[13.5px] leading-relaxed text-[#8A8A8A]">
            {card.description}
          </p>
        </div>

        {/* Bottom monospace pill highlight */}
        {card.highlight && (
          <div className="relative z-10 mt-6 pt-4 border-t border-white/[0.07]">
            <span className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[9px] tracking-[0.16em] text-white/80">
              {card.highlight.toUpperCase()}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
