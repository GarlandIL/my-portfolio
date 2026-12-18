import folioArchiveDark from '../assets/projects/folio-trivia/archive-dark.png';
import folioArchiveLight from '../assets/projects/folio-trivia/archive-light.jpg';
import folioComposeStudio from '../assets/projects/folio-trivia/compose-studio.jpg';
import folioQuizEdition from '../assets/projects/folio-trivia/quiz-edition.png';
import persistaNpm from '../assets/projects/persista/npm-package.jpg';
import stagebookArtists from '../assets/projects/stagebook/artists.jpg';
import stagebookBookShow from '../assets/projects/stagebook/book-show.png';
import stagebookHero from '../assets/projects/stagebook/hero.jpg';
import stagebookLiveShows from '../assets/projects/stagebook/live-shows.jpg';
import roastAuthLogin from '../assets/projects/roastcraft/auth-login.jpg';
import roastBaristaKds from '../assets/projects/roastcraft/barista-kds.png';
import roastHero from '../assets/projects/roastcraft/hero.jpg';
import roastMenu from '../assets/projects/roastcraft/menu.jpg';
import roastOrderBag from '../assets/projects/roastcraft/order-bag.jpg';
import roastOrderTracker from '../assets/projects/roastcraft/order-tracker.png';
import smartSeedsOverview from '../assets/projects/smart-seeds/overview.png';
import smartSeedsRbac from '../assets/projects/smart-seeds/rbac-access.png';
import smartSeedsSettings from '../assets/projects/smart-seeds/school-settings.png';
import taskScreen1 from '../assets/projects/task-manager/screen-1.png';
import taskScreen2 from '../assets/projects/task-manager/screen-2.png';
import taskScreen3 from '../assets/projects/task-manager/screen-3.png';
import taskScreen4 from '../assets/projects/task-manager/screen-4.png';
import type { Project, ProjectFilter } from '../types/portfolio';

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  'All',
  'Full Stack',
  'Frontend',
  'Open Source',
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
    id: 'roastcraft-reserve',
    number: '02',
    title: 'RoastCraft Reserve',
    subtitle: 'Full-Stack Specialty Coffee Storefront & Barista KDS',
    category: 'Full Stack',
    year: '2026',
    featured: true,
    browserLabel: 'github.com/GarlandIL/Project-Coffee-Shop',
    codeUrl: 'https://github.com/GarlandIL/Project-Coffee-Shop',
    summary:
      'Full-stack specialty coffee storefront and live bar operations platform built with Next.js 15, TypeScript, and FastAPI, uniting customer customization and real-time order tracking with a role-gated Barista Kitchen Display System and Manager recipe studio.',
    highlights: [
      'FastAPI, SQLAlchemy 2, and Pydantic v2 backend secured with PBKDF2-SHA256 password hashing, scoped JWT RBAC (Customer, Barista, Manager), and optional Auth0 RS256 JWKS SSO.',
      'Next.js App Router storefront with TanStack Query, URL-synced menu filters, Cmd+K command search, live pour-ratio brew sheets, multi-item checkout, and auto-polling RC-XXXX order tracking.',
      'Behind-the-bar KDS queue featuring elapsed-time counters, bottom-to-top ingredient ratios, optimistic ticket updates, Zod-validated Menu Studio CRUD, Docker Compose, and pytest/Vitest test suites.',
    ],
    stack: ['Next.js 15', 'TypeScript', 'TanStack Query', 'FastAPI', 'JWT RBAC', 'Docker'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: roastHero,
          caption: 'Dark-roast editorial storefront landing with extraction specs and order bag navigation',
        },
        {
          src: roastMenu,
          caption: 'Seasonal tasting menu with URL-synced category filters, Hot/Iced toggles, and live search',
        },
        {
          src: roastBaristaKds,
          caption: 'Live Espresso Bar KDS queue with elapsed timers, collapsible recipe drawers, and status controls',
        },
        {
          src: roastOrderTracker,
          caption: 'Auto-updating 4-stage customer order tracker synced live with barista ticket transitions',
        },
        {
          src: roastOrderBag,
          caption: 'Slide-over Order Bag checkout drawer with live modifiers, tax, and subtotal calculations',
        },
        {
          src: roastAuthLogin,
          caption: 'JWT RBAC sign-in portal routing Barista and Manager roles directly to Bar Operations',
        },
      ],
    },
  },
  {
    id: 'stagebook',
    number: '03',
    title: 'StageBook',
    subtitle: 'Live Music Venue & Artist Booking Platform',
    category: 'Full Stack',
    year: '2026',
    featured: true,
    browserLabel: 'github.com/GarlandIL/Fyurr',
    codeUrl: 'https://github.com/GarlandIL/Fyurr',
    summary:
      'Full-stack live music discovery and booking platform built with Next.js 15, TypeScript, TanStack Query v5, and a Flask 3 + SQLAlchemy 2 + PostgreSQL API featuring JWT ownership auth, URL-synced multi-facet search, and automatic double-booking conflict detection.',
    highlights: [
      'Conflict-aware scheduling endpoint (POST /api/v1/shows) verifying overlapping artist and venue calendars and returning structured 409 Conflict responses with colliding show details.',
      'Modular Flask 3 REST API with nested Blueprints, Pydantic v2 validation, Alembic migrations, Flask-JWT-Extended ownership checks, and joinedload queries eliminating N+1 round trips.',
      'Gallery-white Next.js App Router frontend with debounced URL-synced filters, React Hook Form + Zod validation, one-click demo login, Docker Compose, and pytest/Vitest CI.',
    ],
    stack: ['Next.js 15', 'TypeScript', 'TanStack Query', 'Flask 3', 'PostgreSQL', 'Docker'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: stagebookHero,
          caption: 'Gallery-white live music discovery landing with city filter tabs and upcoming shows',
        },
        {
          src: stagebookArtists,
          caption: 'URL-synced Artists directory with genre filters, keyword search, and Seeking Venues toggle',
        },
        {
          src: stagebookBookShow,
          caption: 'Conflict-aware show booking form with automatic artist and venue overlap protection',
        },
        {
          src: stagebookLiveShows,
          caption: 'Live Shows schedule with Upcoming/Past/All tabs, search filtering, and owner cancellations',
        },
      ],
    },
  },
  {
    id: 'persista',
    number: '04',
    title: 'Persista',
    subtitle: 'Open-Source Browser Storage Library on npm',
    category: 'Open Source',
    year: '2026',
    featured: false,
    browserLabel: 'npmjs.com/package/persista',
    codeUrl: 'https://github.com/GarlandIL/persista',
    liveUrl: 'https://GarlandIL.github.io/persista/playground.html',
    liveLabel: 'Playground',
    summary:
      'Published npm library wrapping localStorage with Web Crypto API (PBKDF2 + 256-bit AES-GCM) encryption, TTL expiration, type-preserving serialization (Date, Map, Set), event subscriptions, quota monitoring, and Jest test coverage.',
    highlights: [
      'Ships Rollup ESM/CJS/UMD bundles and TypeScript declarations (index.d.ts) with zero runtime dependencies.',
      'Verified with 5 Jest test suites covering AES-GCM crypto, expiration events, storage usage, and input validation.',
    ],
    stack: ['TypeScript', 'Web Crypto API', 'Rollup', 'Jest'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: persistaNpm,
          caption: 'Published persista package on npm with TypeScript declarations, zero dependencies, and weekly downloads',
        },
      ],
    },
  },
  {
    id: 'task-manager',
    number: '05',
    title: 'Task Manager',
    subtitle: 'Angular Material Productivity Workspace',
    category: 'Frontend',
    year: '2024',
    featured: false,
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
    id: 'folio-trivia',
    number: '06',
    title: 'Folio Trivia',
    subtitle: 'Full-Stack Editorial Trivia Studio & REST API',
    category: 'Full Stack',
    year: '2026',
    featured: false,
    browserLabel: 'github.com/GarlandIL/Trivia',
    codeUrl: 'https://github.com/GarlandIL/Trivia',
    summary:
      'Full-stack trivia archive, live-preview authoring studio, and keyboard-driven quiz platform pairing a custom dark/light editorial React UI with a Flask, SQLAlchemy, and PostgreSQL REST API tested with unittest.',
    highlights: [
      'Bespoke light/dark Question Archive with difficulty meters, Compose Studio preview, and interactive Quiz Edition.',
      'Paginated Flask REST API with PostgreSQL ILIKE search, category filters, structured 400/404/422 handlers, and unittest coverage.',
    ],
    stack: ['React', 'Python', 'Flask', 'PostgreSQL'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: folioArchiveDark,
          caption: 'Question Archive in dark mode with section filters, keyword search, and difficulty meters',
        },
        {
          src: folioQuizEdition,
          caption: 'Quiz Edition live session with progress tracking, answer verification, and keyboard shortcuts',
        },
        {
          src: folioComposeStudio,
          caption: 'Question Studio featuring difficulty calibration and a real-time archive card preview',
        },
        {
          src: folioArchiveLight,
          caption: 'Question Archive in editorial light mode with seamless theme switching',
        },
      ],
    },
  },
];
