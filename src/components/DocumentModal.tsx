import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  FileCode2,
  FileText,
  Folder,
  FolderOpen,
  Plus,
  X,
} from 'lucide-react';
import type { CandidateSummary, DocumentPayload, ReviewDecision, ReviewStatus } from '../types';
import { listLocalDirectory, type LocalDirEntry } from '../utils/localFs';
import { MarkdownViewer } from './MarkdownViewer';

interface DocumentModalProps {
  doc: DocumentPayload | null;
  loading: boolean;
  error: string | null;
  canGoBack: boolean;
  review: ReviewDecision | undefined;
  localRootHandle: FileSystemDirectoryHandle | null;
  inContextBundle: boolean;
  onToggleContextBundle: (candidate: CandidateSummary) => void;
  onSaveReview: (candidateId: string, status: ReviewStatus, note: string) => void;
  onOpenSourcePath: (sourcePath: string, candidateSourceRoot?: string) => void;
  onConnectLocalFolder: () => void;
  onProjectUpdated: (targetPath: string) => void;
  onBack: () => void;
  onNavigate: (path: string) => void;
  onClose: () => void;
}

const STATUS_OPTIONS: Array<{ value: ReviewStatus; label: string; style: string }> = [
  { value: 'pending', label: 'Pending', style: 'border-stone-300 bg-white text-stone-700' },
  { value: 'keep', label: 'Keep', style: 'border-emerald-300 bg-emerald-50 text-emerald-800' },
  { value: 'document', label: 'Document More', style: 'border-sky-300 bg-sky-50 text-sky-800' },
  { value: 'archive', label: 'Archive / Skip', style: 'border-stone-300 bg-stone-100 text-stone-600' },
];

const SECTION_LABELS: Record<DocumentPayload['section'], string> = {
  candidate: 'Candidate Profile',
  'knowledge-base': 'Code-Grounded Knowledge Base',
  audit: 'Prior Audit',
  reference: 'Guide & Reference',
};

