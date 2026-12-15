import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiCommand } from 'react-icons/fi';
import { PROFILE } from '../data/portfolioData';

const formatLocalTime = () => {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: PROFILE.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toTimeString().slice(0, 8);
  }
};

const TopLedger = ({ onOpenCommand }) => {
  const [time, setTime] = useState(formatLocalTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(formatLocalTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="w-full border-b border-hairline bg-paper/90">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        {/* Plain typographic identity (no company logo) */}
        <a
          href="#overview"
          className="flex items-baseline gap-2.5 text-ink hover:opacity-75 transition-opacity"
        >
          <span className="text-sm font-semibold tracking-tight">{PROFILE.name}</span>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-subtle">
            / {PROFILE.role}
          </span>
        </a>

        {/* Live local status & timezone clock */}
        <div className="hidden md:flex items-center gap-3 font-mono text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-50" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-700" />
            </span>
            <span>{PROFILE.availability}</span>
          </span>
          <span className="text-hairline">|</span>
          <span className="tabular-nums text-subtle">
            {PROFILE.location} · {time} {PROFILE.timezoneLabel}
          </span>
        </div>

        {/* Utility actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open command menu"
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-hairline bg-surface text-muted hover:border-ink/40 hover:text-ink transition-colors font-mono text-[11px]"
          >
            <FiCommand className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="text-[10px] px-1 py-0.5 rounded bg-well text-ink/80">⌘K</kbd>
          </button>

          <a
            href={PROFILE.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 h-8 px-3 rounded-md bg-ink text-paper text-xs font-medium hover:bg-accent transition-colors"
          >
            <span>Resume</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default TopLedger;
