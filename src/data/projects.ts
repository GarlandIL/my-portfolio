import breakoutGameplay from '../assets/projects/breakout/gameplay.png';
import fyurrLanding from '../assets/projects/fyurr/landing.png';
import smartSeedsOverview from '../assets/projects/smart-seeds/overview.png';
import smartSeedsRbac from '../assets/projects/smart-seeds/rbac-access.png';
import smartSeedsSettings from '../assets/projects/smart-seeds/school-settings.png';
import solarHeatmap from '../assets/projects/solar-ga/heatmap.png';
import taskScreen1 from '../assets/projects/task-manager/screen-1.png';
import taskScreen2 from '../assets/projects/task-manager/screen-2.png';
import taskScreen3 from '../assets/projects/task-manager/screen-3.png';
import taskScreen4 from '../assets/projects/task-manager/screen-4.png';
import triviaScreen1 from '../assets/projects/udacitrivia/screen-1.png';
import triviaScreen2 from '../assets/projects/udacitrivia/screen-2.png';
import triviaScreen3 from '../assets/projects/udacitrivia/screen-3.png';
import triviaScreen4 from '../assets/projects/udacitrivia/screen-4.png';
import triviaScreen5 from '../assets/projects/udacitrivia/screen-5.png';
import type { Project, ProjectFilter } from '../types/portfolio';

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  'All',
  'Frontend',
  'Full Stack',
  'Engineering',
];

