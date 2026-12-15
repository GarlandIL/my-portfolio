import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiCommand, FiEye, FiSliders } from 'react-icons/fi';
import { CAPABILITIES } from '../data/portfolioData';

const MOTION_PRESETS = [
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

const TOKEN_PAIRS = [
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

// Real W3C WCAG 2.1 relative luminance & contrast calculation
const hexToLuminance = (hex) => {
  const clean = hex.replace('#', '');
  const rgb = [0, 2, 4].map((offset) => {
    const channel = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.03928
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
};

const getContrastRatio = (fg, bg) => {
  const l1 = hexToLuminance(fg);
  const l2 = hexToLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
};

const Skills = ({ onOpenCommand }) => {
  const [presetId, setPresetId] = useState('snappy');
  const [expanded, setExpanded] = useState(false);
  const [pairId, setPairId] = useState(TOKEN_PAIRS[0].id);

  const activePreset =
    MOTION_PRESETS.find((p) => p.id === presetId) || MOTION_PRESETS[0];
  const activePair =
    TOKEN_PAIRS.find((p) => p.id === pairId) || TOKEN_PAIRS[0];

  const contrastRatio = getContrastRatio(activePair.fg, activePair.bg);
  const wcagGrade =
    contrastRatio >= 7 ? 'AAA' : contrastRatio >= 4.5 ? 'AA' : 'AA Large';

  return (
    <section id="craft" className="border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        {/* Section header */}
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-3">
            <span className="text-accent">03</span> / Craft &amp; Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.08]">
            How I engineer{' '}
            <span className="font-serif italic font-normal">interfaces</span>.
          </h2>
          <p className="mt-4 text-base text-muted leading-relaxed">
            No arbitrary percentage bars. Just the core disciplines, production tools,
            and interaction details I rely on to ship maintainable frontend systems.
          </p>
        </div>

        {/* 4-column Architectural Capabilities Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline bg-surface rounded-xl overflow-hidden shadow-editorial">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className="p-6 border-r border-b border-hairline flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-xs text-accent mb-4">{cap.index}</div>
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed">
                  {cap.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-hairline/80 flex flex-wrap gap-1.5">
                {cap.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-2 py-0.5 rounded bg-paper border border-hairline/80 font-mono text-[11px] text-ink/85"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Live Frontend Craft Mini-Lab: self-contained interactive proof of craft */}
        <div className="mt-14 pt-8 border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-1.5">
                <span className="text-accent">Under the Hood</span>
                <span>/</span>
                <span>Interactive Sandboxes</span>
              </div>
              <p className="text-sm text-muted">
                Test the motion physics and WCAG color contrast tokens behind this site. Changes apply only inside each preview card.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Interactive Motion & Layout State Tuner */}
            <div className="lg:col-span-7 rounded-xl border border-hairline bg-surface p-6 shadow-editorial flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                    <FiSliders className="w-3.5 h-3.5 text-accent" />
                    <span>Motion Sandbox · Preview Only</span>
                  </div>
                  <span className="font-mono text-[11px] text-subtle">
                    {activePreset.note}
                  </span>
                </div>

              {/* Preset selector */}
              <div className="flex flex-wrap gap-1.5 mb-5">
                {MOTION_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setPresetId(preset.id);
                      setExpanded((prev) => !prev);
                    }}
                    className={`px-3 py-1.5 rounded-md font-mono text-xs border transition-colors ${
                      presetId === preset.id
                        ? 'bg-ink text-paper border-ink'
                        : 'bg-paper text-muted border-hairline hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Live morphing stage */}
              <div className="rounded-lg border border-hairline bg-paper blueprint-dots p-5 min-h-[124px] flex items-center justify-center">
                <motion.button
                  type="button"
                  layout
                  transition={activePreset.transition}
                  onClick={() => setExpanded((prev) => !prev)}
                  className={`text-left bg-ink text-paper shadow-editorial border border-ink/20 overflow-hidden ${
                    expanded ? 'w-full max-w-sm rounded-xl p-4' : 'rounded-full px-4 py-2.5'
                  }`}
                >
                  <motion.div
                    layout="position"
                    className="flex items-center justify-between gap-3"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span>
                        {expanded ? 'Deployment Verified · Production' : 'Click to test spring state'}
                      </span>
                    </span>
                    <span className="font-mono text-[10px] text-paper/60">
                      {expanded ? 'Collapse' : 'Expand'}
                    </span>
                  </motion.div>

                  {expanded && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.18 }}
                      className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between font-mono text-[11px] text-paper/75"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                        <span>a11y · 60fps layout</span>
                      </span>
                      <span>{activePreset.label}</span>
                    </motion.div>
                  )}
                </motion.button>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-hairline flex items-center justify-between font-mono text-[11px] text-subtle">
              <span className="truncate">{activePreset.code}</span>
              <span className="shrink-0 ml-2">Framer Motion</span>
            </div>
          </div>

          {/* Live WCAG Contrast & Design Token Auditor */}
          <div className="lg:col-span-5 rounded-xl border border-hairline bg-surface p-6 shadow-editorial flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                  <FiEye className="w-3.5 h-3.5 text-accent" />
                  <span>Token Audit · Live WCAG Check</span>
                </div>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-700/20">
                  WCAG {wcagGrade}
                </span>
              </div>

              {/* Token pair selector */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {TOKEN_PAIRS.map((pair) => (
                  <button
                    key={pair.id}
                    type="button"
                    onClick={() => setPairId(pair.id)}
                    className={`px-2.5 py-1.5 rounded-md font-mono text-[11px] border transition-colors ${
                      pairId === pair.id
                        ? 'bg-ink text-paper border-ink'
                        : 'bg-paper text-muted border-hairline hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    {pair.label}
                  </button>
                ))}
              </div>

              {/* Live token swatch preview */}
              <div
                style={{ backgroundColor: activePair.bg, color: activePair.fg }}
                className="rounded-lg border border-hairline p-4 transition-colors duration-200"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-lg font-semibold tracking-tight">Aa</span>
                  <span className="font-mono text-sm font-medium tabular-nums">
                    {contrastRatio.toFixed(2)}:1
                  </span>
                </div>
                <p className="mt-1.5 text-xs opacity-90">{activePair.sample}</p>
                <div className="mt-3 pt-2.5 border-t border-current/15 flex items-center justify-between font-mono text-[10px] opacity-80">
                  <span>
                    {activePair.fgName} ({activePair.fg})
                  </span>
                  <span>
                    on {activePair.bgName} ({activePair.bg})
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-hairline flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-subtle">
                Keyboard-first · Focus-visible
              </span>
              <button
                type="button"
                onClick={onOpenCommand}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-hairline bg-paper text-ink hover:border-ink transition-colors font-mono text-[11px]"
              >
                <FiCommand className="w-3 h-3" />
                <span>Try ⌘K</span>
              </button>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
