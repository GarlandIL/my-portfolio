import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiGithub, FiLock, FiMaximize2 } from 'react-icons/fi';
import type { Project } from '../../types/portfolio';

interface FeaturedProjectRowProps {
  project: Project;
  onOpenLightbox: (project: Project, index: number) => void;
}

export function FeaturedProjectRow({
  project,
  onOpenLightbox,
}: FeaturedProjectRowProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const screenshots = project.media.type === 'screenshots' ? project.media.items : [];
  const currentImage = screenshots[frameIndex] ?? screenshots[0];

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
        {currentImage && (
          <div className="rounded-xl border border-hairline bg-surface shadow-editorial overflow-hidden">
            <div className="px-3.5 h-10 bg-well/70 border-b border-hairline flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-hairline border border-subtle/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-hairline border border-subtle/30" />
                <span className="w-2.5 h-2.5 rounded-full bg-hairline border border-subtle/30" />
              </div>

              <div className="font-mono text-[11px] text-subtle truncate">
                {project.browserLabel}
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

            <div className="px-4 py-3 border-t border-hairline bg-paper/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <p className="text-xs text-muted truncate">{currentImage.caption}</p>

              {screenshots.length > 1 && (
                <div
                  className="flex items-center gap-1 shrink-0"
                  role="tablist"
                  aria-label={`${project.title} screens`}
                >
                  {screenshots.map((img, idx) => (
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
        )}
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

          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((item) => (
              <li
                key={item}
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

        <div className="mt-7 pt-5 border-t border-hairline flex flex-wrap items-center gap-3">
          {project.codeUrl && !project.isPrivateRepo ? (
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
          ) : (
            <span
              aria-disabled="true"
              title="Source code is kept private for client confidentiality"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-hairline bg-well/70 text-muted text-xs sm:text-sm font-medium cursor-not-allowed select-none"
            >
              <FiLock className="w-3.5 h-3.5 text-subtle" />
              <span>Private Repository</span>
            </span>
          )}

          {screenshots.length > 1 && (
            <button
              type="button"
              onClick={() => onOpenLightbox(project, frameIndex)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-hairline bg-surface text-xs sm:text-sm font-medium text-ink hover:border-ink transition-colors"
            >
              <span>All {screenshots.length} Screens</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
