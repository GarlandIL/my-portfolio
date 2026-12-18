import { useState } from 'react';
import { FiCommand, FiEye } from 'react-icons/fi';
import { TOKEN_PAIRS } from '../../data/capabilities';
import { getContrastRatio, getWcagGrade } from '../../utils/contrast';

interface ContrastAuditCardProps {
  onOpenCommand: () => void;
}

export function ContrastAuditCard({ onOpenCommand }: ContrastAuditCardProps) {
  const [pairId, setPairId] = useState<string>(TOKEN_PAIRS[0].id);

  const activePair =
    TOKEN_PAIRS.find((pair) => pair.id === pairId) ?? TOKEN_PAIRS[0];
  const contrastRatio = getContrastRatio(activePair.fg, activePair.bg);
  const wcagGrade = getWcagGrade(contrastRatio);

  return (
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
          <span>Ctrl+K</span>
        </button>
      </div>
    </div>
  );
}
