import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiLayers, FiMaximize2 } from 'react-icons/fi';
import { PROJECTS } from '../data/portfolioData';
import ProjectGallery from './ProjectGallery';

const CATEGORIES = ['All', 'Frontend', 'Full Stack', 'Engineering'];

const FeaturedProjectRow = ({ project, onOpenLightbox }) => {
  const [frameIndex, setFrameIndex] = useState(0);
  const currentImage = project.images[frameIndex] || project.images[0];

  return (
    <motion.article
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45 }}
      className="pt-10 pb-12 border-t border-hairline grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start scroll-mt-10"
    >
      {/* Browser-framed screenshot showcase */}
      <div className="lg:col-span-7">
        <div className="rounded-xl border border-hairline bg-surface shadow-editorial overflow-hidden">
          {/* Crisp minimal browser chrome */}
          <div className="px-3.5 h-10 bg-well/70 border-b border-hairline flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-hairline border border-subtle/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-hairline border border-subtle/30" />
              <span className="w-2.5 h-2.5 rounded-full bg-hairline border border-subtle/30" />
            </div>

            <div className="font-mono text-[11px] text-subtle truncate">
              github.com/{project.repoSlug}
            </div>

            <button
              type="button"
              onClick={() => onOpenLightbox(project, frameIndex)}
              aria-label={`Expand ${project.title} screenshots`}
              className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted hover:text-accent transition-colors"
            >
              <FiMaximize2 className="w-3 h-3" />
              <span className="hidden sm:inline">Expand</span>
            </button>
          </div>

          {/* Main legible screen preview */}
          <button
            type="button"
            onClick={() => onOpenLightbox(project, frameIndex)}
            className="group relative block w-full aspect-[16/10] bg-white overflow-hidden text-left focus-visible:outline-none"
          >
            <img
              src={currentImage.src}
              alt={currentImage.caption || project.title}
              loading="lazy"
              className="w-full h-full object-cover object-top group-hover:scale-[1.015] transition-transform duration-500 ease-out"
            />
            <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-ink/85 text-paper font-mono text-[11px] opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5">
              <FiMaximize2 className="w-3 h-3" />
              <span>Inspect full view</span>
            </span>
          </button>

          {/* Inline screen switcher & caption */}
          <div className="px-4 py-3 border-t border-hairline bg-paper/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <p className="text-xs text-muted truncate">
              {currentImage.caption}
            </p>

            {project.images.length > 1 && (
              <div
                className="flex items-center gap-1 shrink-0"
                role="tablist"
                aria-label={`${project.title} screens`}
              >
                {project.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    role="tab"
                    aria-selected={idx === frameIndex}
                    onClick={() => setFrameIndex(idx)}
                    className={`px-2 py-0.5 rounded font-mono text-[11px] border transition-colors ${
                      idx === frameIndex
                        ? 'bg-ink text-paper border-ink'
                        : 'bg-surface text-muted border-hairline hover:border-ink/40'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Engineering case-study breakdown */}
      <div className="lg:col-span-5 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-subtle mb-3">
            <span className="inline-flex items-center gap-2">
              <span className="text-accent font-medium">{project.number}</span>
              <span>/</span>
              <span className="uppercase tracking-wider">{project.category}</span>
            </span>
            <span>{project.year}</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
            {project.title}
          </h3>
          <p className="font-serif italic text-lg text-muted mt-0.5">
            {project.subtitle}
          </p>

          <p className="mt-4 text-sm sm:text-[15px] text-muted leading-relaxed">
            {project.summary}
          </p>

          {/* Key frontend & engineering decisions */}
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-ink/90 leading-snug"
              >
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {/* Tech stack tags */}
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md border border-hairline bg-surface font-mono text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 pt-5 border-t border-hairline flex flex-wrap items-center gap-3">
          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-ink text-paper text-xs sm:text-sm font-medium hover:bg-accent transition-colors"
          >
            <FiGithub className="w-4 h-4" />
            <span>View Source Code</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {project.images.length > 1 && (
            <button
              type="button"
              onClick={() => onOpenLightbox(project, frameIndex)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-hairline bg-surface text-xs sm:text-sm font-medium text-ink hover:border-ink transition-colors"
            >
              <span>All {project.images.length} Screens</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
};

const ArchiveProjectCard = ({ project, onOpenLightbox }) => {
  const hasImage = project.images && project.images.length > 0;

  return (
    <motion.article
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="flex flex-col rounded-xl border border-hairline bg-surface overflow-hidden hover:border-ink/40 transition-colors scroll-mt-10"
    >
      {/* Visual preview or honest architectural blueprint schematic (no stock photos) */}
      {hasImage ? (
        <button
          type="button"
          onClick={() => onOpenLightbox(project, 0)}
          className="group relative aspect-[16/10] w-full bg-white border-b border-hairline overflow-hidden text-left"
        >
          <img
            src={project.images[0].src}
            alt={project.images[0].caption || project.title}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
          />
          <span className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-ink/80 text-paper opacity-0 group-hover:opacity-100 transition-opacity">
            <FiMaximize2 className="w-3.5 h-3.5" />
          </span>
        </button>
      ) : (
        <div className="aspect-[16/10] w-full border-b border-hairline bg-paper blueprint-dots p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-subtle">
            <span className="inline-flex items-center gap-1.5">
              <FiLayers className="w-3.5 h-3.5 text-accent" />
              <span>UI Architecture Map</span>
            </span>
            <span>{project.year}</span>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[11px] text-ink bg-surface border border-hairline rounded px-2.5 py-1.5 truncate">
              {project.schematic?.route}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {project.schematic?.modules.map((mod) => (
                <div
                  key={mod}
                  className="font-mono text-[10px] text-muted bg-surface/90 border border-hairline rounded px-2 py-1 truncate"
                >
                  &lt;{mod} /&gt;
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Card body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between font-mono text-[11px] text-subtle mb-2">
            <span>
              <span className="text-accent">{project.number}</span> · {project.category}
            </span>
            <span>{project.year}</span>
          </div>

          <h4 className="text-lg font-semibold tracking-tight text-ink">
            {project.title}
          </h4>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            {project.summary}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-hairline flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] px-2 py-0.5 rounded bg-well/80 text-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.codeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code on GitHub`}
            className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent transition-colors shrink-0"
          >
            <span>Code</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    project: null,
    index: 0,
  });

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const featured = filtered.filter((p) => p.featured);
  const archive = filtered.filter((p) => !p.featured);

  const openLightbox = (project, index = 0) => {
    if (!project.images || project.images.length === 0) return;
    setLightbox({ isOpen: true, project, index });
  };

  return (
    <section id="work" className="border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        {/* Section header + Filter bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-3">
              <span className="text-accent">02</span> / Selected Work
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.08]">
              Real products,{' '}
              <span className="font-serif italic font-normal">real code</span>.
            </h2>
          </div>

          {/* Category filter pills */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-hairline bg-surface self-start md:self-auto"
            role="tablist"
            aria-label="Filter projects by discipline"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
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

        {/* Featured Case Studies */}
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

        {/* Secondary Archive Grid */}
        {archive.length > 0 && (
          <div className={featured.length > 0 ? 'pt-10 border-t border-hairline' : ''}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Engineering Archive &amp; Experiments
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

      {/* Keyboard-accessible fullscreen lightbox */}
      <ProjectGallery
        isOpen={lightbox.isOpen}
        onClose={() => setLightbox((prev) => ({ ...prev, isOpen: false }))}
        images={lightbox.project?.images || []}
        title={lightbox.project?.title || ''}
        activeIndex={lightbox.index}
        onChangeIndex={(nextIdx) =>
          setLightbox((prev) => ({ ...prev, index: nextIdx }))
        }
      />
    </section>
  );
};

export default Projects;