export function DocumentModal({
  doc,
  loading,
  error,
  canGoBack,
  review,
  localRootHandle,
  inContextBundle,
  onToggleContextBundle,
  onSaveReview,
  onOpenSourcePath,
  onConnectLocalFolder,
  onProjectUpdated,
  onBack,
  onNavigate,
  onClose,
}: DocumentModalProps) {
  const [noteDraft, setNoteDraft] = useState(review?.note ?? '');
  const [statusDraft, setStatusDraft] = useState<ReviewStatus>(review?.status ?? 'pending');
  const [savedNotice, setSavedNotice] = useState(false);

  // Local directory browser inside candidate modal
  const [showBrowser, setShowBrowser] = useState(false);
  const [browserDir, setBrowserDir] = useState('');
  const [browserEntries, setBrowserEntries] = useState<LocalDirEntry[]>([]);
  const [browserError, setBrowserError] = useState<string | null>(null);
  const [browserLoading, setBrowserLoading] = useState(false);

  // Edit / Update project panel
  const [showEditor, setShowEditor] = useState(false);
  const [appendNote, setAppendNote] = useState('');
  const [kbAddition, setKbAddition] = useState('');
  const [editType, setEditType] = useState('');
  const [savingUpdate, setSavingUpdate] = useState(false);
  const [updateError, setUpdateError] = useState<string | null>(null);

  useEffect(() => {
    setNoteDraft(review?.note ?? '');
    setStatusDraft(review?.status ?? 'pending');
    setSavedNotice(false);
    setShowBrowser(false);
    setShowEditor(false);
    setBrowserEntries([]);
    setBrowserError(null);
    setUpdateError(null);
    setAppendNote('');
    setKbAddition('');
    setEditType(doc?.candidate?.type ?? '');
  }, [doc?.path, doc?.candidate?.type, review?.note, review?.status]);

  if (!doc && !loading && !error) return null;

  const candidate = doc?.candidate ?? null;

  const loadDirectory = async (targetPath: string) => {
    if (!localRootHandle) {
      onConnectLocalFolder();
      return;
    }
    setBrowserLoading(true);
    setBrowserError(null);
    try {
      const res = await listLocalDirectory(localRootHandle, targetPath, candidate?.sourcePath);
      setBrowserDir(res.resolvedDir);
      setBrowserEntries(res.entries);
      setShowBrowser(true);
    } catch (err) {
      setBrowserError(err instanceof Error ? err.message : 'Unable to browse local directory');
      setShowBrowser(true);
    } finally {
      setBrowserLoading(false);
    }
  };

  const handleStatusChange = (nextStatus: ReviewStatus) => {
    setStatusDraft(nextStatus);
    if (candidate) {
      onSaveReview(candidate.id, nextStatus, noteDraft);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 1600);
    }
  };

  const handleSaveNote = () => {
    if (!candidate) return;
    onSaveReview(candidate.id, statusDraft, noteDraft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1600);
  };

  const handleUpdateProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!candidate) return;
    setSavingUpdate(true);
    setUpdateError(null);
    try {
      const res = await fetch(`/api/projects/${encodeURIComponent(candidate.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: editType && editType !== candidate.type ? editType : undefined,
          appendNote: appendNote.trim() || undefined,
          kbContent: kbAddition.trim() || undefined,
        }),
      });
      const data = (await res.json()) as { error?: string; profilePath?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Failed to update project');
      }
      setShowEditor(false);
      setAppendNote('');
      setKbAddition('');
      onProjectUpdated(doc?.path ?? data.profilePath ?? candidate.profilePath);
    } catch (err) {
      setUpdateError(err instanceof Error ? err.message : 'Update failed');
    } finally {
      setSavingUpdate(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-stone-950/40 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-4xl flex-col bg-white shadow-2xl border-l border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-stone-200 bg-stone-50 px-5 py-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            {canGoBack && (
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back
              </button>
            )}
            <div className="min-w-0">
              {doc && (
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                    {SECTION_LABELS[doc.section]}
                  </span>
                  <span className="truncate font-mono text-xs text-stone-500">{doc.path}</span>
                </div>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document reader"
            className="rounded-md p-1.5 text-stone-500 hover:bg-stone-200 hover:text-stone-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Linked Candidate Quick-Switcher & Actions */}
        {doc && candidate && (
          <div className="border-b border-stone-200 bg-stone-50/60 px-5 py-3 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
                <button
                  type="button"
                  onClick={() => {
                    if (showBrowser) {
                      setShowBrowser(false);
                    } else {
                      loadDirectory(candidate.sourcePath);
                    }
                  }}
                  title="Browse local files for this project in connected D:\Development"
                  className="inline-flex items-center gap-1 font-mono bg-white border border-stone-300 rounded px-2 py-0.5 text-stone-700 hover:border-emerald-500 hover:bg-emerald-50 cursor-pointer"
                >
                  <FolderOpen className="h-3.5 w-3.5 text-emerald-700" />
                  {candidate.sourcePath || candidate.id}
                </button>
                <span className="rounded bg-stone-200/70 px-2 py-0.5 font-medium text-stone-800">
                  {candidate.type}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onToggleContextBundle(candidate)}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                    inContextBundle
                      ? 'border-amber-600 bg-amber-100 text-amber-950'
                      : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <Plus className="h-3.5 w-3.5" />
                  {inContextBundle ? 'In LLM Bundle' : 'Add to Bundle'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowEditor((v) => !v)}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                    showEditor
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Update Registry
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate(candidate.profilePath)}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                    doc.path === candidate.profilePath
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" />
                  Profile
                </button>
                {candidate.kbPath && (
                  <button
                    type="button"
                    onClick={() => onNavigate(candidate.kbPath!)}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                      doc.path === candidate.kbPath
                        ? 'border-emerald-700 bg-emerald-700 text-white'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                    }`}
                  >
                    <FileCode2 className="h-3.5 w-3.5" />
                    Code-Grounded KB
                  </button>
                )}
                {candidate.auditPaths.map((auditPath, idx) => (
                  <button
                    key={auditPath}
                    type="button"
                    onClick={() => onNavigate(auditPath)}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium border cursor-pointer ${
                      doc.path === auditPath
                        ? 'border-sky-700 bg-sky-700 text-white'
                        : 'border-sky-300 bg-sky-50 text-sky-800 hover:bg-sky-100'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Audit{candidate.auditPaths.length > 1 ? ` ${idx + 1}` : ''}
                  </button>
                ))}
              </div>
            </div>

            {/* Local Directory Explorer */}
            {showBrowser && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-emerald-950">
                    Local Folder: {browserDir || candidate.sourcePath}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowBrowser(false)}
                    className="text-stone-500 hover:text-stone-800 cursor-pointer"
                  >
                    Hide
                  </button>
                </div>
                {browserLoading && <div className="text-xs text-stone-500">Reading folder...</div>}
                {browserError && <div className="text-xs text-amber-800">{browserError}</div>}
                {!browserLoading && !browserError && (
                  <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto">
                    {browserDir.includes('/') && (
                      <button
                        type="button"
                        onClick={() =>
                          loadDirectory(browserDir.split('/').slice(0, -1).join('/'))
                        }
                        className="inline-flex items-center gap-1 rounded border border-stone-300 bg-white px-2 py-1 text-xs font-mono text-stone-700 hover:bg-stone-100 cursor-pointer"
                      >
                        ..
                      </button>
                    )}
                    {browserEntries.map((entry) => (
                      <button
                        key={entry.path}
                        type="button"
                        onClick={() =>
                          entry.kind === 'directory'
                            ? loadDirectory(entry.path)
                            : onOpenSourcePath(entry.path, candidate.sourcePath)
                        }
                        className="inline-flex items-center gap-1 rounded border border-stone-200 bg-white px-2 py-1 text-xs font-mono text-stone-800 hover:border-emerald-400 hover:bg-emerald-50 cursor-pointer"
                      >
                        {entry.kind === 'directory' ? (
                          <Folder className="h-3 w-3 text-amber-600" />
                        ) : (
                          <FileCode2 className="h-3 w-3 text-emerald-700" />
                        )}
                        {entry.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Update Registry Panel */}
            {showEditor && (
              <form
                onSubmit={handleUpdateProject}
                className="rounded-lg border border-stone-300 bg-white p-3 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-900">
                    Update Project Markdown ({candidate.id})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowEditor(false)}
                    className="text-xs text-stone-500 hover:text-stone-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
                {updateError && <div className="text-xs text-red-700">{updateError}</div>}
                <div className="grid gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={editType}
                    onChange={(e) => setEditType(e.target.value)}
                    placeholder="Project type"
                    className="rounded border border-stone-300 px-2.5 py-1 text-xs"
                  />
                  <input
                    type="text"
                    value={appendNote}
                    onChange={(e) => setAppendNote(e.target.value)}
                    placeholder="Append dated note to profile..."
                    className="rounded border border-stone-300 px-2.5 py-1 text-xs"
                  />
                </div>
                <textarea
                  rows={3}
                  value={kbAddition}
                  onChange={(e) => setKbAddition(e.target.value)}
                  placeholder="Optional: Add or append code-grounded Knowledge Base markdown (mechanics, boundaries, code snippets)..."
                  className="w-full rounded border border-stone-300 px-2.5 py-1.5 font-mono text-xs"
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={savingUpdate}
                    className="rounded-md bg-stone-900 px-3 py-1 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-50 cursor-pointer"
                  >
                    {savingUpdate ? 'Saving...' : 'Save Registry Update'}
                  </button>
                </div>
              </form>
            )}

            {/* Human Decision Control */}
            <div className="rounded-lg border border-stone-200 bg-white p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-800">
                  <ClipboardCheck className="h-4 w-4 text-amber-700" />
                  Human Decision (saved locally)
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleStatusChange(opt.value)}
                      className={`rounded-md border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                        statusDraft === opt.value
                          ? `${opt.style} ring-2 ring-stone-900/20 font-semibold`
                          : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveNote();
                  }}
                  placeholder="Add review note (e.g., extract EchoSystem, merge with RPG 2026)..."
                  className="flex-1 rounded-md border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs text-stone-800 placeholder:text-stone-400 focus:border-amber-500 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="inline-flex items-center gap-1 rounded-md bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800 cursor-pointer"
                >
                  {savedNotice ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      Saved
                    </>
                  ) : (
                    'Save Note'
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {loading && (
            <div className="flex items-center justify-center py-20 text-sm text-stone-500">
              Loading document...
            </div>
          )}
          {!loading && error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {error}
            </div>
          )}
          {!loading && !error && doc && (
            <MarkdownViewer
              content={doc.content}
              currentPath={doc.path}
              onNavigate={onNavigate}
              onOpenSourcePath={(p) => onOpenSourcePath(p, candidate?.sourcePath)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
