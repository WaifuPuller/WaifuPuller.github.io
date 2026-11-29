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
    npm: {
      label: 'npm',
      handle: 'npmjs.com',
      href: 'https://www.npmjs.com',
    },
    x: {
      label: 'X',
      handle: 'x.com',
      href: 'https://x.com',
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
    title: 'Selected Engineering Work',
    subtitle: 'Drag horizontally, scroll sideways, or step through the 3D cylinder archive.',
    interactionHint: 'DRAG / SHIFT+WHEEL / CLICK FRONT CARD',
    drawerCtaLabel: 'Open GitHub Profile',
    items: [
      {
        id: '01',
        title: 'diffvet',
        subtitle: 'TypeScript CLI for AI git diff triage',
        category: 'CLI // AI TOOLING',
        year: '2026',
        summary:
          'Zero-API-key command-line diff inspector that scores staged git hunks locally, surfacing risky control-flow edits and missing guards before review.',
        highlights: [
          'Deterministic hunk scoring paired with local model triage without external API keys.',
          'Sub-second terminal report highlighting severity, file offsets, and invariant risks.',
          'Built in TypeScript for frictionless CI and pre-commit git hook integration.',
        ],
        stack: ['TypeScript', 'Node.js', 'Git CLI', 'AST Analysis'],
        repoHref: 'https://github.com/WaifuPuller',
      },
      {
        id: '02',
        title: 'MemoLint',
        subtitle: 'Agent-memory powered CLI code reviewer',
        category: 'DEVTOOLS // AGENTS',
        year: '2026',
        summary:
          'Stateful CLI reviewer that remembers past team review decisions and architectural conventions to catch recurring defects across commits.',
        highlights: [
          'Persists project-specific review heuristics and past false-positive suppressions.',
          'Surfaces contextual diagnostics tailored to codebase conventions rather than generic lint.',
          'Structured machine-readable output designed for both engineers and coding agents.',
        ],
        stack: ['TypeScript', 'Agent Memory', 'CLI', 'Static Review'],
        repoHref: 'https://github.com/WaifuPuller',
      },
      {
        id: '03',
        title: 'Deepfake Speech Detection',
        subtitle: 'ResNet50 spectrogram anti-spoofing research',
        category: 'ML RESEARCH // AUDIO',
        year: '2025',
        summary:
          'Audio anti-spoofing pipeline converting speech waveforms into time-frequency spectrograms for synthetic voice classification via ResNet50.',
        highlights: [
          'Log-mel and STFT spectrogram preprocessing pipeline tuned for vocoder artifacts.',
          'ResNet50 backbone evaluated across genuine vs. neural-synthesized utterances.',
          'Reproducible training and equal error rate (EER) benchmarking workflow.',
        ],
        stack: ['Python', 'PyTorch', 'ResNet50', 'Spectrograms'],
        repoHref: 'https://github.com/WaifuPuller',
      },
      {
        id: '04',
        title: 'Full-Stack E-Commerce',
        subtitle: 'React, Spring Boot, PostgreSQL, Razorpay',
        category: 'FULL-STACK // COMMERCE',
        year: '2025',
        summary:
          'End-to-end storefront and order orchestration platform featuring RESTful Spring Boot services, transactional PostgreSQL storage, and Razorpay checkout.',
        highlights: [
          'Responsive React storefront with persistent cart, catalog filtering, and order tracking.',
          'Spring Boot backend enforcing inventory consistency, auth, and webhook verification.',
          'Integrated Razorpay payment lifecycle with PostgreSQL relational order persistence.',
        ],
        stack: ['React', 'Spring Boot', 'PostgreSQL', 'Razorpay'],
        repoHref: 'https://github.com/WaifuPuller',
      },
      {
        id: '05',
        title: 'WavLM Feature Pipeline',
        subtitle: 'Multiprocessing PyTorch audio extraction',
        category: 'SYSTEMS // ML DATA',
        year: '2025',
        summary:
          'High-throughput speech representation extractor distributing WavLM inference and tensor serialization across parallel worker processes.',
        highlights: [
          'Multiprocessing worker pool eliminating I/O and resampling bottlenecks on large corpora.',
          'Batched PyTorch WavLM layer-embedding extraction with deterministic shard indexing.',
          'Memory-bounded tensor caching built for downstream anti-spoofing and speech classifiers.',
        ],
        stack: ['Python', 'PyTorch', 'WavLM', 'Multiprocessing'],
        repoHref: 'https://github.com/WaifuPuller',
      },
      {
        id: '06',
        title: 'Student Management System',
        subtitle: 'Java / SQL full-stack app',
        category: 'APPLICATION // SQL',
        year: '2024',
        summary:
          'Structured academic records system pairing a Java application layer with normalized SQL schemas for enrollment, grading, and student lookup.',
        highlights: [
          'Normalized relational SQL schema managing students, courses, enrollments, and grades.',
          'Prepared-statement data access layer enforcing referential integrity and clean CRUD flows.',
          'Role-oriented administrative interface for rapid querying and record updates.',
        ],
        stack: ['Java', 'SQL', 'JDBC', 'Relational Modeling'],
        repoHref: 'https://github.com/WaifuPuller',
      },
    ],
  },
  footer: {
    index: '03',
    label: 'CONNECTION',
    heading: 'Engineered for clarity. Ready to ship.',
    note: 'Open to systems engineering, AI developer tools, and full-stack product collaborations.',
    copyright: 'AS',
    colophon: 'React · Vite · Three.js · GSAP · Lenis',
  },
};
