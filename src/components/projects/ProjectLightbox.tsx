import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi';
import type { ProjectScreenshot } from '../../types/portfolio';

interface ProjectLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: readonly ProjectScreenshot[];
  title: string;
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
}

export function ProjectLightbox({
  isOpen,
  onClose,
  images,
  title,
  activeIndex,
  onChangeIndex,
}: ProjectLightboxProps) {
  const hasMultiple = images.length > 1;
  const safeIndex = Math.min(Math.max(activeIndex, 0), Math.max(images.length - 1, 0));
  const current = images[safeIndex];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        onChangeIndex((safeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        onChangeIndex((safeIndex - 1 + images.length) % images.length);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, hasMultiple, safeIndex, images.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-ink/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot viewer`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-5xl rounded-xl bg-surface border border-hairline shadow-2xl overflow-hidden"
          >
            <div className="px-4 sm:px-5 h-12 border-b border-hairline bg-paper flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-accent">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(images.length).padStart(2, '0')}
                </span>
                <span className="text-sm font-semibold text-ink truncate">{title}</span>
              </div>

              <div className="flex items-center gap-2">
                {hasMultiple && (
                  <div className="hidden sm:flex items-center gap-1 mr-1">
                    <button
                      type="button"
                      onClick={() =>
                        onChangeIndex((safeIndex - 1 + images.length) % images.length)
                      }
                      aria-label="Previous screenshot"
                      className="p-1.5 rounded-md border border-hairline bg-surface text-ink hover:border-ink transition-colors"
                    >
                      <FiChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeIndex((safeIndex + 1) % images.length)}
                      aria-label="Next screenshot"
                      className="p-1.5 rounded-md border border-hairline bg-surface text-ink hover:border-ink transition-colors"
                    >
                      <FiChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close screenshot viewer"
                  className="p-1.5 rounded-md border border-hairline bg-surface text-ink hover:bg-ink hover:text-paper transition-colors"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative bg-well/60 p-3 sm:p-6 flex items-center justify-center min-h-[45vh] max-h-[72vh]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  src={current.src}
                  alt={current.caption || `${title} screenshot ${safeIndex + 1}`}
                  className="max-w-full max-h-[65vh] w-auto h-auto object-contain rounded-lg border border-hairline bg-white shadow-editorial"
                />
              </AnimatePresence>

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((safeIndex - 1 + images.length) % images.length)
                    }
                    aria-label="Previous screenshot"
                    className="sm:hidden absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-ink/85 text-paper"
                  >
                    <FiChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((safeIndex + 1) % images.length)}
                    aria-label="Next screenshot"
                    className="sm:hidden absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-ink/85 text-paper"
                  >
                    <FiChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            <div className="px-4 sm:px-5 py-3 border-t border-hairline bg-paper flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-muted">
                {current.caption || `${title} (Screen ${safeIndex + 1})`}
              </p>

              {hasMultiple && (
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {images.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() => onChangeIndex(idx)}
                      className={`px-2.5 py-1 rounded font-mono text-[11px] border transition-colors ${
                        idx === safeIndex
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
