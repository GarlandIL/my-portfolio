import { CapabilitiesMatrix } from './CapabilitiesMatrix';
import { ContrastAuditCard } from './ContrastAuditCard';
import { MotionSandbox } from './MotionSandbox';

interface CraftSectionProps {
  onOpenCommand: () => void;
}

export function CraftSection({ onOpenCommand }: CraftSectionProps) {
  return (
    <section id="craft" className="border-b border-hairline">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="max-w-2xl mb-14">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-3">
            <span className="text-accent">03</span> / Craft &amp; Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-ink leading-[1.08]">
            How I engineer{' '}
            <span className="font-serif italic font-normal">interfaces</span>
            <span className="text-accent">.</span>
          </h2>
          <p className="mt-4 text-base text-muted leading-relaxed">
            Core disciplines, production tools, and interaction details I rely on to
            ship maintainable frontend systems.
          </p>
        </div>

        <CapabilitiesMatrix />

        <div className="mt-14 pt-8 border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle mb-1.5">
                <span className="text-accent">Under the Hood</span>
                <span>/</span>
                <span>Interactive Sandboxes</span>
              </div>
              <p className="text-sm text-muted">
                Test the motion physics and WCAG color contrast tokens behind this
                site. Changes apply only inside each preview card.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <MotionSandbox />
            <ContrastAuditCard onOpenCommand={onOpenCommand} />
          </div>
        </div>
      </div>
    </section>
  );
}
