import { FiArrowUp } from 'react-icons/fi';
import { PROFILE } from '../../data/profile';
import type { SectionId } from '../../types/portfolio';

interface FooterProps {
  onNavigate: (sectionId: SectionId) => void;
  onOpenCommand: () => void;
}

export function Footer({ onNavigate, onOpenCommand }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="pb-24 sm:pb-28 pt-10 bg-paper">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-subtle">
        <div>
          © {year} {PROFILE.name}. Designed &amp; engineered with React, TypeScript, Tailwind &amp; Framer Motion.
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenCommand}
            className="hover:text-ink transition-colors"
          >
            Press Ctrl+K for commands
          </button>
          <span className="text-hairline">|</span>
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="inline-flex items-center gap-1 text-ink hover:text-accent transition-colors"
          >
            <span>Top</span>
            <FiArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
