import { useState } from 'react';
import { PROJECTS } from '../../data/projects';
import type { Project } from '../../types/portfolio';
import { ArchiveProjectCard } from './ArchiveProjectCard';
import { FeaturedProjectRow } from './FeaturedProjectRow';
import { ProjectLightbox } from './ProjectLightbox';

interface LightboxState {
  isOpen: boolean;
  project: Project | null;
  index: number;
}

const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);
const OTHER_PROJECTS = PROJECTS.filter((project) => !project.featured);

export function ProjectsSection() {
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    project: null,
    index: 0,
  });

  const openLightbox = (project: Project, index = 0) => {
    if (project.media.type !== 'screenshots' || project.media.items.length === 0) {
      return;
    }
    setLightbox({ isOpen: true, project, index });
  };

  const lightboxImages =
    lightbox.project?.media.type === 'screenshots'
      ? lightbox.project.media.items
      : [];

  return (
    <section id="work" className="border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="mb-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-3">
            <span className="text-accent">02</span> / Selected Work
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.08]">
            Real products,{' '}
            <span className="font-serif italic font-normal">real code</span>
            <span className="text-accent">.</span>
          </h2>
        </div>

        <div>
          {FEATURED_PROJECTS.map((project) => (
            <FeaturedProjectRow
              key={project.id}
              project={project}
              onOpenLightbox={openLightbox}
            />
          ))}
        </div>

        {OTHER_PROJECTS.length > 0 && (
          <div className="pt-10 border-t border-hairline">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Other Projects
              </h3>
              <span className="font-mono text-[11px] text-subtle">
                {OTHER_PROJECTS.length}{' '}
                {OTHER_PROJECTS.length === 1 ? 'project' : 'projects'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {OTHER_PROJECTS.map((project) => (
                <ArchiveProjectCard
                  key={project.id}
                  project={project}
                  onOpenLightbox={openLightbox}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectLightbox
        isOpen={lightbox.isOpen}
        onClose={() => setLightbox((prev) => ({ ...prev, isOpen: false }))}
        images={lightboxImages}
        title={lightbox.project?.title ?? ''}
        activeIndex={lightbox.index}
        onChangeIndex={(nextIdx) =>
          setLightbox((prev) => ({ ...prev, index: nextIdx }))
        }
      />
    </section>
  );
}
