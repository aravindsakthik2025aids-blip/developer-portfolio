/**
 * Technical Arsenal Data
 * Organized into the exact §8 specification groups plus verified GitHub stack items.
 * Zero invented proficiency percentages.
 */
export const skillCategories = [
  {
    id: 'programming',
    code: '01',
    title: 'PROGRAMMING',
    icon: 'Terminal',
    summary: 'Core languages for object-oriented architecture, backend services, and algorithmic thinking.',
    items: [
      {
        name: 'Java',
        tag: 'OOP & Backend',
        description: 'Java 17 & Spring Boot REST services powering CampusConnect.',
      },
      {
        name: 'Python',
        tag: 'APIs & Security',
        description: 'FastAPI backends, deterministic policy engines, and validation in Fincate & LATCH.',
      },
      {
        name: 'C',
        tag: 'Core Systems',
        description: 'Structured programming fundamentals, memory awareness, and problem-solving.',
      },
    ],
  },
  {
    id: 'frontend',
    code: '02',
    title: 'FRONTEND',
    icon: 'Layout',
    summary: 'Responsive, high-contrast interfaces spanning semantic web fundamentals to React apps.',
    items: [
      {
        name: 'HTML',
        tag: 'Semantic Markup',
        description: 'Accessible page structure and multi-view forms across web applications.',
      },
      {
        name: 'CSS',
        tag: 'Tailwind & Bootstrap',
        description: 'Responsive grid layouts, custom animations, and modern utility styling.',
      },
      {
        name: 'JavaScript',
        tag: 'React & TypeScript',
        description: 'Interactive client state, REST integration, and Vite-bundled React UIs.',
      },
    ],
  },
  {
    id: 'database',
    code: '03',
    title: 'DATABASE & BACKEND',
    icon: 'Database',
    summary: 'Relational schema design and server-side API layers across local and cloud setups.',
    items: [
      {
        name: 'MySQL',
        tag: 'Relational DB',
        description: 'Structured schemas, entity relationships, and Spring Data JPA persistence.',
      },
      {
        name: 'Spring Boot & FastAPI',
        tag: 'REST Frameworks',
        description: 'Verified backend APIs across CampusConnect, Fincate, and LATCH.',
      },
      {
        name: 'PostgreSQL & SQLite',
        tag: 'Cloud & Audit',
        description: 'Neon/Supabase PostgreSQL migrations and immutable SQLite audit trails.',
      },
    ],
  },
  {
    id: 'tools',
    code: '04',
    title: 'TOOLS',
    icon: 'Wrench',
    summary: 'Version control, collaborative workflows, containerization, and daily IDE tooling.',
    items: [
      {
        name: 'Git',
        tag: 'Version Control',
        description: 'Branching, clean commit workflows, and multi-repository management.',
      },
      {
        name: 'GitHub',
        tag: 'Collaboration',
        description: 'Source hosting, pull requests, issue tracking, and project documentation.',
      },
      {
        name: 'VS Code',
        tag: 'IDE & Tooling',
        description: 'Primary development environment alongside Docker and Vite build pipelines.',
      },
    ],
  },
];
