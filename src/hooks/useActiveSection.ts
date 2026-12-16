import { useEffect, useState } from 'react';
import type { SectionId } from '../types/portfolio';

export function useActiveSection(sectionIds: readonly SectionId[]): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(sectionIds[0]);

  useEffect(() => {
    const updateActive = () => {
      const viewportAnchor = window.scrollY + window.innerHeight * 0.35;
      let current: SectionId = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= viewportAnchor) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, [sectionIds]);

  return activeSection;
}
