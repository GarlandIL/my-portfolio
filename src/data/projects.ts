import breakoutGameplay from '../assets/projects/breakout/gameplay.png';
import fyurrLanding from '../assets/projects/fyurr/landing.png';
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
    id: 'task-manager',
    number: '01',
    title: 'Task Manager',
    subtitle: 'Angular Material Productivity Workspace',
    category: 'Frontend',
    year: '2024',
    featured: true,
    repoSlug: 'GarlandIL/task-manager',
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
    id: 'udacitrivia',
    number: '02',
    title: 'Udacitrivia',
    subtitle: 'Interactive Full-Stack Quiz Interface',
    category: 'Frontend',
    year: '2024',
    featured: true,
    repoSlug: 'GarlandIL/Trivia',
    codeUrl: 'https://github.com/GarlandIL/Trivia',
    summary:
      'A React trivia web app backed by a REST API for browsing categorized questions, adding custom trivia entries, searching topics, and playing timed quiz rounds with instant feedback.',
    highlights: [
      'Clean two-column browsing layout with instant category filtering and search queries.',
      'Controlled submission flow for creating, validating, and persisting new questions.',
      'Interactive quiz state machine handling randomized rounds, answer reveal, and score tallying.',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'REST API'],
    media: {
      type: 'screenshots',
      items: [
        { src: triviaScreen1, caption: 'Categorized question browser and search sidebar' },
        { src: triviaScreen2, caption: 'Add new trivia question form' },
        { src: triviaScreen3, caption: 'Interactive quiz gameplay view' },
        { src: triviaScreen4, caption: 'Live answer feedback and score progression' },
        { src: triviaScreen5, caption: 'Category filtering and management' },
      ],
    },
  },
  {
    id: 'fyurr',
    number: '03',
    title: 'Fyurr',
    subtitle: 'Live Music Venue & Artist Booking Platform',
    category: 'Full Stack',
    year: '2024',
    featured: true,
    repoSlug: 'GarlandIL/Fyurr',
    codeUrl: 'https://github.com/GarlandIL/Fyurr',
    summary:
      'Full-stack booking directory connecting live musical artists with local venues, featuring relational show scheduling, search discovery, and complete CRUD workflows.',
    highlights: [
      'Relational data modeling across Venues, Artists, and scheduled Shows.',
      'Multi-view discovery interface separating upcoming vs. past performances.',
      'End-to-end form validation and server-rendered template architecture in Python and Flask.',
    ],
    stack: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'HTML/CSS'],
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
    number: '04',
    title: 'Breakout Canvas Engine',
    subtitle: '60fps HTML5 Arcade Simulation',
    category: 'Frontend',
    year: '2023',
    featured: false,
    repoSlug: 'GarlandIL/breakout-game',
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
    id: 'coffee-shop',
    number: '05',
    title: 'Coffee Shop Storefront',
    subtitle: 'Responsive E-Commerce Menu & Cart',
    category: 'Frontend',
    year: '2024',
    featured: false,
    repoSlug: 'GarlandIL/Project-Coffee-Shop',
    codeUrl: 'https://github.com/GarlandIL/Project-Coffee-Shop',
    summary:
      'Interactive storefront experience built with semantic HTML, modular CSS, and vanilla JavaScript, featuring drink customization, dynamic cart state, and responsive layouts.',
    highlights: [
      'Client-side cart state updates with live line-item totals and quantity controls.',
      'Mobile-first CSS Grid menu layout with clean visual hierarchy.',
    ],
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    media: {
      type: 'blueprint',
      route: '/menu -> /customize -> /cart',
      modules: ['MenuCatalog', 'DrinkCustomizer', 'CartDrawer', 'OrderSummary'],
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
    repoSlug: 'GarlandIL/genetic-algorithm-optimized-energy-utilization-system',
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
