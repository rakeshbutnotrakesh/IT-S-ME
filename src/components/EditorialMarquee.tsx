import React from 'react';

const MARQUEE_ITEMS = [
  'Automation Tools',
  'Web Applications',
  'Browser Cryptography',
  'Algorithm Visualizers',
  'Interactive Games',
  'Workflow Systems',
];

export const EditorialMarquee: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="group border-b border-[var(--border)] bg-[var(--bg-surface)] py-3.5 overflow-hidden select-none"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 marquee-edge-mask overflow-hidden">
        <div className="animate-editorial-marquee items-center gap-6 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-6 font-mono text-xs tracking-[0.08em] text-[var(--text-muted)]"
            >
              <span className="transition-colors duration-200 group-hover:text-[var(--text-primary)]">
                {item}
              </span>
              <span className="text-[var(--accent)]">&middot;</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
