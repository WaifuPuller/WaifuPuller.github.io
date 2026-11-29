export const profile = {
  identity: {
    monogram: 'AS',
    name: 'A. S.',
    role: 'CS & AI Engineer / Developer Tools Builder',
    status: 'Available for Select Engineering Work',
    location: 'Remote · Worldwide',
  },
  socials: {
    github: {
      label: 'GitHub',
      handle: 'github.com/WaifuPuller',
      href: 'https://github.com/WaifuPuller',
    },
    email: {
      label: 'Email',
      address: 'hello@example.com',
      href: 'mailto:hello@example.com',
    },
  },
  hero: {
    index: '00',
    eyebrow: 'SYSTEMS & INTERFACE',
    headlineLines: ['CS & AI Engineer.', 'Developer Tools Builder.'],
    bio: 'Architecting applied AI pipelines, CLI instrumentation, and minimal software interfaces built for speed, determinism, and editorial clarity.',
    ctaPrimary: {
      label: 'Featured Work',
      target: '#featured-genie',
    },
    ctaSecondary: {
      label: 'Selected Projects',
      target: '#projects',
    },
    metadata: {
      location: {
        label: 'LOCATION',
        value: 'Remote · Worldwide',
      },
      focus: {
        label: 'CURRENT FOCUS',
        value: 'AI Systems & Dev Tooling',
      },
      scroll: {
        label: 'INDEX',
        value: 'Scroll to explore',
        target: '#featured-genie',
      },
    },
  },
  featuredGenie: {
    index: '01',
    label: 'FEATURED SYSTEM',
    badge: 'FEATURED // CLI TOOLING',
    title: 'diffvet',
    tagline: 'Zero-API-Key AI Git Diff Triage CLI',
    subtitle: 'Local-first static analysis & AI hunk triage inside your terminal.',
    description:
      'Triage pull requests, flag high-risk hunks, and catch subtle regressions in milliseconds before code ever hits CI—with zero external API keys.',
    scrollHint: 'SCROLL TO WARP',
    metrics: [
      { label: 'RUNTIME', value: 'Zero-API-Key Local Engine' },
      { label: 'ENGINE', value: 'AST + Git Hunk Scoring' },
      { label: 'LATENCY', value: '< 120ms Triage Pass' },
    ],
    terminalLines: [
      { prefix: '$', text: 'diffvet scan --staged --strict', tone: 'command' },
      { prefix: '›', text: 'Parsed 14 hunks across 4 modified modules', tone: 'muted' },
      { prefix: '!', text: 'HIGH  src/auth/session.ts:48  missing token expiry guard', tone: 'crimson' },
      { prefix: '~', text: 'WARN  src/api/rateLimit.ts:19 fallback window widened', tone: 'accent' },
      { prefix: '✓', text: 'TRIAGE SUMMARY: 1 blocker · 1 warning · 0 API calls', tone: 'ok' },
    ],
    cta: {
      label: 'Inspect Repository',
      href: 'https://github.com/WaifuPuller',
    },
  },
  projectsCylinder: {
    index: '02',
    label: 'PROJECT INDEX',
    title: 'Projects Cylinder Section',
    subtitle: 'Scroll-synchronized project archive placeholder.',
    items: [
      {
        id: '01',
        title: 'Project Placeholder 01',
        category: 'SYSTEMS',
        summary: 'Structural slot prepared for ScrollTrigger-driven project presentation.',
        year: '2026',
      },
      {
        id: '02',
        title: 'Project Placeholder 02',
        category: 'INTERFACE',
        summary: 'Editorial layout frame aligned to the 1px muted grey grid system.',
        year: '2026',
      },
      {
        id: '03',
        title: 'Project Placeholder 03',
        category: 'TOOLING',
        summary: 'Minimalist slot backed by centralized data in src/data/profile.js.',
        year: '2026',
      },
    ],
  },
  footer: {
    index: '03',
    label: 'CONNECTION',
    heading: 'Direct Channels',
    note: 'Built with React, Vite, Tailwind CSS, Lenis, and GSAP.',
    copyright: 'AS',
  },
};
