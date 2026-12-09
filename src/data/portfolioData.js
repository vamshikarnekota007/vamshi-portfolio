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
  roles: ['Aspiring Full Stack Developer', 'Java Developer', 'Software Engineer'],
  heroIntro:
    'B.Tech Computer Science and Engineering graduate and aspiring Full Stack Developer passionate about building scalable web applications, intelligent platforms, and practical software solutions.',
  aboutSummary:
    'B.Tech Computer Science and Engineering graduate and aspiring Full Stack Developer with a solid foundation in Java, Spring Boot, SQL, and full-stack web development using React.js, Node.js, Express.js, and MongoDB. Built MarketMind AI, a smart commodity price intelligence and ERP platform for retailers and shopkeepers. Strong problem-solving ability, adaptable, and a quick learner.',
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
  { id: 'project', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Education' },
  { id: 'contact', label: 'Contact' },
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
    role: 'Spring Boot & Node.js RESTful APIs, stateless auth, validation, and scheduled jobs.',
    accent: 'red',
    skills: [
      'Spring Boot',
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
  subtitle: 'Smart Commodity Price Intelligence & ERP Platform',
  role: 'Full-Stack Developer — independently designed and built the end-to-end application across backend services, RESTful APIs, database modeling, and frontend UI.',
  technologies: ['Java', 'Spring Boot', 'React.js', 'MongoDB', 'REST APIs'],
  description:
    'MarketMind AI is a smart commodity price intelligence and ERP platform developed for retailers and shopkeepers to manage fluctuating commodity prices such as rice, dal, and wheat.',
  problem:
    'Retailers, shopkeepers, and agricultural traders lacked a unified ERP system to handle fluctuating commodity prices for staples such as rice, dal, and wheat—making multi-batch inventory valuation and timely price-increase decisions difficult.',
  solution:
    'Independently designed and developed modular Java and Spring Boot backend components connected via RESTful APIs to a responsive React.js UI and structured MongoDB collections—powering a Weighted Average Costing (WAC) engine, multi-batch inventory cost calculation, and automated commodity price alerts.',
  finalOutput:
    'Delivered a modular, maintainable full-stack ERP and commodity price intelligence platform that helps retailers and shopkeepers track batch inventory costs accurately and respond proactively to 6% commodity price increases.',
  keyFeatures: [
    {
      code: 'F-01',
      title: 'Weighted Average Costing (WAC) Engine',
      detail:
        'Calculates weighted average unit costs automatically as new commodity stock arrives at changing market prices.',
      accent: 'yellow',
    },
    {
      code: 'F-02',
      title: 'Multi-Batch Inventory Cost Calculation',
      detail:
        'Tracks stock quantities and purchase rates across multiple inventory batches for staples including rice, dal, and wheat.',
      accent: 'blue',
    },
    {
      code: 'F-03',
      title: 'Commodity Price Alerts',
      detail:
        'Monitors fluctuating commodity prices in real time and surfaces actionable market alerts for retailers and shopkeepers.',
      accent: 'red',
    },
    {
      code: 'F-04',
      title: '6% Threshold Price Notifications',
      detail:
        'Triggers automated price increase notifications whenever commodity prices rise by 6% or more over baseline rates.',
      accent: 'yellow',
    },
  ],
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
      summary: 'Displays real-time inventory status, multi-batch stock quantities, WAC valuations, and commodity price alerts.',
      annotation: 'Built for retailers & shopkeepers tracking rice, dal, and wheat.',
      accent: 'yellow',
    },
    {
      id: 'api',
      step: '02',
      title: 'Java & Spring Boot REST APIs',
      summary: 'Modular backend services driving inventory operations, batch updates, and commodity pricing workflows.',
      annotation: 'Structured REST endpoints connecting UI and costing logic.',
      accent: 'blue',
    },
    {
      id: 'intelligence',
      step: '03',
      title: 'WAC & 6% Alert Engine',
      summary: 'Runs Weighted Average Costing across batches and triggers commodity price alerts at a 6% increase threshold.',
      annotation: 'Monitors price movements & multi-batch cost shifts.',
      accent: 'red',
    },
    {
      id: 'db',
      step: '04',
      title: 'MongoDB Collections',
      summary: 'Document data models for commodity records, multi-batch inventory transactions, and pricing history.',
      annotation: 'Efficient storage & retrieval across batches and market rates.',
      accent: 'yellow',
    },
  ],
  contributions: [
    {
      step: '01',
      title: 'Weighted Average Costing (WAC) Engine',
      detail:
        'Implemented a Weighted Average Costing engine to compute accurate unit costs as commodity batches are replenished at varying prices.',
    },
    {
      step: '02',
      title: 'Multi-Batch Inventory Cost Calculation',
      detail:
        'Built multi-batch inventory cost calculation logic to manage stock quantities and batch-level valuations for rice, dal, and wheat.',
    },
    {
      step: '03',
      title: '6% Threshold Price Increase Alerts',
      detail:
        'Developed commodity price alerts and automated price increase notifications triggered when market prices cross a 6% threshold.',
    },
    {
      step: '04',
      title: 'Modular Java & Spring Boot Backend',
      detail:
        'Developed modular backend components and RESTful APIs implementing ERP business logic, inventory operations, and pricing workflows.',
    },
    {
      step: '05',
      title: 'Responsive React.js Interface',
      detail:
        'Built a responsive React.js interface displaying real-time inventory status, commodity availability, batch costs, and price alert feeds.',
    },
    {
      step: '06',
      title: 'MongoDB Data Modeling',
      detail:
        'Designed MongoDB collections and data models to store and retrieve commodity records, inventory transactions, and pricing history.',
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
