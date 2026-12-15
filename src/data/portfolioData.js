import fyurr from '../assets/fyurr.png';
import breakout from '../assets/breakout.png';
import loadshedding from '../assets/loadshedding.png';
import task from '../assets/Task.png';
import task1 from '../assets/Task1.png';
import task2 from '../assets/Task2.png';
import task3 from '../assets/Task3.png';
import trivia from '../assets/trivia.png';
import trivia1 from '../assets/trivia1.png';
import trivia2 from '../assets/trivia2.png';
import trivia3 from '../assets/trivia3.png';
import trivia4 from '../assets/trivia4.png';

export const PROFILE = {
  name: 'Garland Leo',
  shortName: 'Garland',
  role: 'Frontend Engineer',
  location: 'Kaduna, Nigeria',
  timezone: 'Africa/Lagos',
  timezoneLabel: 'WAT',
  availability: 'Open to Frontend Roles',
  email: 'garlandleo200@gmail.com',
  phone: '+234 813 520 6900',
  phoneHref: 'tel:+2348135206900',
  github: 'https://github.com/GarlandIL',
  linkedin: 'https://www.linkedin.com/in/garland-leo-681112240/',
  resume:
    'https://drive.google.com/file/d/1ZTUFGP5vsGuh_rstspYZP_JdrKh3xDj_/view?usp=drive_link',
};

export const NAV_SECTIONS = [
  { id: 'overview', index: '01', label: 'Overview' },
  { id: 'work', index: '02', label: 'Work' },
  { id: 'craft', index: '03', label: 'Craft' },
  { id: 'contact', index: '04', label: 'Contact' },
];

export const PROJECTS = [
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
      'Dual-axis priority & completion filters that update card grids without layout jank.',
      'Color-coded status badges designed for quick scanning across dense task lists.',
    ],
    stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Angular Material'],
    images: [
      { src: task, caption: 'Dashboard grid with priority & status filters' },
      { src: task1, caption: 'Validated Create New Task modal dialog' },
      { src: task2, caption: 'Task state & detail management view' },
      { src: task3, caption: 'Filtered workflow states' },
    ],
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
    images: [
      { src: trivia, caption: 'Categorized question browser and search sidebar' },
      { src: trivia1, caption: 'Add new trivia question form' },
      { src: trivia2, caption: 'Interactive quiz gameplay view' },
      { src: trivia3, caption: 'Live answer feedback & score progression' },
      { src: trivia4, caption: 'Category filtering and management' },
    ],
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
      'End-to-end form validation and server-rendered template architecture in Python/Flask.',
    ],
    stack: ['Python', 'Flask', 'PostgreSQL', 'JavaScript', 'HTML/CSS'],
    images: [
      { src: fyurr, caption: 'Landing directory for discovering venues, artists, and shows' },
    ],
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
    images: [{ src: breakout, caption: 'Live HTML5 Canvas game state with brick grid and HUD' }],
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
    images: [],
    schematic: {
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
    codeUrl: 'https://github.com/GarlandIL/genetic-algorithm-optimized-energy-utilization-system',
    summary:
      'MATLAB optimization model applying genetic algorithms to schedule residential circuits across 24-hour solar generation curves, minimizing grid reliance during peak loads.',
    highlights: [
      'Multi-circuit load prioritization matrix visualized across a 24-hour duty heatmap.',
      'Balances fluctuating solar output against essential household circuits automatically.',
    ],
    stack: ['MATLAB', 'Genetic Algorithms', 'Data Visualization'],
    images: [
      {
        src: loadshedding,
        caption: '24-hour circuit load-shedding heatmap and solar power output curve',
      },
    ],
  },
];

export const CAPABILITIES = [
  {
    index: '01',
    title: 'UI Architecture',
    description:
      'Composable component APIs, strict typing, and predictable state models built to scale without turning brittle.',
    tools: ['React', 'TypeScript', 'Next.js', 'Angular', 'Semantic HTML'],
  },
  {
    index: '02',
    title: 'Styling & Motion',
    description:
      'Precision layouts, design tokens, and purposeful spring physics that make interfaces feel responsive rather than decorative.',
    tools: ['Tailwind CSS', 'CSS Grid & Flexbox', 'SASS', 'Framer Motion', 'Figma-to-Code'],
  },
  {
    index: '03',
    title: 'Backend Fluency',
    description:
      'Comfortable across the API boundary: modeling relational schemas, designing REST endpoints, and integrating real data.',
    tools: ['JavaScript (ES6+)', 'Node.js', 'Python', 'Flask', 'Django', 'PostgreSQL', 'MongoDB'],
  },
  {
    index: '04',
    title: 'Quality & Shipping',
    description:
      'Keyboard accessibility, automated test coverage, clean version control, and reliable production deployments.',
    tools: ['Git & GitHub', 'Jest', 'Web Accessibility (a11y)', 'Docker', 'Vite'],
  },
];
