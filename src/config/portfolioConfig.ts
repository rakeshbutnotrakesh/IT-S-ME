export type ProjectStatus = 'Live' | 'In Development' | 'Experimental' | 'Planned';

export type ProjectFilterGroup = 'Live Projects' | 'Games' | 'Portfolio Designs' | 'Experimental';

export interface ProjectConfigItem {
  id: string;
  indexNumber: string;
  name: string;
  category: string;
  filterGroup: ProjectFilterGroup;
  rating: number; // 1–100 progression/complexity score for Low -> High chart
  ratingTier: 'Starter' | 'Core' | 'Advanced' | 'Flagship';
  description: string;
  detailedOverview?: string;
  techStack: string[];
  status: ProjectStatus;
  githubUrl?: string;
  liveUrl?: string;
  demoNote?: string;
  highlights: string[];
  previewType:
    | 'portfolio'
    | 'portfolioAlt'
    | 'fileforge'
    | 'monevo'
    | 'vault'
    | 'civicdesk'
    | 'lifeos'
    | 'cybersafe'
    | 'algovision'
    | 'game'
    | 'n8n';
}

export interface CertificationOrAchievement {
  id: string;
  metric: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  badge: string;
  credentialUrl?: string;
}

/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION — EDIT HERE TO UPDATE PROFILE & LINKS
 * ============================================================================
 */
