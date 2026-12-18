import cardioAssessmentShap from '../assets/projects/cardiorisk/assessment-shap.png';
import cardioBenchmarkMatrix from '../assets/projects/cardiorisk/benchmark-matrix.png';
import cardioModelCurves from '../assets/projects/cardiorisk/model-curves.png';
import cardioVitalsStep from '../assets/projects/cardiorisk/vitals-step.png';
import folioArchiveDark from '../assets/projects/folio-trivia/archive-dark.png';
import folioArchiveLight from '../assets/projects/folio-trivia/archive-light.jpg';
import folioComposeStudio from '../assets/projects/folio-trivia/compose-studio.jpg';
import folioQuizEdition from '../assets/projects/folio-trivia/quiz-edition.png';
import persistaNpm from '../assets/projects/persista/npm-package.jpg';
import roastAuthLogin from '../assets/projects/roastcraft/auth-login.jpg';
import roastBaristaKds from '../assets/projects/roastcraft/barista-kds.png';
import roastHero from '../assets/projects/roastcraft/hero.jpg';
import roastMenu from '../assets/projects/roastcraft/menu.jpg';
import roastOrderBag from '../assets/projects/roastcraft/order-bag.jpg';
import roastOrderTracker from '../assets/projects/roastcraft/order-tracker.png';
import smartSeedsOverview from '../assets/projects/smart-seeds/overview.png';
import smartSeedsRbac from '../assets/projects/smart-seeds/rbac-access.png';
import smartSeedsSettings from '../assets/projects/smart-seeds/school-settings.png';
import stagebookArtists from '../assets/projects/stagebook/artists.jpg';
import stagebookBookShow from '../assets/projects/stagebook/book-show.png';
import stagebookHero from '../assets/projects/stagebook/hero.jpg';
import stagebookLiveShows from '../assets/projects/stagebook/live-shows.jpg';
import type { Project, ProjectFilter } from '../types/portfolio';

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  'All',
  'Full Stack',
  'Machine Learning',
  'Open Source',
];

