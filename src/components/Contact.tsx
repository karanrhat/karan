import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolio';

interface ContactProps {
  projects: ProjectItem[];
}

export function Contact({ projects }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const stripItems = projects.length > 0 ? projects : PORTFOLIO_DATA.projects;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = PORTFOLIO_DATA.personal.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2600);
  };

  return (
    <footer
      id="contact"
      className="relative mt-16 overflow-hidden border-t border-white/10 pt-24 sm:mt-24 sm:pt-32"
    >
      {/* Subtle Ambient Visual Mosaic Strip (echoing Reference 1 closing frame) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] overflow-hidden opacity-[0.22]"
      >
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="flex w-max gap-4 whitespace-nowrap py-6"
        >
          {[...stripItems, ...stripItems, ...stripItems].map(
            (project, i) => (
              <div
                key={`${project.id}-${i}`}
                className="h-36 w-56 shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:h-44 sm:w-72"
              >
                <img
                  src={project.image}
                  alt=""
                  className="h-full w-full object-cover grayscale contrast-125"
                />
              </div>
            )
          )}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/35 via-[#070707]/80 to-[#070707]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Centered Editorial CTA */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/14 bg-[#121212]/85 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-white/85">
              {PORTFOLIO_DATA.personal.availability} ·{' '}
              {PORTFOLIO_DATA.personal.year}
            </span>
          </span>

          <h2 className="font-display text-[clamp(2.5rem,6.5vw,5.25rem)] font-bold leading-[1.08] tracking-[-0.035em] text-white">
            {PORTFOLIO_DATA.personal.headline}
          </h2>

          <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-[#8A8A8A] sm:text-[15px]">
            {PORTFOLIO_DATA.personal.contactSubcopy}
          </p>

          {/* Copy Email Morphing White Pill CTA */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <motion.button
              type="button"
              onClick={handleCopyEmail}
              data-cursor="pointer"
              whileTap={{ scale: 0.96 }}
              className={`inline-flex min-w-[248px] items-center justify-center gap-2.5 rounded-full px-7 py-4 text-[12px] font-semibold tracking-[0.06em] transition-colors duration-300 ${
                copied
                  ? 'bg-emerald-400 text-black'
                  : 'bg-white text-black hover:bg-black hover:text-white hover:ring-1 hover:ring-white/45'
              }`}
            >
              <AnimatePresence mode="wait">
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-2 font-mono"
                  >
                    COPIED
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="inline-flex items-center gap-2"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {PORTFOLIO_DATA.personal.email}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                PORTFOLIO_DATA.personal.email
              )}&su=Project%20Inquiry&body=Hi%20Karan%2C%0A%0A`}
              target="_blank"
              rel="noreferrer"
              data-cursor="pointer"
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-[#121212]/80 px-6 py-4 font-mono text-[11px] tracking-[0.12em] text-white backdrop-blur-md transition-all hover:border-white/50 hover:bg-white/[0.08]"
            >
              EMAIL ME
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Minimalist Footer Bar with Outlined Social Pill Links */}
        <div className="mt-24 flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 sm:mt-32 md:flex-row">
          <div className="flex flex-col items-center gap-1 md:items-start">
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/80">
              {PORTFOLIO_DATA.personal.brandMark} |{' '}
              {PORTFOLIO_DATA.personal.studioTag}
            </span>
            <span className="font-mono text-[10px] tracking-[0.14em] text-[#8A8A8A]">
              © {PORTFOLIO_DATA.personal.year} ·{' '}
              {PORTFOLIO_DATA.personal.location}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {PORTFOLIO_DATA.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                data-cursor="pointer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/14 bg-[#101010]/80 px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-white/85 transition-all hover:border-white hover:bg-white hover:text-black"
              >
                {social.label.toUpperCase()}
                <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
