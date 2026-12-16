import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiSliders } from 'react-icons/fi';
import { MOTION_PRESETS } from '../../data/capabilities';
import type { MotionPreset } from '../../types/portfolio';

export function MotionSandbox() {
  const [presetId, setPresetId] = useState<MotionPreset['id']>('snappy');
  const [expanded, setExpanded] = useState(false);

  const activePreset =
    MOTION_PRESETS.find((preset) => preset.id === presetId) ?? MOTION_PRESETS[0];

  return (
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
                  {expanded
                    ? 'Deployment Verified · Production'
                    : 'Click to test spring state'}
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
  );
}
