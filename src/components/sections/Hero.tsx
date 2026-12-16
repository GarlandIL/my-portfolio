import { motion } from 'framer-motion';
import {
  FiArrowDown,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
} from 'react-icons/fi';
import headshot from '../../assets/profile/headshot.png';
import { PROFILE } from '../../data/profile';
import type { SectionId } from '../../types/portfolio';

interface HeroProps {
  onNavigate: (sectionId: SectionId) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function Hero({ onNavigate, onCopyEmail, emailCopied }: HeroProps) {
  return (
    <section id="overview" className="relative border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Editorial typography and clear frontend positioning */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted mb-7"
              >
                <span className="inline-block w-5 h-px bg-accent" />
                <span>Frontend Engineer · React · TypeScript · UI Craft</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06 }}
                className="text-[2.65rem] sm:text-[3.75rem] lg:text-[4.35rem] leading-[1.03] tracking-[-0.03em] font-semibold text-ink"
              >
                Building fast, tactile{' '}
                <span className="font-serif italic font-normal text-[1.08em] text-ink">
                  interfaces
                </span>{' '}
                with architectural clarity<span className="text-accent">.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14 }}
                className="mt-7 text-base sm:text-lg text-muted leading-relaxed max-w-xl"
              >
                I&apos;m <span className="text-ink font-medium">{PROFILE.name}</span>, a
                frontend engineer focused on component systems, predictable state
                architecture, and responsive web applications that feel effortless to
                use and clean to maintain.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2 }}
                className="mt-9 flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('work')}
                  className="inline-flex items-center gap-2.5 h-11 px-5 rounded-lg bg-ink text-paper text-sm font-medium hover:bg-accent transition-colors"
                >
                  <span>Selected Work</span>
                  <FiArrowDown className="w-4 h-4" />
                </button>

                <a
                  href={PROFILE.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-hairline bg-surface text-ink text-sm font-medium hover:border-ink transition-colors"
                >
                  <span>View Resume</span>
                  <FiArrowUpRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-lg border border-hairline bg-transparent text-muted hover:text-ink hover:border-ink/40 transition-colors font-mono text-xs"
                >
                  {emailCopied ? (
                    <>
                      <FiCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span className="text-emerald-800">Email copied</span>
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3.5 h-3.5" />
                      <span>{PROFILE.email}</span>
                    </>
                  )}
                </button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.28 }}
              className="mt-12 pt-7 border-t border-hairline grid grid-cols-2 sm:grid-cols-3 gap-6"
            >
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-subtle mb-1.5">
                  Core Stack
                </div>
                <div className="text-sm font-medium text-ink">
                  React, TypeScript, Angular, Tailwind
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-subtle mb-1.5">
                  Focus
                </div>
                <div className="text-sm font-medium text-ink">
                  UI Systems, Motion &amp; Full-Stack UX
                </div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-mono text-[10px] uppercase tracking-widest text-subtle mb-1.5">
                  Profiles
                </div>
                <div className="flex items-center gap-4 text-sm font-medium text-ink">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                  >
                    <FiGithub className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                  >
                    <FiLinkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right column: Editorial Print Specimen Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-5 lg:pl-4"
          >
            <figure className="group bg-surface border border-hairline rounded-xl p-3 shadow-editorial max-w-md mx-auto lg:max-w-none">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-well border border-hairline/70">
                <img
                  src={headshot}
                  alt={`Portrait of ${PROFILE.name}`}
                  loading="eager"
                  className="w-full h-full object-cover object-top grayscale-[82%] contrast-[1.06] sepia-[12%] brightness-[0.98] group-hover:grayscale-0 group-hover:sepia-0 group-hover:contrast-[1.02] group-hover:scale-[1.02] transition-all duration-700 ease-out"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ink/10 rounded-lg"
                />
              </div>

              <figcaption className="mt-3 px-1 flex items-center justify-between gap-2 font-mono text-[11px] text-subtle">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span>FIG. 01 / GARLAND LEO</span>
                </span>
                <span>KADUNA · REMOTE</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
