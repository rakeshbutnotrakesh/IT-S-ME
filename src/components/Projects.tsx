import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { projectsData, ProjectItem } from '../data/projects';
import { ProjectFilterGroup } from '../config/portfolioConfig';
import { ProjectPreview } from './ProjectPreview';
import { ProjectRateGraph } from './ProjectRateGraph';
import { TiltSpotlightCard } from './TiltSpotlightCard';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: ('All' | ProjectFilterGroup)[] = [
  'All',
  'Live Projects',
  'Games',
  'Portfolio Designs',
  'Experimental',
];

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [selectedGroup, setSelectedGroup] = useState<'All' | ProjectFilterGroup>('All');

  const filteredProjects = useMemo(() => {
    if (selectedGroup === 'All') return projectsData;
    return projectsData.filter((p) => p.filterGroup === selectedGroup);
  }, [selectedGroup]);

  return (
    <section
      id="projects"
      className="py-20 sm:py-24 border-b border-[var(--border)] scroll-mt-20"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="font-mono text-xs tracking-[0.12em] uppercase text-[var(--accent)] font-medium">
              02 / SELECTED WORK
            </div>
            <h2 className="heading-section font-bold text-[var(--text-primary)]">
              Things I&apos;ve been building.
            </h2>
          </div>

          {/* Clean Category Filter Segmented Bar with Sliding Indicator */}
          <div
            className="flex items-center gap-1 p-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedGroup === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(tab)}
                  className={`relative min-h-[38px] px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--accent-fg)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-md bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Complexity & Rate Graph (Low -> High) */}
        <ProjectRateGraph
          projects={filteredProjects}
          onSelectProject={onSelectProject}
        />

        {/* Editorial Project Grid with Smooth Layout Transitions & 3D Tilt Spotlight */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.32,
                  delay: Math.min(index, 3) * 0.035,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-full"
              >
                <TiltSpotlightCard className="h-full overflow-hidden">
                  <article className="h-full flex flex-col">
                    {/* Editorial Visual Preview */}
                    <div className="aspect-[16/10] border-b border-[var(--border)] overflow-hidden">
                      <div className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]">
                        <ProjectPreview project={project} />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
                          <span className="tabular-nums truncate">
                            {project.indexNumber} &middot; {project.category}
                          </span>
                          <span
                            className={
                              project.status === 'Live'
                                ? 'text-[var(--accent)] font-medium shrink-0'
                                : 'text-[var(--text-muted)] shrink-0'
                            }
                          >
                            {project.status}
                          </span>
                        </div>

                        <h3 className="font-heading font-bold text-xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-150">
                          {project.name}
                        </h3>

                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {project.description}
                        </p>

                        <div className="pt-1 font-mono text-xs text-[var(--text-muted)]">
                          {project.techStack.join(' · ')}
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="min-h-[44px] px-1 -ml-1 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                        >
                          <span>Project Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.name} live site`}
                            className="min-h-[44px] px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          >
                            <span>Live Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            Local / Docker
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </TiltSpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
