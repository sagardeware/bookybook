/**
 * Editable Portfolio Data Module
 * -------------------------------------------------------------------
 * Update your personal details, experience, projects, achievements,
 * and skills here. Everything renders directly as handwritten pencil
 * notes inside the vintage notebook.
 */

export interface CoverInfo {
  name: string;
  role: string;
  notebookNo: string;
  year: string;
  location: string;
  email: string;
  githubLabel: string;
  githubUrl: string;
  linkedinLabel: string;
  linkedinUrl: string;
  availabilityNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
  stack: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  summary: string;
  highlight: string;
  stack: string;
  liveLabel?: string;
  liveUrl?: string;
  repoLabel?: string;
  repoUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  year: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
  proficiencyMarks: number; // 1..5 subtle pencil tally marks
}

export interface PortfolioData {
  cover: CoverInfo;
  experience: ExperienceItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  skills: SkillGroup[];
  closingNote: string;
}

export const PORTFOLIO_DATA: PortfolioData = {
  cover: {
    name: 'Aarav Sharma',
    role: 'Full-Stack Software Developer',
    notebookNo: 'No. 04',
    year: '2026',
    location: 'Bengaluru, India',
    email: 'aarav.sharma.dev@gmail.com',
    githubLabel: 'github.com/aarav-sharma',
    githubUrl: 'https://github.com',
    linkedinLabel: 'linkedin.com/in/aaravsharma',
    linkedinUrl: 'https://linkedin.com',
    availabilityNote: 'Open to full-stack & product engineering roles',
  },

  experience: [
    {
      id: 'exp-1',
      role: 'Senior Full-Stack Developer',
      company: 'Northstar Ledger Labs',
      period: '2024 – Present',
      location: 'Bengaluru',
      bullets: [
        'Architected a real-time reconciliation workspace in React, TypeScript & Node.js serving 42k+ monthly finance teams.',
        'Cut p95 PostgreSQL reporting query latency from 1.9s down to 180ms via composite indexing and streaming exports.',
        'Led design-system migration and mentored 4 engineers across API contracts, CI checks, and zero-downtime releases.',
      ],
      stack: 'TypeScript · React · Node.js · PostgreSQL · Redis',
    },
    {
      id: 'exp-2',
      role: 'Full-Stack Engineer',
      company: 'Kiteway Commerce',
      period: '2022 – 2024',
      location: 'Pune / Hybrid',
      bullets: [
        'Built multi-vendor storefront checkout & webhook settlement pipeline processing $1.8M+ monthly order volume.',
        'Reduced checkout drop-off by 19% after reworking client state hydration and optimistic cart mutations.',
        'Containerized background workers with BullMQ & Docker, eliminating manual invoice retry queues.',
      ],
      stack: 'Next.js · Express · Prisma · Docker · AWS',
    },
    {
      id: 'exp-3',
      role: 'Software Engineering Intern',
      company: 'Veridian Cloud Systems',
      period: '2021 – 2022',
      location: 'Remote',
      bullets: [
        'Shipped internal incident timeline explorer and webhook replay inspector used daily by 60+ support engineers.',
        'Automated end-to-end API regression suite covering 140+ endpoints in GitHub Actions.',
      ],
      stack: 'React · Python · FastAPI · SQLite',
    },
  ],

  projects: [
    {
      id: 'proj-1',
      title: 'PulseGrid — Distributed Uptime & Trace Notebook',
      year: '2025',
      summary:
        'Lightweight self-hosted monitoring studio that captures HTTP latency checks, webhook payloads, and incident timelines across 6 edge regions.',
      highlight: 'Handles 120k+ daily checks on a single $12 node with sub-40ms dashboard loads.',
      stack: 'TypeScript · React · Node.js · TimescaleDB · WebSockets',
      liveLabel: 'pulsegrid.dev',
      liveUrl: 'https://github.com',
      repoLabel: 'github.com/aarav-sharma/pulsegrid',
      repoUrl: 'https://github.com',
    },
    {
      id: 'proj-2',
      title: 'Draftloom — Local-First Collaborative Markdown',
      year: '2024',
      summary:
        'Offline-ready technical writing editor using CRDT sync so distributed engineering teams can co-edit RFCs with zero merge conflicts.',
      highlight: 'Featured on Hacker News front page with 1.4k+ GitHub stars and 18 community contributors.',
      stack: 'React · Yjs CRDT · IndexedDB · Express · Tailwind',
      liveLabel: 'draftloom.app',
      liveUrl: 'https://github.com',
      repoLabel: 'github.com/aarav-sharma/draftloom',
      repoUrl: 'https://github.com',
    },
    {
      id: 'proj-3',
      title: 'LedgerSnap — Receipt & Expense Parser API',
      year: '2023',
      summary:
        'Developer-friendly microservice that extracts line items, GST breakdowns, and structured CSV exports from scanned invoices.',
      highlight: '97.4% field extraction accuracy across 4,500+ test invoices with idempotent webhook delivery.',
      stack: 'Node.js · PostgreSQL · BullMQ · S3 · Docker',
      liveLabel: 'ledgersnap.io',
      liveUrl: 'https://github.com',
      repoLabel: 'github.com/aarav-sharma/ledgersnap',
      repoUrl: 'https://github.com',
    },
  ],

  achievements: [
    {
      id: 'ach-1',
      title: '1st Place — FinTech Track, IndiaFOSS Hackathon',
      detail: 'Built an offline-first UPI reconciliation ledger in 36 hours among 210 participating teams.',
      year: '2024',
    },
    {
      id: 'ach-2',
      title: 'Open-Source Maintainer (1.9k+ combined GitHub stars)',
      detail: 'Author of Draftloom & contributor to Vite and Drizzle ORM documentation and type utilities.',
      year: '2024',
    },
    {
      id: 'ach-3',
      title: 'AWS Certified Solutions Architect – Associate',
      detail: 'Designed resilient multi-AZ container & RDS production deployments.',
      year: '2023',
    },
    {
      id: 'ach-4',
      title: 'Speaker — JSConf Regional Meetup, Bengaluru',
      detail: 'Talk on "Practical Local-First Sync & Optimistic UI Patterns in React".',
      year: '2025',
    },
  ],

  skills: [
    {
      id: 'skill-fe',
      category: 'Frontend',
      items: ['TypeScript', 'React 19', 'Next.js', 'Tailwind CSS', 'HTML/CSS 3D', 'Vite'],
      proficiencyMarks: 5,
    },
    {
      id: 'skill-be',
      category: 'Backend & APIs',
      items: ['Node.js', 'Express', 'Python / FastAPI', 'REST & GraphQL', 'WebSockets', 'BullMQ'],
      proficiencyMarks: 5,
    },
    {
      id: 'skill-db',
      category: 'Data & Storage',
      items: ['PostgreSQL', 'Redis', 'Prisma / Drizzle', 'MongoDB', 'IndexedDB'],
      proficiencyMarks: 4,
    },
    {
      id: 'skill-ops',
      category: 'Cloud & Craft',
      items: ['Docker', 'AWS (EC2, S3, RDS)', 'GitHub Actions', 'Linux', 'Testing (Vitest, Playwright)'],
      proficiencyMarks: 4,
    },
  ],

  closingNote: 'Thank you for flipping through — feel free to write anytime.',
};
