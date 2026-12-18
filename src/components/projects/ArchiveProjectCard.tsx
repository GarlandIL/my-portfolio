import { motion } from 'framer-motion';
import { FiArrowUpRight, FiLayers, FiLock, FiMaximize2 } from 'react-icons/fi';
import type { Project } from '../../types/portfolio';

interface ArchiveProjectCardProps {
  project: Project;
  onOpenLightbox: (project: Project, index: number) => void;
}

export function ArchiveProjectCard({
  project,
  onOpenLightbox,
}: ArchiveProjectCardProps) {
  return (
    <motion.article
      id={`project-${project.id}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4 }}
      className="flex flex-col rounded-xl border border-hairline bg-surface overflow-hidden hover:border-ink/40 transition-colors scroll-mt-10"
    >
      {project.media.type === 'screenshots' && project.media.items[0] ? (
        <button
          type="button"
          onClick={() => onOpenLightbox(project, 0)}
          className="group relative aspect-[16/10] w-full bg-white border-b border-hairline overflow-hidden text-left"
        >
          <img
            src={project.media.items[0].src}
            alt={project.media.items[0].caption || project.title}
            loading="lazy"
            className="w-full h-full object-cover object-left-top group-hover:scale-[1.03] transition-transform duration-500"
          />
          <span className="absolute top-2.5 right-2.5 p-1.5 rounded-md bg-ink/80 text-paper opacity-0 group-hover:opacity-100 transition-opacity">
            <FiMaximize2 className="w-3.5 h-3.5" />
          </span>
          {project.media.items.length > 1 && (
            <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-ink/80 text-paper font-mono text-[10px]">
              {project.media.items.length} screens
            </span>
          )}
        </button>
      ) : project.media.type === 'blueprint' ? (
        <div className="aspect-[16/10] w-full border-b border-hairline bg-paper blueprint-dots p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-subtle">
            <span className="inline-flex items-center gap-1.5">
              <FiLayers className="w-3.5 h-3.5 text-accent" />
              <span>Package Architecture</span>
            </span>
            <span>{project.year}</span>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[11px] text-ink bg-surface border border-hairline rounded px-2.5 py-1.5 truncate">
              {project.media.route}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {project.media.modules.map((mod) => (
                <div
                  key={mod}
                  className="font-mono text-[10px] text-muted bg-surface/90 border border-hairline rounded px-2 py-1 truncate"
                >
                  {mod}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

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

          <div className="flex items-center gap-3 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} ${project.liveLabel ?? 'live demo'}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-ink transition-colors"
              >
                <span>{project.liveLabel ?? 'Live'}</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            {project.codeUrl && !project.isPrivateRepo ? (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                className="inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent transition-colors"
              >
                <span>Code</span>
                <FiArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="inline-flex items-center gap-1 text-xs font-mono text-subtle select-none"
              >
                <FiLock className="w-3 h-3" />
                <span>Private</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
