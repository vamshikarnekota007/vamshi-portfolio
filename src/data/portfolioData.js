/**
 * Single source of truth grounded strictly in VAMSHI_KARNEKOTA _RESUME.pdf
 */

export const PORTRAIT_CONFIG = {
  /**
   * Art-directed WebP transparent studio cutout of Vamshi's portrait,
   * paired with the original studio photograph as fallback.
   */
  src: '/vamshi-portrait-cutout.webp',
  fallbackSrc: '/vamshi-portrait.jpg',
  alt: 'Portrait of Vamshi Karnekota, Full Stack & Java Developer',
  caption: 'FIG. 00 — VAMSHI KARNEKOTA / HYDERABAD, IN',
};

export const PERSONAL_INFO = {
  greeting: "Hello, I'm",
  firstName: 'VAMSHI',
  lastName: 'KARNEKOTA',
  displayName: 'Vamshi Karnekota',
  initials: 'VK',
  roles: ['Full Stack Developer', 'Java Developer', 'Software Engineer'],
  heroIntro:
    'Computer Science Engineering graduate passionate about building scalable web applications, intelligent platforms, and practical software solutions.',
  aboutSummary:
    'Computer Science Engineering graduate with a solid foundation in Java, SQL, and full-stack web development using React.js, Node.js, Express.js, and MongoDB. Built MarketMind AI, a full-stack agricultural market management and commodity price intelligence platform. Strong problem-solving ability, adaptable, and a quick learner.',
  location: 'Hyderabad, India',
  phone: '+91 6281377531',
  phoneHref: 'tel:+916281377531',
  email: 'vamshikarnekota007@gmail.com',
  emailHref: 'mailto:vamshikarnekota007@gmail.com',
  github: 'https://github.com/vamshikarnekota007',
  linkedin: 'https://linkedin.com/in/vamshi-karnekota-15a092333',
  resumeUrl: '/Vamshi_Karnekota_Resume.pdf',
  resumeFilename: 'Vamshi_Karnekota_Resume.pdf',
};

export const NAV_LINKS = [
  { id: 'project', label: 'Case Study' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Collaborate' },
];

export const ABOUT_CHAPTERS = [
  {
    index: '01',
    heading: 'Background',
    accent: 'yellow',
    body: 'Computer Science Engineering graduate (B.Tech, GITAM University, 2023–2026) building upon a Diploma in Computer Engineering (Jaya Prakash Narayan College, 2020–2023).',
  },
  {
    index: '02',
    heading: 'Core Discipline',
    accent: 'blue',
    body: 'Grounded in Java, Spring Boot, SQL, and full-stack JavaScript with React.js, Node.js, Express.js, and MongoDB—bridging backend business logic with responsive interfaces.',
  },
  {
    index: '03',
    heading: 'Working Approach',
    accent: 'red',
    body: 'Strong problem-solving ability, adaptable, and a quick learner—comfortable taking an entire product like MarketMind AI from schema modeling and RESTful APIs to final UI delivery.',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    code: 'SYS.01',
    title: 'Programming Languages',
    role: 'Typed backend engineering, scripting, and relational querying.',
    accent: 'yellow',
    skills: ['Java', 'JavaScript', 'Python (Fundamentals)', 'SQL'],
  },
  {
    id: 'frontend',
    code: 'SYS.02',
    title: 'Frontend Architecture',
    role: 'Component interfaces, client routing, and charting workflows.',
    accent: 'blue',
    skills: ['HTML', 'CSS', 'React.js', 'Vite', 'Bootstrap', 'React Router', 'Recharts'],
  },
  {
    id: 'backend',
    code: 'SYS.03',
    title: 'Backend & Security',
    role: 'RESTful API design, stateless auth, validation, and scheduled jobs.',
    accent: 'red',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'JWT Authentication',
      'bcryptjs',
      'express-validator',
      'node-cron',
    ],
  },
  {
    id: 'databases',
    code: 'SYS.04',
    title: 'Databases & Modeling',
    role: 'Relational schemas and cloud-hosted document collections.',
    accent: 'yellow',
    skills: ['MySQL', 'MongoDB Atlas', 'Mongoose ODM'],
  },
  {
    id: 'ai',
    code: 'SYS.05',
    title: 'AI & Integrations',
    role: 'Generative AI capability integration and structured HTTP transport.',
    accent: 'blue',
    skills: ['Google Gemini AI API', 'Axios'],
  },
  {
    id: 'tools',
    code: 'SYS.06',
    title: 'Tooling & Deployment',
    role: 'Version control, CI automation, and production cloud hosting.',
    accent: 'red',
    skills: ['Git', 'GitHub', 'GitHub Actions', 'Render', 'Vercel'],
  },
];