export const PROJECTS: readonly Project[] = [
  {
    id: 'smart-seeds-reports',
    number: '01',
    title: 'Smart Seeds Report Cards',
    subtitle: 'Full-Stack School Reporting & RBAC Platform',
    category: 'Full Stack',
    year: '2026',
    featured: true,
    browserLabel: 'Private Client Deployment · Smart Seeds Schools',
    isPrivateRepo: true,
    summary:
      'Production school academic reporting platform powered by Firebase Authentication and cloud sync. Head Teachers assign classes, review pending drafts, leave remarks, and lock approved reports, while Class Teachers sign in to author term reports strictly for their assigned classes.',
    highlights: [
      'Firebase Authentication and role-based access control separating Head Teacher permissions (all classes, approvals, staff provisioning) from Class Teacher scoped access.',
      'Draft-to-approval review pipeline that locks finalized reports against edits, paired with real-time cloud sync and backup/restore.',
      'Multi-term academic session isolation, custom school branding and signature uploads, and batch Word document exports across Early Years and Primary tiers.',
    ],
    stack: ['React', 'TypeScript', 'Firebase Auth', 'Firestore', 'Tailwind CSS'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: smartSeedsOverview,
          caption: 'Head Teacher overview with live cloud sync, approval progress, and pending draft queue',
        },
        {
          src: smartSeedsRbac,
          caption: 'Staff Roles & Class Access manager with Firebase logins, password resets, and per-class RBAC assignments',
        },
        {
          src: smartSeedsSettings,
          caption: 'School identity, term calendar isolation, logo/signature uploads, and Word export settings',
        },
      ],
    },
  },
  {
    id: 'udacitrivia',
    number: '02',
    title: 'Udacitrivia',
    subtitle: 'Full-Stack Trivia REST API & React SPA',
    category: 'Full Stack',
    year: '2024',
    featured: true,
    browserLabel: 'github.com/GarlandIL/Trivia',
    codeUrl: 'https://github.com/GarlandIL/Trivia',
    summary:
      'Full-stack trivia management and gameplay platform pairing a React single-page application with a Python/Flask REST API backed by PostgreSQL and SQLAlchemy, complete with automated backend integration tests.',
    highlights: [
      'RESTful Flask API supporting paginated question queries (10 per page), CRUD mutations, case-insensitive PostgreSQL ILIKE search, category filtering, and randomized quiz sessions.',
      'SQLAlchemy relational modeling for Question and Category entities with CORS headers and structured JSON error handlers (400, 404, 422).',
      'Automated Python unittest suite (TriviaTestCase) verifying pagination, creation, deletion, search queries, and expected failure responses alongside a multi-view React frontend.',
    ],
    stack: ['React', 'Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'REST API'],
    media: {
      type: 'screenshots',
      items: [
        { src: triviaScreen1, caption: 'Categorized question browser with live search and pagination' },
        { src: triviaScreen2, caption: 'Create question form posting to the Flask REST API' },
        { src: triviaScreen3, caption: 'Interactive quiz session powered by the /quizzes endpoint' },
        { src: triviaScreen4, caption: 'Live answer reveal and round score tracking' },
        { src: triviaScreen5, caption: 'Category filtering via /categories/<id>/questions' },
      ],
    },
  },
  {
    id: 'task-manager',
    number: '03',
    title: 'Task Manager',
    subtitle: 'Angular Material Productivity Workspace',
    category: 'Frontend',
    year: '2024',
    featured: true,
    browserLabel: 'github.com/GarlandIL/task-manager',
    codeUrl: 'https://github.com/GarlandIL/task-manager',
    summary:
      'A structured task-tracking workspace built in Angular and TypeScript with multi-criteria priority and status filtering, modal task creation, and persistent client state.',
    highlights: [
      'Component-driven Angular Material dialogs with live field character counters and validation.',
      'Dual-axis priority and completion filters that update card grids without layout jank.',
      'Color-coded status badges designed for quick scanning across dense task lists.',
    ],
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Angular Material'],
    media: {
      type: 'screenshots',
      items: [
        { src: taskScreen1, caption: 'Dashboard grid with priority and status filters' },
        { src: taskScreen2, caption: 'Validated Create New Task modal dialog' },
        { src: taskScreen3, caption: 'Task state and detail management view' },
        { src: taskScreen4, caption: 'Filtered workflow states' },
      ],
    },
  },
  {
    id: 'fyurr',
    number: '04',
    title: 'Fyurr',
    subtitle: 'Live Music Venue & Artist Booking Platform',
    category: 'Full Stack',
    year: '2024',
    featured: false,
    browserLabel: 'github.com/GarlandIL/Fyurr',
    codeUrl: 'https://github.com/GarlandIL/Fyurr',
    summary:
      'Full-stack booking directory connecting live musical artists with local venues, featuring relational show scheduling, search discovery, and complete CRUD workflows.',
    highlights: [
      'Relational data modeling across Venues, Artists, and scheduled Shows.',
      'Multi-view discovery interface separating upcoming vs. past performances.',
      'End-to-end form validation and server-rendered template architecture in Python and Flask.',
    ],
    stack: ['Python', 'Flask', 'PostgreSQL', 'JavaScript'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: fyurrLanding,
          caption: 'Landing directory for discovering venues, artists, and shows',
        },
      ],
    },
  },
  {
    id: 'breakout-canvas',
    number: '05',
    title: 'Breakout Canvas Engine',
    subtitle: '60fps HTML5 Arcade Simulation',
    category: 'Frontend',
    year: '2023',
    featured: false,
    browserLabel: 'github.com/GarlandIL/breakout-game',
    codeUrl: 'https://github.com/GarlandIL/breakout-game',
    summary:
      'Zero-dependency arcade Breakout built directly on the HTML5 2D Canvas API with smooth frame-synced rendering, dynamic brick grids, and responsive collision physics.',
    highlights: [
      'Custom requestAnimationFrame loop with AABB brick collision and paddle bounce vectors.',
      'Live HUD tracking score and remaining lives with zero external libraries.',
    ],
    stack: ['HTML5 Canvas', 'JavaScript', 'CSS3'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: breakoutGameplay,
          caption: 'Live HTML5 Canvas game state with brick grid and HUD',
        },
      ],
    },
  },
  {
    id: 'solar-ga',
    number: '06',
    title: 'GA Solar Load-Shedding System',
    subtitle: 'Genetic Algorithm Energy Optimization',
    category: 'Engineering',
    year: '2023',
    featured: false,
    browserLabel: 'github.com/GarlandIL/genetic-algorithm-optimized-energy-utilization-system',
    codeUrl:
      'https://github.com/GarlandIL/genetic-algorithm-optimized-energy-utilization-system',
    summary:
      'MATLAB optimization model applying genetic algorithms to schedule residential circuits across 24-hour solar generation curves, minimizing grid reliance during peak loads.',
    highlights: [
      'Multi-circuit load prioritization matrix visualized across a 24-hour duty heatmap.',
      'Balances fluctuating solar output against essential household circuits automatically.',
    ],
    stack: ['MATLAB', 'Genetic Algorithms', 'Data Visualization'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: solarHeatmap,
          caption: '24-hour circuit load-shedding heatmap and solar power output curve',
        },
      ],
    },
  },
];
