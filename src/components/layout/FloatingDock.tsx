import { motion } from 'framer-motion';
import { FiCommand } from 'react-icons/fi';
import { NAV_SECTIONS } from '../../data/navigation';
import type { SectionId } from '../../types/portfolio';

interface FloatingDockProps {
  activeSection: SectionId;
  onNavigate: (sectionId: SectionId) => void;
  onOpenCommand: () => void;
}

export function FloatingDock({
  activeSection,
  onNavigate,
  onOpenCommand,
}: FloatingDockProps) {
  return (
    <nav
      aria-label="Primary section navigation"
      className="fixed bottom-4 sm:bottom-6 inset-x-0 z-40 flex justify-center px-3 pointer-events-none"
    >
      <div className="pointer-events-auto inline-flex items-center gap-0.5 sm:gap-1 p-1.5 rounded-full bg-ink/95 text-paper backdrop-blur-md shadow-dock border border-white/10">
        {NAV_SECTIONS.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate(section.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative px-3 sm:px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap ${
                isActive ? 'text-ink' : 'text-paper/70 hover:text-paper'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="floating-dock-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-paper"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                <span
                  className={`hidden sm:inline font-mono text-[10px] ${
                    isActive ? 'text-accent' : 'text-paper/45'
                  }`}
                >
                  {section.index}
                </span>
                <span>{section.label}</span>
              </span>
            </button>
          );
        })}

        <span className="w-px h-5 bg-white/15 mx-1" aria-hidden="true" />

        <button
          type="button"
          onClick={onOpenCommand}
          aria-label="Open command palette"
          title="Quick command menu (Ctrl+K)"
          className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-2 rounded-full text-paper/75 hover:text-paper hover:bg-white/10 transition-colors font-mono text-[11px]"
        >
          <FiCommand className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">K</span>
        </button>
      </div>
    </nav>
  );
}
