import { CAPABILITIES } from '../../data/capabilities';

export function CapabilitiesMatrix() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline bg-surface rounded-xl overflow-hidden shadow-editorial">
      {CAPABILITIES.map((cap) => (
        <div
          key={cap.index}
          className="p-6 border-r border-b border-hairline flex flex-col justify-between"
        >
          <div>
            <div className="font-mono text-xs text-accent mb-4">{cap.index}</div>
            <h3 className="text-lg font-semibold tracking-tight text-ink">
              {cap.title}
            </h3>
            <p className="mt-2.5 text-sm text-muted leading-relaxed">
              {cap.description}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-hairline/80 flex flex-wrap gap-1.5">
            {cap.tools.map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 rounded bg-paper border border-hairline/80 font-mono text-[11px] text-ink/85"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
