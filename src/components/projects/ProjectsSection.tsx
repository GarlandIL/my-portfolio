import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECT_FILTERS, PROJECTS } from '../../data/projects';
import type { Project, ProjectFilter } from '../../types/portfolio';
import { ArchiveProjectCard } from './ArchiveProjectCard';
import { FeaturedProjectRow } from './FeaturedProjectRow';
import { ProjectLightbox } from './ProjectLightbox';

interface LightboxState {
  isOpen: boolean;
  project: Project | null;
  index: number;
}

interface ProjectsSectionProps {
  activeFilter: ProjectFilter;
  onChangeFilter: (filter: ProjectFilter) => void;
}

export function ProjectsSection({
  activeFilter,
  onChangeFilter,
}: ProjectsSectionProps) {
  const [lightbox, setLightbox] = useState<LightboxState>({
    isOpen: false,
    project: null,
    index: 0,
  });

  const filtered =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const featured = filtered.filter((project) => project.featured);
  const archive = filtered.filter((project) => !project.featured);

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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-3">
              <span className="text-accent">02</span> / Selected Work
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.08]">
              Real products,{' '}
              <span className="font-serif italic font-normal">real code</span>
              <span className="text-accent">.</span>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-hairline bg-surface self-start md:self-auto"
            role="tablist"
            aria-label="Filter projects by discipline"
          >
            {PROJECT_FILTERS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeFilter(category)}
                  className={`relative px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    isSelected ? 'text-paper' : 'text-muted hover:text-ink'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-ink"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {featured.length > 0 && (
          <div>
            {featured.map((project) => (
              <FeaturedProjectRow
                key={project.id}
                project={project}
                onOpenLightbox={openLightbox}
              />
            ))}
          </div>
        )}

        {archive.length > 0 && (
          <div className={featured.length > 0 ? 'pt-10 border-t border-hairline' : ''}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Other Projects
              </h3>
              <span className="font-mono text-[11px] text-subtle">
                {archive.length} {archive.length === 1 ? 'project' : 'projects'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {archive.map((project) => (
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
