import React, { useEffect, useState } from 'react';
import {
  X,
  Copy,
  Check,
  Download,
  Workflow,
  Cpu,
  Terminal,
  FileJson,
  CheckCircle2,
  GitBranch,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { N8nTemplateItem, N8nWorkflowNodeSpec } from '../data/n8nTemplates';

interface N8nTemplateModalProps {
  template: N8nTemplateItem | null;
  onClose: () => void;
}

const BRANCH_LABEL: Record<NonNullable<N8nWorkflowNodeSpec['branch']>, string> = {
  main: 'Flow Step',
  ingest: 'Vector Ingest',
  query: 'Agent Query',
  pass: 'If PASS Branch',
  reject: 'Else Branch',
  ai: 'AI / Sub-Node',
};

export const N8nTemplateModal: React.FC<N8nTemplateModalProps> = ({ template, onClose }) => {
  const [activeNodeId, setActiveNodeId] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'logic' | 'json'>('logic');
  const [rawJson, setRawJson] = useState<string>('');
  const [loadingJson, setLoadingJson] = useState<boolean>(false);
  const [copiedJson, setCopiedJson] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  useEffect(() => {
    if (!template) return;
    setActiveNodeId(template.nodes[0]?.id || '');
    setActiveTab('logic');
    setCopiedJson(false);
    setCopiedCode(false);
    setRawJson('');

    let cancelled = false;
    setLoadingJson(true);
    fetch(template.jsonPath)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Failed to load JSON'))))
      .then((text) => {
        if (cancelled) return;
        try {
          const parsed = JSON.parse(text);
          setRawJson(JSON.stringify(parsed, null, 2));
        } catch {
          setRawJson(text);
        }
      })
      .catch(() => {
        if (!cancelled) setRawJson('// Unable to load template JSON preview.');
      })
      .finally(() => {
        if (!cancelled) setLoadingJson(false);
      });

    return () => {
      cancelled = true;
    };
  }, [template]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (template) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [template, onClose]);

  const activeNode =
    template?.nodes.find((n) => n.id === activeNodeId) || template?.nodes[0];

  const handleCopyJson = async () => {
    if (!template) return;
    try {
      let textToCopy = rawJson;
      if (!textToCopy) {
        const res = await fetch(template.jsonPath);
        textToCopy = await res.text();
      }
      await navigator.clipboard.writeText(textToCopy);
      setCopiedJson(true);
      window.setTimeout(() => setCopiedJson(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  const handleCopySnippet = async () => {
    if (!template) return;
    try {
      await navigator.clipboard.writeText(template.codeSnippet);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <AnimatePresence>
      {template && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="n8n-template-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[var(--bg-canvas)] border border-[var(--border)] rounded-xl shadow-2xl text-[var(--text-primary)] p-5 sm:p-8 space-y-6"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center flex-wrap gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <span className="text-[var(--accent)] font-medium">{template.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{template.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="tabular-nums">{template.nodeCount} Nodes</span>
                </div>
                <h2
                  id="n8n-template-modal-title"
                  className="text-2xl sm:text-3xl font-heading font-bold tracking-tight text-[var(--text-primary)]"
                >
                  {template.name}
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  {template.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="min-h-[42px] px-3.5 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedJson ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied JSON</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>Copy JSON</span>
                    </>
                  )}
                </button>

                <a
                  href={template.jsonPath}
                  download={template.downloadName}
                  className="min-h-[42px] px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition-opacity hover:opacity-95 whitespace-nowrap"
                  style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-fg)' }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .json</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close n8n template inspector"
                  className="min-w-[42px] min-h-[42px] inline-flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Key Specs Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  <Workflow className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Trigger</span>
                </div>
                <div className="text-xs font-medium text-[var(--text-primary)]">
                  {template.triggerType}
                </div>
              </div>

              <div className="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  <Cpu className="w-3.5 h-3.5 text-[var(--secondary)]" />
                  <span>Model</span>
                </div>
                <div className="font-mono text-xs font-medium text-[var(--text-primary)] truncate" title={template.llmModel}>
                  {template.llmModel}
                </div>
              </div>

              <div className="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] space-y-1">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase text-[var(--text-muted)]">
                  <GitBranch className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>Architecture</span>
                </div>
                <div className="text-xs font-medium text-[var(--text-primary)] tabular-nums">
                  {template.nodeCount} Connected Nodes
                </div>
              </div>
            </div>

            {/* Overview */}
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {template.architectureOverview}
            </p>

            {/* Interactive Node Inspector */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-medium">
                  Interactive Node Map (Select a node to inspect)
                </h3>
                <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                  {template.nodes.length} nodes
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
                {template.nodes.map((node, i) => {
                  const selected = activeNode?.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeId(node.id)}
                      className={`p-3 rounded-lg border text-left transition-all cursor-pointer space-y-1 ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent-tint)]'
                          : 'border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 font-mono text-[10px] text-[var(--text-muted)]">
                        <span className="tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                        <span className={node.branch === 'ai' ? 'text-[var(--secondary)]' : ''}>
                          {node.branch === 'ai'
                            ? 'AI'
                            : node.branch === 'pass'
                              ? 'PASS'
                              : node.branch === 'reject'
                                ? 'ELSE'
                                : node.branch === 'ingest'
                                  ? 'INGEST'
                                  : node.branch === 'query'
                                    ? 'QUERY'
                                    : 'NODE'}
                        </span>
                      </div>
                      <div className="font-heading font-semibold text-xs text-[var(--text-primary)] truncate" title={node.name}>
                        {node.name}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] truncate">
                        {node.role}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeNode && (
                <div className="p-4 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-heading font-semibold text-sm text-[var(--text-primary)]">
                        {activeNode.name}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--accent)]">
                        {activeNode.branch ? BRANCH_LABEL[activeNode.branch] : 'Node'}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {activeNode.detail}
                    </p>
                  </div>
                  <code className="font-mono text-[11px] px-2.5 py-1.5 rounded border border-[var(--border)] bg-[var(--bg-canvas)] text-[var(--text-muted)] shrink-0 max-w-full overflow-x-auto">
                    {activeNode.n8nType}
                  </code>
                </div>
              )}
            </div>

            {/* Code / Prompt Logic vs Raw JSON Tabs */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-1 p-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface)]">
                  <button
                    type="button"
                    onClick={() => setActiveTab('logic')}
                    className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      activeTab === 'logic'
                        ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Terminal className="w-3.5 h-3.5" />
                    <span>{template.codeLanguage} Logic</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('json')}
                    className={`min-h-[34px] px-3 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      activeTab === 'json'
                        ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <FileJson className="w-3.5 h-3.5" />
                    <span>Importable JSON</span>
                  </button>
                </div>

                {activeTab === 'logic' && (
                  <button
                    type="button"
                    onClick={handleCopySnippet}
                    className="min-h-[34px] px-2.5 py-1 rounded-md border border-[var(--border)] bg-[var(--bg-surface)] hover:border-[var(--accent)] font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-500" />
                        <span>Copied Snippet</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Snippet</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              {activeTab === 'logic' ? (
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
                  <div className="px-4 py-2 border-b border-[var(--border)] font-mono text-[11px] text-[var(--text-muted)] flex items-center justify-between">
                    <span>{template.codeSectionTitle}</span>
                    <span>{template.codeLanguage}</span>
                  </div>
                  <pre className="p-4 text-xs font-mono text-[var(--text-primary)] overflow-x-auto leading-relaxed whitespace-pre-wrap">
                    {template.codeSnippet}
                  </pre>
                </div>
              ) : (
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] overflow-hidden">
                  <div className="px-4 py-2 border-b border-[var(--border)] font-mono text-[11px] text-[var(--text-muted)] flex items-center justify-between">
                    <span>{template.downloadName}</span>
                    <span>n8n Import Ready</span>
                  </div>
                  <pre className="p-4 max-h-64 overflow-y-auto overflow-x-auto text-[11px] font-mono text-[var(--text-secondary)] leading-relaxed">
                    {loadingJson ? 'Loading workflow JSON...' : rawJson}
                  </pre>
                </div>
              )}
            </div>

            {/* Setup Checklist & Use Cases */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[var(--border)]">
              <div className="space-y-2.5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-medium">
                  Template Setup Checklist
                </h3>
                <ol className="space-y-2">
                  {template.setupSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <span className="font-mono text-[11px] font-semibold text-[var(--accent)] mt-0.5 tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] font-medium">
                  Best Used For
                </h3>
                <ul className="space-y-2">
                  {template.useCases.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                      <CheckCircle2 className="w-4 h-4 text-[var(--secondary)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
