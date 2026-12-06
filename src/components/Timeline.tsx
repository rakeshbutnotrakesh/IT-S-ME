import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { journeyMilestones } from '../data/journey';
import { ScrollReveal } from './ScrollReveal';

export const Timeline: React.FC = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeRatio, setActiveRatio] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 72%', 'end 75%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    setActiveRatio(latest);
  });

  const totalSteps = journeyMilestones.length;

  return (
    <section
      id="timeline"
      className="py-20 sm:py-24 border-b border-[var(--border)] scroll-mt-20"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-3">
            <div className="font-mono text-xs tracking-[0.12em] uppercase text-[var(--accent)] font-medium">
              04 / LEARNING
            </div>
            <h2 className="heading-section font-bold text-[var(--text-primary)]">
              Always learning. Always building.
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              A steady progression from foundational programming concepts to modern web engineering and workflow automation.
            </p>
          </div>

          {/* Right Vertical Timeline with Scroll-Colored Road Line */}
          <div ref={trackRef} className="lg:col-span-8 relative pl-7 sm:pl-9 space-y-5">
            {/* Base Neutral Road */}
            <span
              aria-hidden="true"
              className="absolute left-[7px] top-3 bottom-3 w-[2px] rounded-full bg-[var(--border)]"
            />

            {/* Secondary Accent Road that draws down on scroll */}
            <motion.span
              aria-hidden="true"
              style={{ scaleY: smoothProgress, backgroundColor: 'var(--secondary)' }}
              className="absolute left-[7px] top-3 bottom-3 w-[2px] origin-top rounded-full"
            />

            {journeyMilestones.map((milestone, index) => {
              const stepThreshold = totalSteps > 1 ? index / (totalSteps - 1) : 0;
              const isReached = activeRatio >= stepThreshold * 0.92;

              return (
                <ScrollReveal
                  key={milestone.title}
                  delay={Math.min(index, 4) * 40}
                  direction="up"
                >
                  <div className="relative">
                    {/* Milestone Node transitioning to secondary color as scrolling reaches it */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-7 sm:-left-9 top-6 w-[15px] h-[15px] rounded-full border-2 transition-colors duration-200"
                      style={{
                        borderColor: isReached ? 'var(--secondary)' : 'var(--border-strong)',
                        backgroundColor: isReached ? 'var(--secondary)' : 'var(--bg-canvas)',
                      }}
                    />

                    <div
                      className={`rounded-xl border bg-[var(--bg-surface)] p-5 sm:p-6 space-y-2 transition-colors duration-200 ${
                        isReached
                          ? 'border-[var(--border-strong)]'
                          : 'border-[var(--border)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                        <span
                          className="font-medium tabular-nums transition-colors duration-200"
                          style={{ color: isReached ? 'var(--secondary)' : 'var(--accent)' }}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{milestone.category}</span>
                      </div>

                      <h3 className="font-heading font-semibold text-base sm:text-lg text-[var(--text-primary)]">
                        {milestone.title}
                      </h3>

                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {milestone.summary}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
