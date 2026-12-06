import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, BarChart2 } from 'lucide-react';
import { motion, useInView } from 'framer-motion';
import { ProjectItem } from '../data/projects';

interface ProjectRateGraphProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Editorial Low-to-High Project Progression Graph.
 * Plots projects sorted ascending by build scope & technical complexity rating (Low -> High).
 */
export const ProjectRateGraph: React.FC<ProjectRateGraphProps> = ({
  projects,
  onSelectProject,
}) => {
  const graphRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(graphRef, { once: true, amount: 0.2 });

  const sorted = useMemo(
    () => [...projects].sort((a, b) => a.rating - b.rating),
    [projects]
  );

  const [activeId, setActiveId] = useState<string>(
    sorted[sorted.length - 1]?.id || ''
  );

  const activeProject = useMemo(
    () => sorted.find((p) => p.id === activeId) || sorted[sorted.length - 1],
    [sorted, activeId]
  );

  if (sorted.length === 0) return null;

  // Build smooth SVG polyline coordinates across the ascending dataset
  const svgWidth = 1000;
  const svgHeight = 160;
  const stepX = sorted.length > 1 ? svgWidth / sorted.length : svgWidth;
  const points = sorted
    .map((p, idx) => {
      const x = idx * stepX + stepX / 2;
      const y = svgHeight - (p.rating / 100) * (svgHeight - 24) - 10;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div
      ref={graphRef}
      data-cursor="card"
      className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-5 sm:p-7 space-y-6"
    >
      {/* Graph Header & Interactive Readout */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)] font-medium">
            <BarChart2 className="w-3.5 h-3.5" />
            <span>Project Rate · Low to High</span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Sorted from foundational layouts to advanced browser cryptography, algorithms, and automation builds.
          </p>
        </div>

        {activeProject && (
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0.7, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center justify-between md:justify-end gap-4 px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] shrink-0"
          >
            <div className="min-w-0">
              <div className="font-heading font-semibold text-sm text-[var(--text-primary)] truncate">
                {activeProject.name}
              </div>
              <div className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                {activeProject.ratingTier} &middot; {activeProject.rating}/100
              </div>
            </div>
            <button
              type="button"
              onClick={() => onSelectProject(activeProject)}
              className="min-h-[36px] px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)] inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
            >
              <span>Inspect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Desktop / Tablet Vertical Ascending Column + Curve Chart */}
      <div className="hidden sm:block space-y-3">
        <div className="relative h-48 pt-6 pb-2 border-b border-[var(--border)]">
          {/* Subtle Horizontal Reference Gridlines (25%, 50%, 75%, 100%) */}
          <div aria-hidden="true" className="absolute inset-x-0 top-6 bottom-2 flex flex-col justify-between pointer-events-none">
            {[100, 75, 50, 25].map((tick) => (
              <div key={tick} className="w-full border-t border-dashed border-[var(--border)] flex justify-end">
                <span className="-mt-2.5 pr-1 font-mono text-[10px] text-[var(--text-muted)] bg-[var(--bg-surface)] tabular-nums">
                  {tick}
                </span>
              </div>
            ))}
          </div>

          {/* Ascending Trend Line SVG Overlay (aligned to column grid bounds) */}
          <div aria-hidden="true" className="absolute left-0 right-7 top-6 bottom-2 pointer-events-none z-10">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
            >
              <motion.polyline
                key={`line-${sorted.length}`}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.2"
                strokeLinejoin="round"
                strokeLinecap="round"
                opacity="0.55"
                points={points}
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>

          {/* Ascending Interactive Columns */}
          <div
            className="relative z-20 h-full grid gap-2 items-end pr-7"
            style={{
              gridTemplateColumns: `repeat(${sorted.length}, minmax(0, 1fr))`,
            }}
          >
            {sorted.map((project, idx) => {
              const isSelected = activeProject?.id === project.id;
              return (
                <button
                  key={`${project.id}-${sorted.length}`}
                  type="button"
                  onMouseEnter={() => setActiveId(project.id)}
                  onFocus={() => setActiveId(project.id)}
                  onClick={() => setActiveId(project.id)}
                  aria-label={`${project.name}: rate ${project.rating} out of 100 (${project.ratingTier})`}
                  className="group h-full flex flex-col items-center justify-end gap-1.5 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`font-mono text-[10px] tabular-nums transition-colors ${
                      isSelected
                        ? 'text-[var(--accent)] font-semibold'
                        : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {project.rating}
                  </span>
                  <motion.div
                    initial={false}
                    animate={
                      isInView
                        ? { scaleY: [0.06, 1] }
                        : { scaleY: 1 }
                    }
                    transition={{
                      duration: 0.52,
                      delay: idx * 0.032,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`w-full max-w-[34px] origin-bottom rounded-t-md transition-colors duration-200 border ${
                      isSelected
                        ? 'bg-[var(--accent)] border-[var(--accent)]'
                        : 'bg-[var(--bg-subtle)] border-[var(--border-strong)] group-hover:bg-[var(--accent-tint)] group-hover:border-[var(--accent)]'
                    }`}
                    style={{ height: `${Math.max(project.rating, 18)}%` }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Column Name Labels */}
        <div
          className="grid gap-2 pr-7 text-center"
          style={{
            gridTemplateColumns: `repeat(${sorted.length}, minmax(0, 1fr))`,
          }}
        >
          {sorted.map((project) => {
            const isSelected = activeProject?.id === project.id;
            return (
              <button
                key={`${project.id}-label`}
                type="button"
                onClick={() => setActiveId(project.id)}
                className={`text-[10.5px] font-mono truncate px-0.5 cursor-pointer transition-colors ${
                  isSelected
                    ? 'text-[var(--accent)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
                title={project.name}
              >
                {project.name}
              </button>
            );
          })}
        </div>

        {/* Axis Footnote */}
        <div className="pt-1 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
          <span>Low · Foundational</span>
          <span>Mid · Interactive Apps</span>
          <span>High · Cryptography, DSA &amp; Automation</span>
        </div>
      </div>

      {/* Mobile Clean Horizontal Ascending List (320px–639px) */}
      <div className="sm:hidden space-y-2.5">
        {sorted.map((project, idx) => {
          const isSelected = activeProject?.id === project.id;
          return (
            <button
              key={`${project.id}-mobile`}
              type="button"
              onClick={() => setActiveId(project.id)}
              className="w-full text-left space-y-1 cursor-pointer"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className={isSelected ? 'text-[var(--accent)] font-semibold' : 'text-[var(--text-primary)]'}>
                  {project.name}
                </span>
                <span className="text-[var(--text-muted)] tabular-nums">
                  {project.rating}/100
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden border border-[var(--border)]">
                <motion.div
                  initial={false}
                  animate={
                    isInView
                      ? { scaleX: [0.05, 1] }
                      : { scaleX: 1 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`h-full origin-left rounded-full transition-colors duration-200 ${
                    isSelected ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                  }`}
                  style={{ width: `${project.rating}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
