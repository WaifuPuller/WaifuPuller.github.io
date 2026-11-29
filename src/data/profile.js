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
    label: 'FEATURED HIGHLIGHT',
    title: 'Featured Genie Section',
    subtitle: 'Primary showcase placeholder ready for spotlight architecture.',
    description:
      'Reserved structural container for the flagship case study, system metrics, and interactive breakdown.',
    metadata: ['SECTION: FEATURED_GENIE', 'SURFACE: #121215', 'STATUS: READY'],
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
