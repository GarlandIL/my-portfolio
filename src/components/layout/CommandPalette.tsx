import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCopy,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiSearch,
  FiX,
} from 'react-icons/fi';
import { NAV_SECTIONS } from '../../data/navigation';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import type { Project, SectionId } from '../../types/portfolio';

interface CommandItem {
  id: string;
  group: 'Sections' | 'Actions' | 'Links' | 'Projects';
  label: string;
  meta: string;
  icon: ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: SectionId) => void;
  onCopyEmail: () => void;
  onSelectProject: (project: Project) => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onCopyEmail,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navigationItems: CommandItem[] = NAV_SECTIONS.map((s) => ({
      id: `nav-${s.id}`,
      group: 'Sections',
      label: `Jump to ${s.label}`,
      meta: s.index,
      icon: <FiArrowRight className="w-4 h-4" />,
      action: () => onNavigate(s.id),
    }));

    const quickActions: CommandItem[] = [
      {
        id: 'copy-email',
        group: 'Actions',
        label: `Copy email (${PROFILE.email})`,
        meta: 'Clipboard',
        icon: <FiCopy className="w-4 h-4" />,
        action: () => onCopyEmail(),
      },
      {
        id: 'open-resume',
        group: 'Links',
        label: 'Open Resume (Google Drive)',
        meta: 'External',
        icon: <FiFileText className="w-4 h-4" />,
        action: () => window.open(PROFILE.resume, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-github',
        group: 'Links',
        label: 'Open GitHub (@GarlandIL)',
        meta: 'External',
        icon: <FiGithub className="w-4 h-4" />,
        action: () => window.open(PROFILE.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'open-linkedin',
        group: 'Links',
        label: 'Open LinkedIn Profile',
        meta: 'External',
        icon: <FiLinkedin className="w-4 h-4" />,
        action: () => window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      label: project.title,
      meta: `${project.category} · ${project.year}`,
      icon: <FiArrowUpRight className="w-4 h-4" />,
      action: () => onSelectProject(project),
    }));

    const all = [...navigationItems, ...quickActions, ...projectItems];
    if (!query.trim()) return all;

    const normalized = query.toLowerCase();
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(normalized) ||
        item.group.toLowerCase().includes(normalized) ||
        item.meta.toLowerCase().includes(normalized)
    );
  }, [query, onNavigate, onCopyEmail, onSelectProject]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelectedIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setSelectedIndex((prev) => (items.length ? (prev + 1) % items.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setSelectedIndex((prev) =>
          items.length ? (prev - 1 + items.length) % items.length : 0
        );
      } else if (event.key === 'Enter' && items[selectedIndex]) {
        event.preventDefault();
        items[selectedIndex].action();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, items, selectedIndex, onClose]);

  const grouped = useMemo(() => {
    const map = new Map<string, Array<CommandItem & { flatIndex: number }>>();
    items.forEach((item, flatIndex) => {
      const existing = map.get(item.group) ?? [];
      existing.push({ ...item, flatIndex });
      map.set(item.group, existing);
    });
    return Array.from(map.entries());
  }, [items]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-ink/45 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-xl rounded-xl bg-surface border border-hairline shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-hairline">
              <FiSearch className="w-4 h-4 text-subtle shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Type a command, section, or project..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-subtle outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded text-subtle hover:text-ink transition-colors"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[52vh] overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <div className="py-10 text-center text-sm text-muted">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                grouped.map(([groupName, groupItems]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-subtle">
                      {groupName}
                    </div>
                    <div className="space-y-0.5">
                      {groupItems.map((item) => {
                        const isSelected = item.flatIndex === selectedIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setSelectedIndex(item.flatIndex)}
                            onClick={() => {
                              item.action();
                              onClose();
                            }}
                            className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-sm transition-colors ${
                              isSelected
                                ? 'bg-ink text-paper'
                                : 'text-ink hover:bg-well/70'
                            }`}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <span
                                className={
                                  isSelected ? 'text-accent' : 'text-muted'
                                }
                              >
                                {item.icon}
                              </span>
                              <span className="truncate font-medium">
                                {item.label}
                              </span>
                            </span>
                            <span
                              className={`font-mono text-[11px] shrink-0 ${
                                isSelected ? 'text-paper/65' : 'text-subtle'
                              }`}
                            >
                              {item.meta}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-hairline bg-paper/60 flex items-center justify-between font-mono text-[11px] text-subtle">
              <div className="flex items-center gap-3">
                <span>Arrows: Navigate</span>
                <span>Enter: Select</span>
                <span>Esc: Close</span>
              </div>
              <span>{PROFILE.name}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
