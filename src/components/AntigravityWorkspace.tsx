import { useState, type FormEvent } from 'react';
import {
  Bot,
  Check,
  Copy,
  Download,
  FileCode2,
  FolderGit2,
  Plus,
  Send,
  Terminal,
  Trash2,
} from 'lucide-react';
import type { CandidateSummary } from '../types';
import type { LocalSourceFile } from '../utils/localFs';
import { MarkdownViewer } from './MarkdownViewer';

interface AntigravityWorkspaceProps {
  candidates: CandidateSummary[];
  bundleCandidates: CandidateSummary[];
  bundleSourceFiles: LocalSourceFile[];
  onAddCandidate: (candidate: CandidateSummary) => void;
  onRemoveCandidate: (id: string) => void;
  onRemoveSourceFile: (resolvedPath: string) => void;
  onOpenRegisterModal: () => void;
  onNavigateDoc: (path: string) => void;
}

export function AntigravityWorkspace({
  candidates,
  bundleCandidates,
  bundleSourceFiles,
  onAddCandidate,
  onRemoveCandidate,
  onRemoveSourceFile,
  onOpenRegisterModal,
  onNavigateDoc,
}: AntigravityWorkspaceProps) {
  const [selectedCandidateId, setSelectedCandidateId] = useState(
    candidates.find((c) => c.kbPath)?.id ?? candidates[0]?.id ?? ''
  );
  const [prompt, setPrompt] = useState(
    'Combine the best reusable mechanics from the selected projects into a modular architecture and starter implementation for a new game.'
  );
  const [synthesizing, setSynthesizing] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [aiError, setAiError] = useState<string | null>(null);
  const [copiedBundle, setCopiedBundle] = useState(false);
  const [copiedMcp, setCopiedMcp] = useState(false);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';
  const mcpUrl = `${origin}/mcp`;

  const mcpConfigJson = JSON.stringify(
    {
      mcpServers: {
        'project-backpack': {
          serverUrl: mcpUrl,
          url: mcpUrl,
        },
      },
    },
    null,
    2
  );

  const handleCopyMcp = async () => {
    await navigator.clipboard.writeText(mcpConfigJson);
    setCopiedMcp(true);
    setTimeout(() => setCopiedMcp(false), 1800);
  };

  const handleCopyBundle = async () => {
    const sections: string[] = [
      '# Project Backpack — LLM / Antigravity Context Bundle',
      '',
      '## Evidence Rules',
      '- Separate `Source checked` behavior and attached local source files from `Documentation only` and `Unverified clue` entries.',
      '',
    ];

    for (const c of bundleCandidates) {
      const res = await fetch(`/api/context/${encodeURIComponent(c.id)}`);
      if (!res.ok) continue;
      const data = (await res.json()) as {
        profileContent: string;
        kbContent: string | null;
      };
      sections.push(`## Project: ${c.name} (${c.id})\nSource root: \`${c.sourcePath}\`\n`);
      sections.push(data.profileContent);
      if (data.kbContent) {
        sections.push(`\n### Code-Grounded Knowledge Base (${c.name})\n\n${data.kbContent}`);
      }
      sections.push('\n---\n');
    }

    for (const f of bundleSourceFiles) {
      sections.push(`## Local Source File: \`${f.resolvedPath}\`\n\n\`\`\`\n${f.content}\n\`\`\`\n`);
    }

    if (prompt.trim()) {
      sections.push(`## Task / Goal\n\n${prompt.trim()}\n`);
    }

    await navigator.clipboard.writeText(sections.join('\n'));
    setCopiedBundle(true);
    setTimeout(() => setCopiedBundle(false), 1800);
  };

  const handleExportCorpus = async () => {
    const res = await fetch('/api/export-corpus');
    if (!res.ok) return;
    const data = await res.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project-registry-corpus-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSynthesize = async (e: FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setSynthesizing(true);
    setAiError(null);
    try {
      const res = await fetch('/api/ai/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          candidateIds: bundleCandidates.map((c) => c.id),
          sourceSnippets: bundleSourceFiles.map((f) => ({
            path: f.resolvedPath,
            content: f.content,
          })),
        }),
      });
      const data = (await res.json()) as { text?: string; error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Synthesis request failed');
      }
      setAiResponse(data.text ?? '');
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Unable to reach Gemini API');
    } finally {
      setSynthesizing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Antigravity MCP Connector */}
      <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-md bg-stone-900 px-2.5 py-0.5 text-xs font-semibold text-white">
              <Terminal className="h-3.5 w-3.5 text-emerald-400" />
              Antigravity &amp; Coding Agent Integration (MCP)
            </div>
            <h2 className="text-lg font-bold text-stone-950">
              Connect Antigravity to Read, Build &amp; Update the Registry
            </h2>
            <p className="text-xs leading-5 text-stone-600">
              Add this live MCP server endpoint to Antigravity&apos;s{' '}
              <code className="font-mono bg-stone-100 px-1 rounded">mcp_config.json</code>.
              Antigravity can search mechanics, pull code-grounded KB context for new games, and
              call <code className="font-mono bg-stone-100 px-1 rounded">register_project</code> or{' '}
              <code className="font-mono bg-stone-100 px-1 rounded">update_project</code> directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onOpenRegisterModal}
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Register New Project
            </button>
            <button
              type="button"
              onClick={handleExportCorpus}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export Corpus JSON
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="rounded-lg border border-stone-200 bg-stone-950 p-3.5 text-stone-100">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-[11px] text-stone-400">
                mcp_config.json · Endpoint: {mcpUrl}
              </span>
              <button
                type="button"
                onClick={handleCopyMcp}
                className="inline-flex items-center gap-1 rounded bg-stone-800 px-2 py-0.5 text-[11px] text-stone-200 hover:bg-stone-700 cursor-pointer"
              >
                {copiedMcp ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                {copiedMcp ? 'Copied' : 'Copy Config'}
              </button>
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-5 text-emerald-300">
              {mcpConfigJson}
            </pre>
            <div className="mt-2 flex items-center gap-3 text-[11px] text-stone-400">
              <span>
                Discovery:{' '}
                <a
                  href="/llms.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300 underline"
                >
                  /llms.txt
                </a>
              </span>
              <span>
                REST:{' '}
                <code className="text-stone-300">POST /api/projects</code> ·{' '}
                <code className="text-stone-300">PATCH /api/projects/:id</code>
              </span>
            </div>
          </div>

          <div className="rounded-lg border border-stone-200 bg-stone-50 p-3.5 space-y-2">
            <div className="text-xs font-semibold text-stone-900">
              Available MCP Tools for Antigravity
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2 text-xs">
              {[
                ['search_registry', 'Search candidates, KB & audits'],
                ['list_candidates', 'Filter by type, mechanic, or KB'],
                ['get_project_context', 'Profile + KB + audits bundle'],
                ['get_mechanics_index', 'Code-reviewed vs clue index'],
                ['read_corpus_doc', 'Read any Markdown reference'],
                ['register_project', 'Create new project & index row'],
                ['update_project', 'Update profile or append KB notes'],
              ].map(([tool, desc]) => (
                <div
                  key={tool}
                  className="rounded border border-stone-200 bg-white px-2.5 py-1.5"
                >
                  <div className="font-mono font-semibold text-amber-900 text-[11px]">{tool}</div>
                  <div className="text-[11px] text-stone-600">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Context Backpack + Gemini Architect */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left Column: Selected Context Bundle */}
        <section className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs space-y-4 h-fit">
          <div>
            <h3 className="text-base font-bold text-stone-950">Context Bundle</h3>
            <p className="text-xs text-stone-500">
              Stage projects and local <code className="font-mono">D:\Development</code> source
              files to copy into Antigravity or synthesize with Gemini.
            </p>
          </div>

          <div className="flex gap-2">
            <select
              value={selectedCandidateId}
              onChange={(e) => setSelectedCandidateId(e.target.value)}
              className="flex-1 min-w-0 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs"
            >
              {candidates.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} {c.kbPath ? '(KB)' : ''}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                const found = candidates.find((c) => c.id === selectedCandidateId);
                if (found) onAddCandidate(found);
              }}
              className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>

          {/* Staged Projects */}
          <div className="space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              Projects ({bundleCandidates.length})
            </div>
            {bundleCandidates.length === 0 && (
              <div className="rounded-lg border border-dashed border-stone-200 p-3 text-xs text-stone-500">
                No projects staged yet. Add projects above or click &ldquo;Add to Bundle&rdquo; on
                any candidate.
              </div>
            )}
            {bundleCandidates.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => onNavigateDoc(c.profilePath)}
                    className="flex items-center gap-1.5 font-semibold text-stone-900 hover:text-amber-800 truncate cursor-pointer"
                  >
                    <FolderGit2 className="h-3.5 w-3.5 shrink-0 text-amber-800" />
                    <span className="truncate">{c.name}</span>
                  </button>
                  <div className="truncate font-mono text-[10px] text-stone-500">
                    {c.kbPath ? 'Profile + Code-Grounded KB' : 'Profile only'}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveCandidate(c.id)}
                  className="p-1 text-stone-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Staged Local Source Files */}
          <div className="space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              Local Source Files ({bundleSourceFiles.length})
            </div>
            {bundleSourceFiles.length === 0 && (
              <div className="rounded-lg border border-dashed border-stone-200 p-3 text-xs text-stone-500">
                Connect <code className="font-mono">D:\Development</code> in the top bar and click
                any file path inside a profile or KB note to attach real source code here.
              </div>
            )}
            {bundleSourceFiles.map((f) => (
              <div
                key={f.resolvedPath}
                className="flex items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50/50 px-3 py-2 text-xs"
              >
                <div className="min-w-0 flex items-center gap-1.5">
                  <FileCode2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                  <span className="truncate font-mono text-[11px] text-emerald-950">
                    {f.resolvedPath}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveSourceFile(f.resolvedPath)}
                  className="p-1 text-stone-400 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopyBundle}
            disabled={bundleCandidates.length === 0 && bundleSourceFiles.length === 0}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50 disabled:opacity-50 cursor-pointer"
          >
            {copiedBundle ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copiedBundle ? 'Copied Antigravity Context Bundle' : 'Copy Antigravity Context Bundle'}
          </button>
        </section>

        {/* Right Column: Gemini Game Architect */}
        <section className="lg:col-span-2 rounded-xl border border-stone-200 bg-white p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-amber-800" />
                <h3 className="text-base font-bold text-stone-950">
                  Game Architect Synthesizer
                </h3>
              </div>
              <p className="text-xs text-stone-500">
                Synthesizes reusable game systems, C#/TypeScript code, or new registry docs from
                your staged projects and local source files.
              </p>
            </div>
          </div>

          <form onSubmit={handleSynthesize} className="space-y-3">
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask e.g.: 'Design an inventory + echo reveal system for a new Unity prototype reusing 1DayGame and Prototype RGP patterns'..."
              className="w-full rounded-lg border border-stone-300 bg-stone-50 p-3 text-xs leading-5 text-stone-900 focus:border-amber-600 focus:bg-white focus:outline-none"
            />
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] text-stone-500">
                Context: {bundleCandidates.length} project(s), {bundleSourceFiles.length} local
                file(s)
              </span>
              <button
                type="submit"
                disabled={synthesizing || !prompt.trim()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-900 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-800 disabled:opacity-50 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                {synthesizing ? 'Synthesizing...' : 'Synthesize with Gemini'}
              </button>
            </div>
          </form>

          {aiError && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {aiError}
            </div>
          )}

          {aiResponse && (
            <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-5">
              <MarkdownViewer
                content={aiResponse}
                currentPath="handoff/README.md"
                onNavigate={onNavigateDoc}
              />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