export const PROJECTS: readonly Project[] = [
  {
    id: 'smart-seeds-reports',
    number: '01',
    title: 'Smart Seeds Report Cards',
    category: 'Full Stack',
    year: '2026',
    featured: true,
    browserLabel: 'Private Client Deployment · Smart Seeds Schools',
    isPrivateRepo: true,
    summary:
      'School report card system built with React and Firebase. Head Teachers assign classes, review drafts, add remarks, and approve final reports, while Class Teachers sign in to enter results strictly for their assigned classes.',
    highlights: [
      'Firebase authentication and role-based permissions separating Head Teacher access from Class Teacher scoped views.',
      'Draft-to-approval review flow that locks approved reports against further edits, backed by cloud sync and restore.',
      'Per-term academic session isolation, custom school branding and signature uploads, and batch Word exports across Early Years and Primary classes.',
    ],
    stack: ['React', 'TypeScript', 'Firebase Auth', 'Firestore', 'Tailwind CSS'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: smartSeedsOverview,
          caption: 'Head Teacher overview with live cloud sync, approval counts, and pending drafts',
        },
        {
          src: smartSeedsRbac,
          caption: 'Staff Roles and Class Access panel with Firebase logins, password resets, and class assignments',
        },
        {
          src: smartSeedsSettings,
          caption: 'School identity, term calendar isolation, logo and signature uploads, and Word export settings',
        },
      ],
    },
  },
  {
    id: 'cardiorisk',
    number: '02',
    title: 'CardioRisk',
    category: 'Machine Learning',
    year: '2026',
    featured: true,
    browserLabel: 'github.com/GarlandIL/CardioRisk',
    codeUrl: 'https://github.com/GarlandIL/CardioRisk',
    summary:
      'Interactive cardiovascular risk simulator built with React, TypeScript, and Recharts, backed by a FastAPI, scikit-learn, and SHAP inference service trained on the UCI Cleveland Heart Disease dataset.',
    highlights: [
      'Debounced live prediction hook with AbortController cancellation, synchronized sliders and numeric inputs, scenario pinning, URL sharing, and print styles.',
      'Leak-free scikit-learn ColumnTransformer pipeline benchmarking 5 classifiers via 5-fold stratified CV (Test ROC-AUC 0.959, Brier 0.085) with Platt calibration and per-patient SHAP attribution.',
      'FastAPI and Pydantic v2 REST API with strict clinical schemas, interactive ROC and reliability curves, Docker Compose, and pytest/Vitest CI.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'scikit-learn', 'SHAP', 'Recharts'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: cardioAssessmentShap,
          caption: 'Live calibrated risk output (2.1% Low Risk) with per-patient SHAP feature attribution bars',
        },
        {
          src: cardioModelCurves,
          caption: 'Platt-scaled Logistic Regression diagnostics with ROC curve (0.959 AUC) and calibration reliability plot',
        },
        {
          src: cardioBenchmarkMatrix,
          caption: 'Test-set confusion matrix (N=61), global Mean |SHAP| importance, and 5-model benchmark table',
        },
        {
          src: cardioVitalsStep,
          caption: 'Multi-step clinical intake wizard with synchronized sliders, ECG toggles, and live progress',
        },
      ],
    },
  },
  {
    id: 'stagebook',
    number: '03',
    title: 'StageBook',
    category: 'Full Stack',
    year: '2026',
    featured: true,
    browserLabel: 'github.com/GarlandIL/Fyurr',
    codeUrl: 'https://github.com/GarlandIL/Fyurr',
    summary:
      'Live music discovery and show booking application built with Next.js 15, TypeScript, and TanStack Query v5, backed by a Flask 3, SQLAlchemy 2, and PostgreSQL API with conflict-aware scheduling.',
    highlights: [
      'Double-booking conflict detection on POST /api/v1/shows checking both artist and venue schedules and returning 409 Conflict with colliding show details.',
      'Modular Flask 3 REST API with Blueprints, Pydantic v2 validation, Alembic migrations, JWT ownership authorization, and joinedload queries to avoid N+1 round trips.',
      'Next.js App Router frontend with debounced URL-synced filters, React Hook Form and Zod validation, one-click demo login, Docker Compose, and pytest/Vitest CI.',
    ],
    stack: ['Next.js 15', 'TypeScript', 'TanStack Query', 'Flask 3', 'PostgreSQL', 'Docker'],
    media: {
      type: 'screenshots',
      items: [
        {
          src: stagebookHero,
          caption: 'Live music discovery landing with city filter tabs and upcoming shows',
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
          caption: 'Live Shows schedule with Upcoming, Past, and All tabs, search filtering, and owner cancellations',
        },
      ],
    },
  },
  {
    id: 'persista',
    number: '04',
    title: 'Persista',
    category: 'Open Source',
    year: '2026',
    featured: false,
    browserLabel: 'npmjs.com/package/persista',
    codeUrl: 'https://github.com/GarlandIL/persista',
    liveUrl: 'https://GarlandIL.github.io/persista/playground.html',
    liveLabel: 'Playground',
    summary:
      'Published npm library wrapping localStorage with Web Crypto API (PBKDF2 and 256-bit AES-GCM) encryption, TTL expiration, type-preserving serialization, event subscriptions, and quota monitoring.',
    highlights: [
      'Ships Rollup ESM/CJS/UMD bundles and TypeScript declarations with zero runtime dependencies.',
      'Verified with 5 Jest test suites covering AES-GCM encryption, expiration events, storage usage, and input validation.',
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
    id: 'roastcraft-reserve',
    number: '05',
    title: 'RoastCraft Reserve',
    category: 'Full Stack',
    year: '2026',
    featured: false,
    browserLabel: 'github.com/GarlandIL/Project-Coffee-Shop',
    codeUrl: 'https://github.com/GarlandIL/Project-Coffee-Shop',
    summary:
      'Specialty coffee storefront and live Barista KDS built with Next.js 15, TypeScript, TanStack Query, and FastAPI, with PBKDF2-SHA256 auth, scoped JWT roles (Customer, Barista, Manager), optional Auth0 SSO, and Docker Compose.',
    highlights: [
      'URL-synced storefront with Cmd+K search, live pour-ratio brew sheets, Order Bag checkout, and auto-polling ticket tracking.',
      'Behind-the-bar KDS queue with elapsed timers, collapsible recipes, Zod-validated Menu Studio CRUD, and pytest/Vitest CI.',
    ],
    stack: ['Next.js 15', 'TypeScript', 'FastAPI', 'JWT', 'Docker'],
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
          caption: 'Role-based sign-in portal routing Barista and Manager accounts directly to Bar Operations',
        },
      ],
    },
  },
  {
    id: 'folio-trivia',
    number: '06',
    title: 'Folio Trivia',
    category: 'Full Stack',
    year: '2026',
    featured: false,
    browserLabel: 'github.com/GarlandIL/Trivia',
    codeUrl: 'https://github.com/GarlandIL/Trivia',
    summary:
      'Trivia archive, live-preview question authoring studio, and keyboard-driven quiz app pairing a dark/light React UI with a Flask, SQLAlchemy, and PostgreSQL REST API tested with unittest.',
    highlights: [
      'Light and dark Question Archive with difficulty meters, Compose Studio preview, and interactive Quiz Edition.',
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
