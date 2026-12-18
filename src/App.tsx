import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CraftSection } from './components/craft/CraftSection';
import { CommandPalette } from './components/layout/CommandPalette';
import { FloatingDock } from './components/layout/FloatingDock';
import { Footer } from './components/layout/Footer';
import { TopLedger } from './components/layout/TopLedger';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { Contact } from './components/sections/Contact';
import { Hero } from './components/sections/Hero';
import { NAV_SECTIONS } from './data/navigation';
import { PROFILE } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { useClipboard } from './hooks/useClipboard';
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut';
import { useToast } from './hooks/useToast';
import type { Project, ProjectFilter, SectionId } from './types/portfolio';

const SECTION_IDS: readonly SectionId[] = NAV_SECTIONS.map((section) => section.id);

export function App() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');

  const activeSection = useActiveSection(SECTION_IDS);
  const { copied: emailCopied, copy: copyToClipboard } = useClipboard();
  const { message: toastMessage, showToast } = useToast();

  const toggleCommandPalette = useCallback(() => {
    setIsCommandOpen((prev) => !prev);
  }, []);

  useKeyboardShortcut({
    key: 'k',
    metaOrCtrl: true,
    onTrigger: toggleCommandPalette,
  });

  const handleNavigate = useCallback((sectionId: SectionId) => {
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectProject = useCallback(
    (project: Project) => {
      const scrollToCard = () => {
        const el = document.getElementById(`project-${project.id}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          handleNavigate('work');
        }
      };

      // Reset project filter if the selected project is currently hidden
      if (projectFilter !== 'All' && project.category !== projectFilter) {
        setProjectFilter('All');
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(scrollToCard);
        });
        return;
      }

      scrollToCard();
    },
    [handleNavigate, projectFilter]
  );

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyToClipboard(PROFILE.email);
    if (ok) {
      showToast(`Copied ${PROFILE.email}`);
    } else {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, [copyToClipboard, showToast]);

  return (
    <div className="min-h-screen bg-paper text-ink relative">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 paper-grain"
      />

      <div className="relative z-10">
        <TopLedger onOpenCommand={() => setIsCommandOpen(true)} />

        <main>
          <Hero
            onNavigate={handleNavigate}
            onCopyEmail={() => void handleCopyEmail()}
            emailCopied={emailCopied}
          />
          <ProjectsSection
            activeFilter={projectFilter}
            onChangeFilter={setProjectFilter}
          />
          <CraftSection onOpenCommand={() => setIsCommandOpen(true)} />
          <Contact
            onCopyEmail={() => void handleCopyEmail()}
            emailCopied={emailCopied}
          />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenCommand={() => setIsCommandOpen(true)}
        />
      </div>

      <FloatingDock
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCommand={() => setIsCommandOpen(true)}
      />

      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onNavigate={handleNavigate}
        onCopyEmail={() => void handleCopyEmail()}
        onSelectProject={handleSelectProject}
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed top-16 right-5 z-50 px-3.5 py-2 rounded-lg bg-ink text-paper font-mono text-xs shadow-dock border border-white/10"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
