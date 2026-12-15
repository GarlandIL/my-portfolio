import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TopLedger from './components/TopLedger';
import FloatingDock from './components/FloatingDock';
import CommandPalette from './components/CommandPalette';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { NAV_SECTIONS, PROFILE } from './data/portfolioData';

function App() {
  const [activeSection, setActiveSection] = useState('overview');
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__portfolioToastTimer);
    window.__portfolioToastTimer = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectProject = useCallback(
    (project) => {
      const el = document.getElementById(`project-${project.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        handleNavigate('work');
      }
    },
    [handleNavigate]
  );

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      showToast(`Copied ${PROFILE.email}`);
      window.setTimeout(() => setEmailCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }, [showToast]);

  // Global keyboard shortcut: Cmd/Ctrl+K for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track active section cleanly on scroll
  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);

    const updateActive = () => {
      const scrollY = window.scrollY;
      const viewportMid = scrollY + window.innerHeight * 0.35;

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= viewportMid) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink relative">
      {/* Subtle archival paper texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 paper-grain"
      />

      <div className="relative z-10">
        <TopLedger onOpenCommand={() => setIsCommandOpen(true)} />

        <main>
          <Hero
            onNavigate={handleNavigate}
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
          />
          <Projects />
          <Skills onOpenCommand={() => setIsCommandOpen(true)} />
          <Contact
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
          />
        </main>

        <Footer
          onNavigate={handleNavigate}
          onOpenCommand={() => setIsCommandOpen(true)}
        />
      </div>

      {/* Floating bottom navigation dock */}
      <FloatingDock
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCommand={() => setIsCommandOpen(true)}
      />

      {/* ⌘K Command Palette */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onNavigate={handleNavigate}
        onCopyEmail={handleCopyEmail}
        onSelectProject={handleSelectProject}
      />

      {/* Subtle status toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            role="status"
            aria-live="polite"
            className="fixed top-16 right-5 z-50 px-3.5 py-2 rounded-lg bg-ink text-paper font-mono text-xs shadow-dock border border-white/10"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
