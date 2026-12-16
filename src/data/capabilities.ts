import type { Capability, ColorTokenPair, MotionPreset } from '../types/portfolio';

export const CAPABILITIES: readonly Capability[] = [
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

export const MOTION_PRESETS: readonly MotionPreset[] = [
  {
    id: 'snappy',
    label: 'Snappy',
    note: 'Default UI controls & docks',
    transition: { type: 'spring', stiffness: 460, damping: 32, mass: 0.8 },
    code: 'spring({ stiffness: 460, damping: 32 })',
  },
  {
    id: 'editorial',
    label: 'Editorial',
    note: 'Measured page reveals',
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    code: 'cubic-bezier(0.22, 1, 0.36, 1) · 450ms',
  },
  {
    id: 'tactile',
    label: 'Bouncy',
    note: 'Playful micro-confirmations',
    transition: { type: 'spring', stiffness: 320, damping: 16, mass: 0.9 },
    code: 'spring({ stiffness: 320, damping: 16 })',
  },
  {
    id: 'reduced',
    label: 'Reduced',
    note: 'prefers-reduced-motion safe',
    transition: { duration: 0.01 },
    code: 'duration: 0ms (instant state swap)',
  },
];

export const TOKEN_PAIRS: readonly ColorTokenPair[] = [
  {
    id: 'ink-paper',
    label: 'Primary Text',
    fgName: 'ink',
    fg: '#141413',
    bgName: 'paper',
    bg: '#F4F1EA',
    sample: 'Headlines & primary interface copy',
  },
  {
    id: 'muted-paper',
    label: 'Body Copy',
    fgName: 'muted',
    fg: '#5A5750',
    bgName: 'paper',
    bg: '#F4F1EA',
    sample: 'Descriptions & secondary metadata',
  },
  {
    id: 'paper-ink',
    label: 'Inverted Dock',
    fgName: 'paper',
    fg: '#F4F1EA',
    bgName: 'ink',
    bg: '#141413',
    sample: 'Primary CTAs & floating navigation',
  },
  {
    id: 'surface-accent',
    label: 'Accent State',
    fgName: 'surface',
    fg: '#FAF8F4',
    bgName: 'accent',
    bg: '#D9381E',
    sample: 'Interactive hover & active emphasis',
  },
];
