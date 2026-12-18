/**
 * Featured Projects Data
 * Populated directly from verified GitHub repositories:
 * - https://github.com/aravindsakthik2025aids-blip/CampusConnect
 * - https://github.com/aravindsakthik2025aids-blip/finacate_mvp
 * - https://github.com/aravindsakthi13-del/latch-ai-security-gateway
 */
export const featuredProjects = [
  {
    id: 'campusconnect',
    indexLabel: '01',
    name: 'CampusConnect',
    category: 'College Event Discovery & Registration Platform',
    status: 'Completed',
    tagline:
      'Centralized platform letting students discover and register for campus events while organizers create and manage event listings.',
    problem:
      'Campus event announcements and student registrations are often fragmented across ad-hoc channels, making discovery and attendance management difficult.',
    solution:
      'Built a full-stack application with a Spring Boot REST API backend, session-based authentication, MySQL/PostgreSQL persistence via Spring Data JPA, and multi-page HTML/CSS/JavaScript views.',
    features: [
      'Student event discovery, search, detailed views, and registration cancellation (index.html, event-details.html, my-registrations.html)',
      'Organizer dashboard and event creation workflows gated by configurable organizer sign-up codes',
      'Spring Boot backend with spring-security-crypto password hashing, JPA repositories, and Docker + Render/Neon deployment support',
    ],
    techStack: [
      { name: 'Java 17', confirmed: true },
      { name: 'Spring Boot', confirmed: true },
      { name: 'Spring Data JPA', confirmed: true },
      { name: 'MySQL', confirmed: true },
      { name: 'HTML / CSS / JS', confirmed: true },
      { name: 'Docker', confirmed: true },
    ],
    stackNote: null,
    image: '/images/campusconnect.png',
    imageAlt: 'CampusConnect college event discovery and registration platform preview',
    githubUrl: 'https://github.com/aravindsakthik2025aids-blip/CampusConnect',
    liveUrl: null,
  },
  {
    id: 'fincate',
    indexLabel: '02',
    name: 'Fincate',
    category: 'B2B Campus Financial Capability MVP',
    status: 'In progress',
    tagline:
      'Interactive financial literacy platform helping college students build financial capability through progressive pathways, quizzes, and ₹1,00,000 virtual portfolio simulation.',
    problem:
      'College students and young adults often lack risk-free, structured environments to practice investing and grasp real-world financial decisions.',
    solution:
      'Engineered a dual-experience React + TypeScript + Tailwind frontend paired with a FastAPI + PostgreSQL backend covering student learning pathways, simulated market investments, and an educator dashboard.',
    features: [
      'Student learning pathway with progressive lessons, assessments, XP tracking, and streaks',
      'Virtual stock-market and mutual-fund simulation powered by ₹1,00,000 virtual capital (educational simulation only)',
      'Connected Educator / Institution dashboard plus FastAPI REST routes secured with PyJWT and Argon2',
    ],
    techStack: [
      { name: 'React 19', confirmed: true },
      { name: 'TypeScript', confirmed: true },
      { name: 'Tailwind CSS', confirmed: true },
      { name: 'Python', confirmed: true },
      { name: 'FastAPI', confirmed: true },
      { name: 'PostgreSQL', confirmed: true },
    ],
    stackNote: null,
    image: '/images/fincate.png',
    imageAlt: 'Fincate financial education and virtual market simulation preview',
    githubUrl: 'https://github.com/aravindsakthik2025aids-blip/finacate_mvp',
    liveUrl: null,
  },
  {
    id: 'latch-ai-security-gateway',
    indexLabel: '03',
    name: 'Latch AI Security Gateway',
    category: 'Enterprise AI Agent Security Gateway',
    status: 'Completed',
    tagline:
      'Real-time security gateway for AI agents that intercepts tool executions, enforces deterministic task-bound permissions, blocks unauthorised actions, and maintains an immutable audit trail.',
    problem:
      'LLM-powered enterprise agents with tool-calling privileges are vulnerable to indirect prompt injection, scope drift, and privilege misuse—making self-policing unsafe.',
    solution:
      'Built a non-bypassable FastAPI gateway and simulated desktop OS workspace in React + TypeScript that evaluates every proposed tool call through deterministic rules (ALLOW, BLOCK, REQUIRE_APPROVAL) before execution.',
    features: [
      'Deterministic policy engine (POL-001–POL-014) enforcing tenant isolation, RBAC, secret-file denial, and SSRF defense',
      'Single-use HMAC-SHA256 execution tokens, SHA-256 parameter-bound human approvals, and immutable SQLite/Supabase audit trail',
      'Interactive desktop workspace with Work Agent, LATCH Security Analyst, Mail, Drive, Secure Browser, and zero-billing Gemini fallback',
    ],
    techStack: [
      { name: 'React', confirmed: true },
      { name: 'TypeScript', confirmed: true },
      { name: 'Python', confirmed: true },
      { name: 'FastAPI', confirmed: true },
      { name: 'SQLite / PostgreSQL', confirmed: true },
      { name: 'Gemini API', confirmed: true },
    ],
    stackNote: null,
    image: '/images/latch-ai.png',
    imageAlt: 'Latch AI Security Gateway desktop OS and policy enforcement preview',
    githubUrl: 'https://github.com/aravindsakthi13-del/latch-ai-security-gateway',
    liveUrl: 'https://latchaisecurity.vercel.app',
  },
];