export const FEATURED_PROJECT = {
  index: 'CASE STUDY 01',
  title: 'MarketMind AI',
  subtitle: 'Smart Commodity Price Intelligence & Mandi ERP',
  role: 'Full-Stack Developer — independently designed and built the end-to-end application across backend services, RESTful APIs, database modeling, and frontend UI.',
  technologies: ['Java', 'Spring Boot', 'React.js', 'MongoDB', 'REST APIs'],
  description:
    'An agricultural market management and commodity price intelligence platform designed for agricultural shop owners and mandi traders.',
  problem:
    'Agricultural shop owners and mandi traders needed a centralized digital platform to manage inventory operations, monitor commodity stock availability, and analyze historical market pricing trends.',
  solution:
    'Independently designed and developed modular Java and Spring Boot backend components connected via RESTful APIs to a responsive React.js UI and structured MongoDB collections—delivering unified stock tracking and historical price trend analysis.',
  finalOutput:
    'Delivered a modular, maintainable, and scalable full-stack agricultural market management platform that helps shop owners and traders make informed purchasing, inventory, and selling decisions.',
  /**
   * Verified repository or live deployment URLs for MarketMind AI are not listed
   * in the supplied resume; keep null until provided so zero URLs are fabricated.
   */
  liveUrl: null,
  repoUrl: null,
  diagramNodes: [
    {
      id: 'ui',
      step: '01',
      title: 'React.js Frontend UI',
      summary: 'Displays real-time inventory status, commodity availability, stock quantities, and pricing details.',
      annotation: 'Seamless API response handling for mandi traders & shop owners.',
      accent: 'yellow',
    },
    {
      id: 'api',
      step: '02',
      title: 'Java & Spring Boot REST APIs',
      summary: 'Modular backend components implementing business logic, inventory operations, and commodity management.',
      annotation: 'Structured REST endpoints driving pricing & stock workflows.',
      accent: 'blue',
    },
    {
      id: 'intelligence',
      step: '03',
      title: 'Inventory & Price Intelligence',
      summary: 'Tracks stock availability, updates, quantities, and price variations alongside historical price analysis.',
      annotation: 'Identifies market trends to estimate future price movements.',
      accent: 'red',
    },
    {
      id: 'db',
      step: '04',
      title: 'MongoDB Collections',
      summary: 'Document data models for commodity records, inventory transactions, pricing history, and market data.',
      annotation: 'Efficient storage & retrieval across transaction & pricing records.',
      accent: 'yellow',
    },
  ],
  contributions: [
    {
      step: '01',
      title: 'End-to-End Ownership',
      detail:
        'Independently designed and built the complete application across backend services, RESTful APIs, database modeling, and frontend UI.',
    },
    {
      step: '02',
      title: 'Modular Java & Spring Boot Backend',
      detail:
        'Developed modular backend components to implement business logic, inventory operations, commodity management, and pricing workflows.',
    },
    {
      step: '03',
      title: 'Responsive React.js Interface',
      detail:
        'Built a responsive React.js interface displaying real-time inventory status, commodity availability, stock quantities, and pricing details.',
    },
    {
      step: '04',
      title: 'MongoDB Data Modeling',
      detail:
        'Designed MongoDB collections and data models to store and retrieve commodity records, inventory transactions, pricing history, and market data.',
    },
    {
      step: '05',
      title: 'Inventory & Historical Price Analysis',
      detail:
        'Implemented stock tracking and historical price analysis to identify market trends and estimate future price movements.',
    },
    {
      step: '06',
      title: 'Scalable Platform Delivery',
      detail:
        'Delivered a maintainable full-stack platform enabling agricultural shop owners and traders to make informed purchasing and selling decisions.',
    },
  ],
};

export const EDUCATION = [
  {
    id: 'btech',
    period: '2023–2026',
    degree: 'B.Tech – Computer Science & Engineering',
    institution: 'GITAM University',
    cgpa: '5.66/10.0',
    type: 'Undergraduate Degree',
  },
  {
    id: 'diploma',
    period: '2020–2023',
    degree: 'Diploma – Computer Engineering',
    institution: 'Jaya Prakash Narayan College',
    cgpa: '6.16/10.0',
    type: 'Technical Diploma',
  },
];

export const CERTIFICATIONS = [
  {
    id: 'nasscom-java',
    title: 'Java Full Stack Developer',
    issuer: 'FutureSkills Prime (Nasscom)',
    badge: 'Gold (100%)',
    date: 'Nov 10, 2026',
    credentialId: 'FSP/2026/11/10516029',
    accent: 'yellow',
  },
  {
    id: 'talentsprint-java',
    title: 'Java Full Stack Developer',
    issuer: 'TalentSprint',
    badge: 'Verified',
    date: null,
    credentialId: null,
    accent: 'blue',
  },
  {
    id: 'mongodb-atlas',
    title: 'MongoDB Atlas Administrator Path',
    issuer: 'MongoDB',
    badge: '2025',
    date: '2025',
    credentialId: null,
    accent: 'yellow',
  },
  {
    id: 'mongodb-sql',
    title: 'MongoDB for SQL Professionals',
    issuer: 'MongoDB',
    badge: '2025',
    date: '2025',
    credentialId: null,
    accent: 'blue',
  },
];