export const portfolioConfig = {
  meta: {
    siteTitle: 'Rakesh Kumar Mondal | Software Developer Portfolio',
    siteDescription:
      'Portfolio of Rakesh Kumar Mondal, a BCA student building practical web applications, browser security utilities, games, and workflow automation systems.',
    canonicalUrl: 'https://portfolio-two-puce-hj49ocwerj.vercel.app/',
    lastUpdated: '2026',
  },

  profile: {
    name: 'Rakesh Kumar Mondal',
    shortName: 'Rakesh Mondal',
    firstName: 'Rakesh',
    initials: 'RKM',
    heroKicker: "HELLO, I'M RAKESH",
    heroHeadlinePrefix: 'Building thoughtful digital experiences through',
    heroHeadlineAccent: 'code',
    heroHeadlineSuffix: '.',
    heroDescription:
      "I'm Rakesh Kumar Mondal, a BCA student passionate about software development, web technologies and automation. I enjoy transforming ideas into practical digital solutions.",
    roleLine: 'BCA Student · Developer · Automation Enthusiast',
    title: 'BCA Student · Developer · Automation Enthusiast',
    avatarUrl: '/assets/aistudio/photo_84d49c99.jpeg',
    avatarPlaceholderLabel: 'Profile photo placeholder',
    heroTechLabels: ['C / C++', 'Python', 'React', 'TypeScript', 'Docker', 'n8n'],
    aboutParagraphs: [
      "I'm a Bachelor of Computer Applications student interested in building software, exploring modern technologies and solving practical problems.",
      'My learning journey includes programming, web development, automation and experimenting with different tools to understand how technology works.',
      'I enjoy learning by building projects, testing ideas and continuously improving my technical abilities.',
      'My goal is to grow as a developer and create useful digital products that solve real-world problems.',
    ],
    interests: [
      'Cybersecurity',
      'Workflow Automation',
      'Artificial Intelligence',
      'Data Structures and Algorithms',
    ],
    rotatingRoles: [
      'Software Development',
      'Web Technologies',
      'Workflow Automation',
    ],
  },

  education: {
    degree: 'Bachelor of Computer Applications',
    college: 'Swami Vivekananda University',
    expectedGraduation: '2029',
    academicAchievement: 'SGPA 9.65',
    focus: 'Software Development & Automation',
    location: 'West Bengal, India',
  },

  contact: {
    email: 'rakeshkumarmondal51@gmail.com',
    githubUsername: 'rakeshbutnotrakesh',
    githubUrl: 'https://github.com/rakeshbutnotrakesh',
    linkedinUrl: 'https://www.linkedin.com/in/rakesh-kumar-mondal-0a46b236b/',
    portfolioUrl: 'https://portfolio-two-puce-hj49ocwerj.vercel.app/',
    formspreeEndpoint: '[YOUR_FORMSPREE_ENDPOINT]',
    resumePdfPath: '/resume.pdf',
  },

  github: {
    pinnedRepos: ['CyberSafe', 'LifeOS', 'FileForge', 'CivicDesk', 'AlgoVision', 'Vault'],
    maxReposToShow: 6,
  },

  featuredProjects: [
    {
      id: 'fileforge',
      indexNumber: '01',
      name: 'FileForge',
      category: 'Live Project · Utility',
      filterGroup: 'Live Projects',
      rating: 86,
      ratingTier: 'Advanced',
      description:
        'An all-in-one client-side file conversion and passport photo processing application.',
      detailedOverview:
        'A client-side utility focused on formatting images, resizing dimensions, and preparing passport-ready photos directly inside the browser using Canvas and modern Web APIs.',
      techStack: ['React', 'TypeScript', 'Canvas API', 'Vite'],
      status: 'Live',
      liveUrl: 'https://fileforge-jet.vercel.app/',
      highlights: [
        'Browser-local image resizing and cropping without external uploads',
        'Passport-size aspect ratio presets and print formatting helpers',
        'Clean modular workspace built with TypeScript',
      ],
      previewType: 'fileforge',
    },
    {
      id: 'monevo',
      indexNumber: '02',
      name: 'Monevo',
      category: 'Live Project · Finance',
      filterGroup: 'Live Projects',
      rating: 74,
      ratingTier: 'Core',
      description:
        'Personal finance and expense tracking web app for clear spending visibility and budgeting.',
      detailedOverview:
        'A responsive financial tracker built to log income and expenses, group spending categories, and review monthly balance trends inside a lightweight local interface.',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage'],
      status: 'Live',
      liveUrl: 'https://monevo-rho.vercel.app/',
      highlights: [
        'Structured income and category expense tracking',
        'Real-time balance calculations and budget overview',
        'Fast local persistence with clean minimal typography',
      ],
      previewType: 'monevo',
    },
    {
      id: 'vault',
      indexNumber: '03',
      name: 'Vault',
      category: 'Live Project · Security',
      filterGroup: 'Live Projects',
      rating: 88,
      ratingTier: 'Advanced',
      description:
        'Browser-local encrypted storage for private notes, developer snippets, and credentials.',
      detailedOverview:
        'A privacy-first web utility leveraging browser Web Crypto API primitives so sensitive snippets stay encrypted locally on the user device.',
      techStack: ['React', 'TypeScript', 'Web Crypto API', 'Tailwind CSS'],
      status: 'Live',
      liveUrl: 'https://vault-ruby-theta.vercel.app/',
      highlights: [
        'AES-GCM encryption executed directly in the browser',
        'Zero external server storage or network telemetry',
        'Clean quick-copy interface for developer snippets',
      ],
      previewType: 'vault',
    },
    {
      id: 'cybersafe',
      indexNumber: '04',
      name: 'CyberSafe',
      category: 'Live Project · Security',
      filterGroup: 'Live Projects',
      rating: 92,
      ratingTier: 'Flagship',
      description:
        'A browser-based cybersecurity toolkit featuring password analysis, URL analysis and file hashing.',
      detailedOverview:
        'An educational security toolkit utilizing the native browser Web Crypto API for local SHA-256 checksum computation, password entropy evaluation, and structured URL pattern inspection.',
      techStack: ['React', 'TypeScript', 'Web Crypto API', 'Tailwind CSS'],
      status: 'Live',
      liveUrl: 'https://cybersafe-eosin-five.vercel.app/',
      highlights: [
        'Client-side SHA-256 file checksum calculation',
        'Real-time password strength and entropy feedback',
        'URL component breakdown and inspection tools',
      ],
      previewType: 'cybersafe',
    },
    {
      id: 'lifeos',
      indexNumber: '05',
      name: 'LifeOS',
      category: 'Live Project · Productivity',
      filterGroup: 'Live Projects',
      rating: 82,
      ratingTier: 'Advanced',
      description:
        'A personal productivity platform for managing tasks, studies, habits and finances.',
      detailedOverview:
        'A unified daily organizer designed to track study plans, daily tasks, habit streaks, and personal expense records within a single local-first workspace.',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage'],
      status: 'Live',
      liveUrl: 'https://lifeos-puce-theta.vercel.app/',
      highlights: [
        'Consolidated task management, study planning, and habit tracking',
        'Personal expense logging and milestone overview',
        'Fast local persistence in browser storage',
      ],
      previewType: 'lifeos',
    },
    {
      id: 'civicdesk',
      indexNumber: '06',
      name: 'CivicDesk',
      category: 'Live Project · Civic Tech',
      filterGroup: 'Live Projects',
      rating: 78,
      ratingTier: 'Core',
      description:
        'A local community issue management platform for reporting and tracking neighbourhood problems.',
      detailedOverview:
        'A civic reporting application structured to help residents log neighborhood issues, assign categories and priority levels, and follow resolution states in one organized interface.',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'LocalStorage'],
      status: 'Live',
      liveUrl: 'https://civicdesk-gamma.vercel.app/',
      highlights: [
        'Category filtering and issue priority classification',
        'Structured status tracking for neighborhood maintenance',
        'Responsive interface across mobile and desktop screens',
      ],
      previewType: 'civicdesk',
    },
    {
      id: 'algovision',
      indexNumber: '07',
      name: 'AlgoVision',
      category: 'Live Project · DSA',
      filterGroup: 'Live Projects',
      rating: 95,
      ratingTier: 'Flagship',
      description:
        'Interactive sorting and graph pathfinding visualizer with live step controls and operation tracking.',
      detailedOverview:
        'An educational computer science visualization lab demonstrating classic sorting algorithms and grid pathfinding heuristics in real time.',
      techStack: ['React', 'TypeScript', 'Canvas API', 'Algorithms'],
      status: 'Live',
      liveUrl: 'https://algovision-sand.vercel.app/',
      highlights: [
        'Animated sorting algorithms with adjustable execution speed',
        'Interactive pathfinding grids for shortest-path exploration',
        'Live step and comparison telemetry',
      ],
      previewType: 'algovision',
    },
    {
      id: 'blackzone',
      indexNumber: '08',
      name: 'BlackZone',
      category: 'Game · Browser Play',
      filterGroup: 'Games',
      rating: 68,
      ratingTier: 'Core',
      description:
        'Interactive browser game focused on tactical reflexes, scoring progression, and smooth canvas controls.',
      detailedOverview:
        'A browser-native web game deployed on Vercel with responsive controls, real-time game loop updates, and arcade score tracking.',
      techStack: ['JavaScript', 'HTML5 Canvas', 'CSS', 'Vercel'],
      status: 'Live',
      liveUrl: 'https://blackzone-topaz.vercel.app/',
      highlights: [
        'Smooth browser frame-loop rendering and responsive controls',
        'Dynamic difficulty pacing and live score tracking',
        'Instant zero-install play across desktop and mobile',
      ],
      previewType: 'game',
    },
    {
      id: 'shadow',
      indexNumber: '09',
      name: 'Shadow',
      category: 'Game · Browser Play',
      filterGroup: 'Games',
      rating: 62,
      ratingTier: 'Starter',
      description:
        'Atmospheric browser game built for quick interactive sessions and responsive keyboard/touch play.',
      detailedOverview:
        'An interactive web game experiment exploring atmospheric staging, player movement physics, and lightweight browser rendering.',
      techStack: ['JavaScript', 'HTML5', 'CSS', 'Vercel'],
      status: 'Live',
      liveUrl: 'https://shadow-mu-teal.vercel.app/',
      highlights: [
        'Responsive browser movement and collision mechanics',
        'Lightweight asset footprint with instant load time',
        'Deployed live on Vercel for immediate play',
      ],
      previewType: 'game',
    },
    {
      id: 'personal-portfolio',
      indexNumber: '10',
      name: 'Portfolio Design v1',
      category: 'Portfolio Design',
      filterGroup: 'Portfolio Designs',
      rating: 54,
      ratingTier: 'Starter',
      description:
        'Swiss-minimalist developer portfolio showcasing projects, skills, and learning milestones.',
      detailedOverview:
        'A minimalist editorial portfolio built with React, TypeScript, and Tailwind CSS, featuring clean typography, light/dark theme persistence, interactive project modals, and static HTML prerendering.',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      status: 'Live',
      liveUrl: 'https://portfolio-two-puce-hj49ocwerj.vercel.app/',
      highlights: [
        'Swiss-inspired editorial typography and responsive grid layout',
        'Persistent light and dark color scheme switching',
        'Static HTML prerendering and complete SEO metadata',
      ],
      previewType: 'portfolio',
    },
    {
      id: 'portfolio-rakesh-edition',
      indexNumber: '11',
      name: 'Portfolio Design v2',
      category: 'Portfolio Design',
      filterGroup: 'Portfolio Designs',
      rating: 58,
      ratingTier: 'Starter',
      description:
        'Alternative personal portfolio edition exploring a distinct layout, section flow, and visual identity.',
      detailedOverview:
        'A second live portfolio design iteration deployed on Vercel to experiment with visual hierarchy, section pacing, and personal branding.',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
      status: 'Live',
      liveUrl: 'https://rakesh-kumar-mondal.vercel.app/',
      highlights: [
        'Distinct visual architecture and section composition',
        'Responsive desktop and mobile layout adaptation',
        'Hosted live on Vercel at rakesh-kumar-mondal.vercel.app',
      ],
      previewType: 'portfolioAlt',
    },
    {
      id: 'n8n-automation-workflows',
      indexNumber: '12',
      name: 'n8n Automation Workflows',
      category: 'Workflow Automation',
      filterGroup: 'Experimental',
      rating: 90,
      ratingTier: 'Flagship',
      description:
        '6 AI & document automation pipelines in n8n (Chatbyte, Docbyte, Documind, File Only Q&A RAG, Resumebyte, and Sbyte).',
      detailedOverview:
        'Self-hosted Docker n8n workflows combining Groq LLMs, NVIDIA Nemotron 120B, Gemini Vector Embeddings, JavaScript parsers, Google Sheets CRM logging, and automated Gmail routing — exported below as reusable JSON templates.',
      techStack: ['n8n', 'Groq / Nemotron', 'Gemini RAG', 'Google Sheets & Gmail'],
      status: 'Experimental',
      demoNote: 'All 6 JSON templates are inspectable and downloadable in the Workflow Templates section below.',
      highlights: [
        'Documind & File Only Q&A RAG: Gemini vector embeddings & NVIDIA Nemotron 120B retrieval',
        'Resumebyte: 100-pt AI resume scoring, Google Sheets logging & Gmail auto-routing',
        'Chatbyte, Docbyte & Sbyte: Groq chat endpoints, strict note Q&A & HTML study tutor',
      ],
      previewType: 'n8n',
    },
  ] as ProjectConfigItem[],

  certificationsAndAchievements: [
    {
      id: 'academic-sgpa',
      metric: 'SGPA 9.65',
      title: 'Bachelor of Computer Applications',
      issuer: 'Swami Vivekananda University',
      year: 'Ongoing',
      description:
        'Consistent academic performance across core programming, computer science fundamentals, and web technology coursework.',
      badge: 'Academic Achievement',
    },
    {
      id: 'practical-builds',
      metric: '11+ Live',
      title: 'Web Applications, Games & Automation Lab',
      issuer: 'Independent Learning',
      year: '2025 – 2026',
      description:
        'Hands-on software projects spanning web utilities, finance, security tooling, browser games, portfolio designs, and n8n workflow automation.',
      badge: 'Practical Building',
    },
  ] as CertificationOrAchievement[],
};
