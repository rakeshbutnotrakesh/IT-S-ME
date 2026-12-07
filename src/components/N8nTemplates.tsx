import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Workflow,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  n8nTemplates,
  N8nTemplateCategory,
  N8nTemplateItem,
} from '../data/n8nTemplates';
import { N8nTemplateModal } from './N8nTemplateModal';

const TEMPLATE_CATEGORIES: ('All' | N8nTemplateCategory)[] = [
  'All',
  'Document Q&A & RAG',
  'AI Chat',
  'EdTech & Tutor',
  'HR Automation',
];

export const N8nTemplates: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | N8nTemplateCategory>('All');
  const [activeTemplate, setActiveTemplate] = useState<N8nTemplateItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === 'All') return n8nTemplates;
    return n8nTemplates.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopyWorkflowJson = async (template: N8nTemplateItem) => {
    try {
      const res = await fetch(template.jsonPath);
      const raw = await res.text();
      await navigator.clipboard.writeText(raw);
      setCopiedId(template.id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === template.id ? null : prev));
      }, 2200);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <section
      id="n8n-templates"
      className="py-20 sm:py-24 border-b border-[var(--border)] scroll-mt-20"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] uppercase text-[var(--accent)] font-medium">
              <Workflow className="w-3.5 h-3.5" />
              <span>WORKFLOW TEMPLATES &middot; N8N</span>
            </div>
            <h2 className="heading-section font-bold text-[var(--text-primary)]">
              Reusable n8n automation blueprints.
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Derived directly from Rakesh&apos;s {n8nTemplates.length} n8n workflow exports — inspect node graphs, system prompts, and JavaScript processors, or copy and download importable JSON templates.
            </p>
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] overflow-x-auto no-scrollbar self-start lg:self-auto"
            role="tablist"
            aria-label="Filter n8n workflow templates"
          >
            {TEMPLATE_CATEGORIES.map((tab) => {
              const active = selectedCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab)}
                  className={`relative min-h-[38px] px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[var(--accent-fg)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="n8n-filter-indicator"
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

        {/* Templates Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredTemplates.map((template, idx) => {
              const mainChainNodes = template.nodes.filter((n) => n.branch !== 'ai').slice(0, 5);
              const aiNodes = template.nodes.filter((n) => n.branch === 'ai');

              return (
                <motion.article
                  key={template.id}
                  layout
                  initial={{ opacity: 0, y: 12, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: 0.28,
                    delay: Math.min(idx, 3) * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 flex flex-col justify-between space-y-5 hover:border-[var(--border-strong)] transition-colors"
                >
                  <div className="space-y-4">
                    {/* Unboxed Metadata Row */}
                    <div className="flex items-center justify-between gap-2 font-mono text-xs text-[var(--text-muted)]">
                      <span className="tabular-nums truncate">
                        {template.index} &middot; {template.category}
                      </span>
                      <span className="tabular-nums text-[var(--accent)] font-medium shrink-0">
                        {template.nodeCount} Nodes
                      </span>
                    </div>

                    {/* Title & Summary */}
                    <div className="space-y-1.5">
                      <h3 className="font-heading font-bold text-xl text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {template.name}
                      </h3>
                      <p className="text-xs font-mono text-[var(--secondary)]">
                        {template.subtitle} &middot; {template.llmModel}
                      </p>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed pt-1">
                        {template.summary}
                      </p>
                    </div>

                    {/* Live Node-Flow Schematic */}
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
                        <span>Node Pipeline</span>
                        <span>{template.triggerType}</span>
                      </div>

                      <div className="flex items-center flex-wrap gap-1.5">
                        {mainChainNodes.map((node, nodeIdx) => (
                          <React.Fragment key={node.id}>
                            <span
                              className={`px-2 py-1 rounded border font-mono text-[10.5px] truncate max-w-[140px] ${
                                node.branch === 'pass'
                                  ? 'border-[var(--secondary)]/50 bg-[var(--secondary-tint)] text-[var(--secondary)]'
                                  : node.branch === 'reject'
                                    ? 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                                    : nodeIdx === 0
                                      ? 'border-[var(--accent)]/50 bg-[var(--accent-tint)] text-[var(--accent)] font-medium'
                                      : 'border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                              }`}
                              title={`${node.name} (${node.role})`}
                            >
                              {node.name}
                            </span>
                            {nodeIdx < mainChainNodes.length - 1 && (
                              <ArrowRight className="w-3 h-3 text-[var(--text-muted)] shrink-0" />
                            )}
                          </React.Fragment>
                        ))}
                        {template.nodes.filter((n) => n.branch !== 'ai').length > 5 && (
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            +{template.nodes.filter((n) => n.branch !== 'ai').length - 5} more
                          </span>
                        )}
                      </div>

                      {aiNodes.length > 0 && (
                        <div className="pt-1.5 border-t border-[var(--border)] flex items-center flex-wrap gap-2 font-mono text-[10.5px] text-[var(--text-muted)]">
                          <span>Sub-nodes:</span>
                          {aiNodes.map((ai) => (
                            <span key={ai.id} className="text-[var(--text-secondary)]">
                              {ai.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Clean Unboxed Integrations Footnote */}
                    <div className="font-mono text-xs text-[var(--text-muted)] truncate" title={template.integrations.join(' · ')}>
                      {template.integrations.join(' · ')}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setActiveTemplate(template)}
                      className="min-h-[42px] px-1 -ml-1 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                    >
                      <span>Inspect Template</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyWorkflowJson(template)}
                        className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copiedId === template.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy JSON</span>
                          </>
                        )}
                      </button>

                      <a
                        href={template.jsonPath}
                        download={template.downloadName}
                        aria-label={`Download ${template.name} n8n workflow JSON template`}
                        className="min-h-[40px] px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-canvas)] hover:border-[var(--accent)] hover:text-[var(--accent)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>.json</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <N8nTemplateModal
        template={activeTemplate}
        onClose={() => setActiveTemplate(null)}
      />
    </section>
  );
};
