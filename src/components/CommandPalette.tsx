import React, { useState, useEffect } from 'react';
import { Search, X, ExternalLink, Moon, Sun, FileText, ArrowRight, Bot } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { projectsData } from '../data/projects';
import { n8nTemplates } from '../data/n8nTemplates';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenRex: () => void;
  onOpenResume: () => void;
  onToggleTheme: () => void;
  isDark: boolean;
  activeSection?: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenRex,
  onOpenResume,
  onToggleTheme,
  isDark,
  activeSection = 'home',
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredProjects = projectsData.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredTemplates = n8nTemplates.filter(
    (t) =>
      t.name.toLowerCase().includes(query.toLowerCase()) ||
      t.category.toLowerCase().includes(query.toLowerCase()) ||
      t.llmModel.toLowerCase().includes(query.toLowerCase()) ||
      t.integrations.some((i) => i.toLowerCase().includes(query.toLowerCase()))
  );

  const sections = [
    { id: 'home', name: 'Home', href: '#home', desc: 'Introduction & overview' },
    { id: 'about', name: 'About', href: '#about', desc: 'Background & BCA details' },
    { id: 'projects', name: 'Projects', href: '#projects', desc: 'Selected work & live builds' },
    { id: 'n8n-templates', name: 'n8n Templates', href: '#n8n-templates', desc: '6 workflow blueprints & JSON' },
    { id: 'skills', name: 'Skills', href: '#skills', desc: 'Languages, frameworks & tools' },
    { id: 'timeline', name: 'Learning', href: '#timeline', desc: 'Learning milestones' },
    { id: 'contact', name: 'Contact', href: '#contact', desc: 'Links & contact form' },
  ].filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.desc.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (action: () => void) => {
    action();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-20 px-3 sm:px-4 bg-black/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command Menu"
        >
          <div className="absolute inset-0" onClick={onClose} />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl bg-[var(--bg-canvas)] border border-[var(--border)] rounded-2xl shadow-2xl overflow-hidden z-10"
          >
            <div className="flex items-center px-4 py-3 border-b border-[var(--border)] gap-3">
              <Search className="w-4 h-4 text-[var(--accent)] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, search projects, or run an action..."
                autoFocus
                aria-label="Search portfolio commands"
                className="min-h-[44px] flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-[var(--bg-surface)] text-[var(--text-muted)] rounded border border-[var(--border)]">
                ESC
              </kbd>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
                aria-label="Close command menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[420px] overflow-y-auto p-3 space-y-4 text-xs">
              {sections.length > 0 && (
                <div className="space-y-1">
                  <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                    Navigation Menu
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {sections.map((sec) => {
                      const isCurrent = activeSection === sec.id;
                      return (
                        <a
                          key={sec.id}
                          href={sec.href}
                          onClick={onClose}
                          className={`min-h-[46px] px-3 py-2 rounded-xl border flex items-center justify-between text-left transition-colors group ${
                            isCurrent
                              ? 'border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--text-primary)]'
                              : 'border-transparent hover:border-[var(--border)] hover:bg-[var(--bg-surface)] text-[var(--text-primary)]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="font-semibold group-hover:text-[var(--accent)] flex items-center gap-2">
                              <span>{sec.name}</span>
                              {isCurrent && (
                                <span className="font-mono text-[10px] text-[var(--accent)]">
                                  Current
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)] truncate">
                              {sec.desc}
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                  Quick Actions
                </div>

                <button
                  type="button"
                  onClick={() => handleSelect(onOpenResume)}
                  className="w-full min-h-[44px] px-3 py-2.5 rounded-xl hover:bg-[var(--bg-surface)] border border-transparent hover:border-[var(--border)] flex items-center justify-between text-left transition-colors text-[var(--text-primary)] group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-tint)] text-[var(--accent)] flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold group-hover:text-[var(--accent)]">
                        View Resume Overview
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        Education, technologies, and projects
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelect(onOpenRex)}
                  className="w-full min-h-[44px] px-3 py-2.5 rounded-xl hover:bg-[var(--bg-surface)] border border-transparent hover:border-[var(--border)] flex items-center justify-between text-left transition-colors text-[var(--text-primary)] group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[var(--accent-tint)] text-[var(--accent)] flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold group-hover:text-[var(--accent)]">
                        Ask Rex Portfolio Assistant
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        Open interactive Q&amp;A assistant
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                </button>

                <button
                  type="button"
                  onClick={() => handleSelect(onToggleTheme)}
                  className="w-full min-h-[44px] px-3 py-2.5 rounded-xl hover:bg-[var(--bg-surface)] border border-transparent hover:border-[var(--border)] flex items-center justify-between text-left transition-colors text-[var(--text-primary)] group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[var(--bg-subtle)] text-[var(--text-secondary)] flex items-center justify-center shrink-0">
                      {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="font-semibold">Toggle Color Theme</div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        Currently: {isDark ? 'Dark Mode' : 'Light Mode'}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[var(--text-muted)]">Switch</span>
                </button>
              </div>

              {filteredProjects.length > 0 && (
                <div className="space-y-1">
                  <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                    Projects ({filteredProjects.length})
                  </div>
                  {filteredProjects.map((project) => (
                    <a
                      key={project.id}
                      href={project.liveUrl || '#projects'}
                      target={project.liveUrl ? '_blank' : undefined}
                      rel={project.liveUrl ? 'noopener noreferrer' : undefined}
                      onClick={onClose}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl hover:bg-[var(--bg-surface)] flex items-center justify-between text-left transition-colors text-[var(--text-primary)] group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[var(--accent-tint)] text-[var(--accent)] flex items-center justify-center font-mono text-xs font-bold shrink-0">
                          {project.indexNumber}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold group-hover:text-[var(--accent)] flex items-center gap-2 flex-wrap">
                            <span>{project.name}</span>
                            <span className="text-[10px] font-mono text-[var(--text-muted)]">
                              &middot; {project.status}
                            </span>
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] line-clamp-1">
                            {project.description}
                          </div>
                        </div>
                      </div>
                      {project.liveUrl ? (
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0 ml-2" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0 ml-2" />
                      )}
                    </a>
                  ))}
                </div>
              )}

              {filteredTemplates.length > 0 && (
                <div className="space-y-1">
                  <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)] font-semibold">
                    n8n Templates ({filteredTemplates.length})
                  </div>
                  {filteredTemplates.map((tpl) => (
                    <a
                      key={tpl.id}
                      href="#n8n-templates"
                      onClick={onClose}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl hover:bg-[var(--bg-surface)] flex items-center justify-between text-left transition-colors text-[var(--text-primary)] group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[var(--secondary-tint)] text-[var(--secondary)] flex items-center justify-center font-mono text-[11px] font-bold shrink-0">
                          {tpl.index}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold group-hover:text-[var(--accent)] flex items-center gap-2 flex-wrap">
                            <span>{tpl.name}</span>
                            <span className="text-[10px] font-mono text-[var(--text-muted)]">
                              &middot; {tpl.nodeCount} Nodes
                            </span>
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] line-clamp-1">
                            {tpl.subtitle}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0 ml-2" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="px-4 py-2.5 bg-[var(--bg-surface)] border-t border-[var(--border)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span>Press ESC to dismiss</span>
              <span>Shortcut: ⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
