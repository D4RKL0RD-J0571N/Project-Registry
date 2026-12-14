import { useState, type FormEvent } from 'react';
import { Plus, X } from 'lucide-react';
import type { CandidateSummary } from '../types';

interface RegisterProjectModalProps {
  open: boolean;
  onClose: () => void;
  onCreated: (candidate: CandidateSummary | null, profilePath: string) => void;
}

const PROJECT_TYPES = [
  'Unity / C# project',
  'JavaScript / web project',
  'Python project or tool',
  '.NET / Unity project',
  'Documentation or design collection',
  'Software project candidate',
];

export function RegisterProjectModal({ open, onClose, onCreated }: RegisterProjectModalProps) {
  const [name, setName] = useState('');
  const [sourcePath, setSourcePath] = useState('');
  const [type, setType] = useState(PROJECT_TYPES[0]);
  const [markers, setMarkers] = useState('');
  const [description, setDescription] = useState('');
  const [codeReviewedNotes, setCodeReviewedNotes] = useState('');
  const [kbContent, setKbContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          sourcePath,
          type,
          markers: markers
            .split(',')
            .map((m) => m.trim())
            .filter(Boolean),
          description,
          codeReviewedNotes,
          kbContent,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        profilePath?: string;
        candidate?: CandidateSummary | null;
      };
      if (!res.ok) {
        throw new Error(data.error || 'Failed to register project');
      }
      setName('');
      setSourcePath('');
      setMarkers('');
      setDescription('');
      setCodeReviewedNotes('');
      setKbContent('');
      onCreated(data.candidate ?? null, data.profilePath ?? '');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register project');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-5 py-3.5">
          <div>
            <h2 className="text-base font-bold text-stone-950">Register New Project</h2>
            <p className="text-xs text-stone-500">
              Creates a candidate profile in <code className="font-mono">handoff/projects/</code>{' '}
              and updates <code className="font-mono">index.md</code>.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-stone-500 hover:bg-stone-200 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 space-y-4">
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Project Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Echo Dungeon RPG"
                className="w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm focus:border-amber-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Project Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm focus:border-amber-600 focus:outline-none"
              >
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Source Path under D:\Development *
              </label>
              <input
                type="text"
                required
                value={sourcePath}
                onChange={(e) => setSourcePath(e.target.value)}
                placeholder="e.g. Game Development\EchoDungeonRPG"
                className="w-full rounded-lg border border-stone-300 px-3 py-1.5 font-mono text-xs focus:border-amber-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Markers (comma-separated)
              </label>
              <input
                type="text"
                value={markers}
                onChange={(e) => setMarkers(e.target.value)}
                placeholder="package.json, README.md"
                className="w-full rounded-lg border border-stone-300 px-3 py-1.5 font-mono text-xs focus:border-amber-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Description &amp; Core Mechanics
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the project's purpose, mechanics, and reused systems..."
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-xs focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Code-Reviewed Implementation Notes (optional)
            </label>
            <textarea
              rows={3}
              value={codeReviewedNotes}
              onChange={(e) => setCodeReviewedNotes(e.target.value)}
              placeholder="Summarize verified scripts, patterns, and exact source file paths..."
              className="w-full rounded-lg border border-stone-300 px-3 py-2 text-xs focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">
              Knowledge Base Markdown &amp; Code Excerpts (optional)
            </label>
            <textarea
              rows={4}
              value={kbContent}
              onChange={(e) => setKbContent(e.target.value)}
              placeholder="## Core Loop&#10;Describe state transitions and include real code excerpts..."
              className="w-full rounded-lg border border-stone-300 px-3 py-2 font-mono text-xs focus:border-amber-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-stone-100 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-stone-300 px-4 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-50 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              {submitting ? 'Registering...' : 'Register Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
