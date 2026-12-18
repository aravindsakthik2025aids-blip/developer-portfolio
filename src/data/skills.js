/**
 * Technical Skills Data
 * Verified against resume and active GitHub repository manifests.
 */
export const skillCategories = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Terminal',
    summary: 'Core languages used for backend services, problem-solving, and systems fundamentals.',
    items: [
      {
        name: 'Java',
        description: 'Object-oriented design, data structures, and Spring Boot backend development (Java 17).',
        verified: true,
      },
      {
        name: 'Python',
        description: 'FastAPI services, security policy engines, validation schemas, and automation.',
        verified: true,
      },
      {
        name: 'C',
        description: 'Structured programming fundamentals, pointers, and memory-aware logic.',
        verified: true,
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    summary: 'Building responsive, accessible interfaces across vanilla web and modern React stacks.',
    items: [
      {
        name: 'HTML5 & CSS3',
        description: 'Semantic layouts, responsive grids, Bootstrap styling, and custom UI themes.',
        verified: true,
      },
      {
        name: 'JavaScript & TypeScript',
        description: 'Client-side state, REST API integration, and strongly typed React interfaces.',
        verified: true,
      },
      {
        name: 'React & Tailwind CSS',
        description: 'Component-driven single-page applications built with Vite and modern CSS.',
        verified: true,
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    summary: 'Server-side REST APIs, authentication flows, and policy-enforced execution layers.',
    items: [
      {
        name: 'Spring Boot',
        description: 'REST controllers, Spring Data JPA persistence, validation, and password hashing in CampusConnect.',
        verified: true,
      },
      {
        name: 'FastAPI',
        description: 'Async Python APIs, Pydantic contracts, JWT/Argon2 auth, and security gateway endpoints.',
        verified: true,
      },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    summary: 'Relational schema design, querying, and persistence across local and cloud setups.',
    items: [
      {
        name: 'MySQL',
        description: 'Relational table modeling, foreign-key constraints, and JPA/SQL persistence.',
        verified: true,
      },
      {
        name: 'PostgreSQL & SQLite',
        description: 'Neon/Supabase PostgreSQL migrations and immutable SQLite audit logging.',
        verified: true,
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    summary: 'Version control, containerization, and daily developer workflow tooling.',
    items: [
      {
        name: 'Git & GitHub',
        description: 'Branching, pull requests, repository management, and collaborative workflows.',
        verified: true,
      },
      {
        name: 'VS Code',
        description: 'Primary code editor with integrated debugging, linting, and Live Server testing.',
        verified: true,
      },
      {
        name: 'Docker & Vite',
        description: 'Containerized Spring Boot deployments (Render/Neon) and fast frontend builds.',
        verified: true,
      },
    ],
  },
];
