export interface ProjectCaseStudy {
  overview: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  outcomes: { value: string; label: string }[];
  timeline: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  client: string;
  year: string;
  tags: string[];
  summary: string;
  metric: string;
  metricLabel: string;
  image: string;
  accentGradient: string;
  liveUrl: string;
  repoUrl?: string;
  featuredInFolder: boolean;
  isCustom?: boolean;
  folderStyle: {
    rotate: number;
    xOffset: number;
    yLift: number;
    zIndex: number;
  };
  caseStudy: ProjectCaseStudy;
}

export interface BentoCardItem {
  index: string;
  label: string;
  title: string;
  description: string;
  highlight?: string;
  icon: 'compass' | 'layers' | 'sparkles' | 'zap' | 'shield' | 'code';
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const FOLDER_FAN_SLOTS = [
  { rotate: -14, xOffset: -135, yLift: -92, zIndex: 10 },
  { rotate: -4, xOffset: -42, yLift: -118, zIndex: 20 },
  { rotate: 5, xOffset: 48, yLift: -114, zIndex: 30 },
  { rotate: 14, xOffset: 138, yLift: -86, zIndex: 15 },
];

export const FALLBACK_IMAGES = [
  '/images/vespera-atelier.jpg',
  '/images/aether-audio.jpg',
  '/images/obsidian-os.jpg',
  '/images/kinetix-studio.jpg',
  '/images/nocturne-chrono.jpg',
  '/images/solstice-ai.jpg',
];

export const STORAGE_KEY = 'karan_bansal_projects_v2';

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Karan Bansal',
    brandMark: 'KARAN BANSAL',
    studioTag: 'FULL STACK DEVELOPER',
    roleSubtitle: 'Full Stack Developer',
    year: '2026',
    availability: 'AVAILABLE FOR WORK',
    email: 'k624979@gmail.com',
    location: 'Remote / Worldwide',
    timezone: 'IST',
    headline: "Let's build something great.",
    contactSubcopy:
      'Open to freelance websites, full-stack web apps, and custom engineering work.',
  },

  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'about', label: 'About me', href: '#about' },
    { id: 'why', label: 'Why me', href: '#why' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  heroMetrics: [
    { value: 'Full Stack', label: 'End-to-End' },
    { value: 'React / Node', label: 'Core Stack' },
    { value: 'Fast', label: 'Performance' },
  ],

  // Empty by default — click "+ Add Project" on the site to add your websites & projects,
  // or add entries directly to this array in src/data/portfolio.ts.
  projects: [] as ProjectItem[],

  aboutCards: [
    {
      index: '01',
      label: 'FRONTEND',
      title: 'Clean, responsive UI.',
      description:
        'I build sharp, fast interfaces with React, Next.js, TypeScript, and Tailwind CSS that work smoothly on every screen.',
      highlight: 'React · TypeScript',
      icon: 'layers',
    },
    {
      index: '02',
      label: 'BACKEND',
      title: 'Reliable APIs & data.',
      description:
        'From authentication and databases to REST APIs and third-party integrations, I handle the full server side cleanly.',
      highlight: 'Node.js · Databases',
      icon: 'code',
    },
    {
      index: '03',
      label: 'DELIVERY',
      title: 'Simple & direct process.',
      description:
        'You work straight with me from idea to live deployment—clear communication, fast progress, and no extra layers.',
      highlight: 'Idea → Launch',
      icon: 'compass',
    },
  ] as BentoCardItem[],

  whyMeCards: [
    {
      index: '01',
      label: 'SPEED',
      title: 'Built to load fast.',
      description:
        'Clean code, optimized assets, and smooth animations so your website feels quick and responsive everywhere.',
      highlight: 'Fast Performance',
      icon: 'zap',
    },
    {
      index: '02',
      label: 'END-TO-END',
      title: 'One developer, full stack.',
      description:
        'No juggling separate frontend and backend freelancers. Everything connects cleanly under one roof.',
      highlight: 'Frontend + Backend',
      icon: 'shield',
    },
    {
      index: '03',
      label: 'MAINTAINABLE',
      title: 'Easy to grow later.',
      description:
        'Modular structure and readable TypeScript so updating content or adding new features is effortless.',
      highlight: 'Clean Codebase',
      icon: 'sparkles',
    },
  ] as BentoCardItem[],

  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/karanrhat',
      handle: '@karanrhat',
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      handle: 'in/karanbansal',
    },
    {
      label: 'X / Twitter',
      href: 'https://x.com',
      handle: '@karanbansal',
    },
  ] as SocialLink[],
};
