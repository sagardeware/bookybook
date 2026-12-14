/**
 * Portfolio Data — Sagar Deware
 * -------------------------------------------------------------------
 * All details render directly as handwritten blue-ink notes inside
 * the vintage cloth-bound notebook across 5 fixed non-scrolling pages.
 */

export interface CoverInfo {
  name: string;
  role: string;
  notebookNo: string;
  year: string;
  location: string;
  email: string;
  phoneLabel: string;
  phoneHref: string;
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
  bullets: { label: string; text: string }[];
  stack: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  location: string;
  focus: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  stack: string;
  repoLabel: string;
  repoUrl: string;
  points: { label: string; text: string }[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface PortfolioData {
  cover: CoverInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem;
  projects: ProjectItem[];
  skills: SkillGroup[];
  closingNote: string;
}

export const PORTFOLIO_DATA: PortfolioData = {
  cover: {
    name: 'Sagar Deware',
    role: 'Software Engineer · Backend & Cloud',
    notebookNo: 'No. 01',
    year: '2026',
    location: 'Bangalore, India',
    email: 'sagardevre297964@gmail.com',
    phoneLabel: '+91 96913 37249',
    phoneHref: 'tel:+919691337249',
    githubLabel: 'github.com/sagardeware',
    githubUrl: 'https://github.com/sagardeware',
    linkedinLabel: 'linkedin.com/in/sagar-devre-612866205',
    linkedinUrl: 'https://www.linkedin.com/in/sagar-devre-612866205/',
    availabilityNote: 'Backend services, SaaS workflows & distributed systems',
  },

  summary:
    'Software Engineer with 1+ year of experience building backend services, SaaS workflows, and automation systems in Java, Spring Boot, SQL, REST APIs, event-driven processing & cloud deployments.',

  experience: [
    {
      id: 'exp-leucine-ft',
      role: 'Software Engineer (Full-time)',
      company: 'Leucine Pvt Ltd',
      period: 'May 2025 – Dec 2025',
      location: 'Bangalore',
      bullets: [
        {
          label: 'SaaS & Stripe',
          text: 'Built subscription & billing backend for 100+ users with event-driven Stripe webhook sync.',
        },
        {
          label: 'API & Events',
          text: 'Optimized SQL & Supabase RPCs; built idempotent async workflows on Supabase Edge Functions.',
        },
        {
          label: 'Auth & QA',
          text: 'Integrated Google SSO onboarding and 60+ Playwright tests in GitHub Actions CI.',
        },
      ],
      stack: 'Stripe · SQL · Supabase Edge Functions · Google SSO · Playwright · GitHub Actions',
    },
    {
      id: 'exp-leucine-intern',
      role: 'Software Engineer Intern',
      company: 'Leucine Pvt Ltd',
      period: 'Dec 2024 – Apr 2025',
      location: 'Bangalore',
      bullets: [
        {
          label: 'Data Sync',
          text: 'Developed SAP HANA batch synchronization services with idempotent updates for consistent data.',
        },
        {
          label: 'Document Processing',
          text: 'Built backend extraction pipelines for structured data from FDA regulatory documents.',
        },
        {
          label: 'Automation',
          text: 'Implemented asynchronous email workflows for operational alerts, reducing manual work.',
        },
        {
          label: 'Cloud Deployment',
          text: 'Deployed and maintained production services on GCP virtual machines for stable releases.',
        },
      ],
      stack: 'SAP HANA · Batch Processing · GCP VMs · Async Workflows',
    },
  ],

  education: {
    degree: 'B.Tech in Computer Science',
    school: 'Indian Institute of Information Technology, Vadodara',
    period: 'Oct 2020 – Jul 2024',
    location: 'Gandhinagar, India',
    focus: 'Modular architecture, database optimization, caching & distributed system design.',
  },

  projects: [
    {
      id: 'proj-thought-network',
      title: 'Thought Network',
      subtitle: 'Social Media Application',
      stack: 'Java · Spring Boot · React · PostgreSQL · Redis · Docker',
      repoLabel: 'github.com/sagardeware/thought-network',
      repoUrl: 'https://github.com/sagardeware/thought-network',
      points: [
        {
          label: 'Architecture',
          text: 'Layered Spring Boot backend separating API controllers, business logic, and data access.',
        },
        {
          label: 'REST APIs',
          text: 'Endpoints for posts, comments, likes, follows, bookmarks & personalized feeds with validation.',
        },
        {
          label: 'Security',
          text: 'JWT authentication and role-based authorization (RBAC) protecting application routes.',
        },
        {
          label: 'Data & Caching',
          text: 'Indexed PostgreSQL schemas + Redis caching for feeds with consistency invalidation.',
        },
        {
          label: 'Deployment',
          text: 'Containerized with Docker and environment-based configs for reproducible deployments.',
        },
      ],
    },
    {
      id: 'proj-ecom-microservices',
      title: 'E-Commerce Microservices Platform',
      subtitle: 'Distributed E-Commerce Application',
      stack: 'Java · Spring Boot · Apache Kafka · Redis · Spring Cloud · Docker',
      repoLabel: 'github.com/sagardeware/ecom-microservice-application',
      repoUrl: 'https://github.com/sagardeware/ecom-microservice-application',
      points: [
        {
          label: 'Services',
          text: 'Independent Product, Order, Inventory, User & Notification services with clear boundaries.',
        },
        {
          label: 'Communication',
          text: 'OpenFeign for synchronous calls and Apache Kafka for decoupled async event workflows.',
        },
        {
          label: 'Gateway & Discovery',
          text: 'Spring Cloud Gateway for centralized routing/filtering with Eureka dynamic discovery.',
        },
        {
          label: 'Reliability & Cache',
          text: 'Idempotent events, eventual consistency, JWT/RBAC security & Redis product caching.',
        },
        {
          label: 'Containerization',
          text: 'Docker & Docker Compose setup for reproducible environments and coordinated startup.',
        },
      ],
    },
  ],

  skills: [
    {
      id: 'skills-lang',
      category: 'Languages',
      items: ['Java', 'SQL', 'JavaScript', 'TypeScript'],
    },
    {
      id: 'skills-be',
      category: 'Backend',
      items: [
        'Spring Boot',
        'Spring MVC',
        'Spring Data JPA',
        'Hibernate',
        'Java Servlets',
        'JDBC',
        'REST APIs',
        'Microservices',
      ],
    },
    {
      id: 'skills-db',
      category: 'Databases & Caching',
      items: ['PostgreSQL', 'MySQL', 'Redis'],
    },
    {
      id: 'skills-msg',
      category: 'Messaging & Architecture',
      items: [
        'Apache Kafka',
        'Event-Driven Architecture',
        'Distributed Systems',
        'Idempotency',
        'Batch Processing',
        'Caching',
      ],
    },
    {
      id: 'skills-cloud',
      category: 'Cloud, DevOps & Testing',
      items: [
        'Docker',
        'Docker Compose',
        'GCP',
        'GitHub Actions',
        'CI/CD',
        'Supabase Edge Functions',
        'Playwright',
        'Integration & Smoke Testing',
      ],
    },
    {
      id: 'skills-fe',
      category: 'Frontend',
      items: ['React.js', 'Next.js', 'Tailwind CSS'],
    },
  ],

  closingNote: 'Thanks for flipping through — feel free to reach out anytime.',
};
