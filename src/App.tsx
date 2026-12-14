import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Archive,
  Backpack,
  BookOpen,
  Bot,
  CheckCircle2,
  Compass,
  Download,
  FileCode2,
  FileText,
  Filter,
  FolderGit2,
  FolderOpen,
  Layers,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import type {
  CandidateSummary,
  DocumentPayload,
  IndexedDocument,
  MechanicCategory,
  OverviewResponse,
  ReviewStatus,
  SearchHit,
} from './types';
import { loadReviews, saveReview, type ReviewMap } from './utils/reviews';
import {
  isFileSystemAccessSupported,
  readLocalSourceFile,
  type LocalSourceFile,
} from './utils/localFs';
import { DocumentModal } from './components/DocumentModal';
import { SourceFileModal } from './components/SourceFileModal';
import { RegisterProjectModal } from './components/RegisterProjectModal';
import { AntigravityWorkspace } from './components/AntigravityWorkspace';

type TabId = 'overview' | 'candidates' | 'mechanics' | 'library' | 'antigravity' | 'search';

const REVIEW_BADGE: Record<ReviewStatus, { label: string; cls: string }> = {
  pending: { label: 'Pending', cls: 'bg-stone-100 text-stone-600 border-stone-200' },
  keep: { label: 'Keep', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  document: { label: 'Document', cls: 'bg-sky-50 text-sky-800 border-sky-200' },
  archive: { label: 'Archive', cls: 'bg-stone-200/70 text-stone-500 border-stone-300' },
};

const DOC_BADGE: Record<CandidateSummary['docCategory'], { label: string; cls: string }> = {
  none: { label: 'No Local Docs', cls: 'bg-red-50 text-red-700 border-red-200' },
  thin: { label: 'Thin Docs', cls: 'bg-amber-50 text-amber-800 border-amber-200' },
  partial: { label: 'Partial Docs', cls: 'bg-sky-50 text-sky-800 border-sky-200' },
  existing: { label: 'Existing Docs', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [overview, setOverview] = useState<OverviewResponse | null>(null);
  const [candidates, setCandidates] = useState<CandidateSummary[]>([]);
  const [mechanics, setMechanics] = useState<MechanicCategory[]>([]);
  const [documents, setDocuments] = useState<IndexedDocument[]>([]);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [initialError, setInitialError] = useState<string | null>(null);

  // Global search
  const [globalQuery, setGlobalQuery] = useState('');
  const [searchHits, setSearchHits] = useState<SearchHit[]>([]);
  const [searching, setSearching] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Candidate filters
  const [candSearch, setCandSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [docFilter, setDocFilter] = useState('all');
  const [mechanicFilter, setMechanicFilter] = useState('all');
  const [reviewFilter, setReviewFilter] = useState<'all' | ReviewStatus>('all');
  const [onlyKb, setOnlyKb] = useState(false);
  const [onlyAudit, setOnlyAudit] = useState(false);
  const [sortBy, setSortBy] = useState<'name' | 'docs' | 'files'>('name');

  // Mechanics view state
  const [selectedMechanicId, setSelectedMechanicId] = useState<string>('');

  // Library view filter
  const [librarySection, setLibrarySection] = useState<'knowledge-base' | 'audit' | 'reference'>(
    'knowledge-base'
  );
  const [libraryQuery, setLibraryQuery] = useState('');

  // Document reader modal & history
  const [docStack, setDocStack] = useState<string[]>([]);
  const [activeDoc, setActiveDoc] = useState<DocumentPayload | null>(null);
  const [docLoading, setDocLoading] = useState(false);
  const [docError, setDocError] = useState<string | null>(null);

  // Local D:\Development File System Access API
  const [localRootHandle, setLocalRootHandle] = useState<FileSystemDirectoryHandle | null>(null);
  const [localConnectNotice, setLocalConnectNotice] = useState<string | null>(null);
  const [sourceFile, setSourceFile] = useState<LocalSourceFile | null>(null);
  const [sourceLoading, setSourceLoading] = useState(false);
  const [sourceError, setSourceError] = useState<string | null>(null);

  // LLM Context Bundle + Register modal
  const [bundleCandidates, setBundleCandidates] = useState<CandidateSummary[]>([]);
  const [bundleSourceFiles, setBundleSourceFiles] = useState<LocalSourceFile[]>([]);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  // Human review decisions
  const [reviews, setReviews] = useState<ReviewMap>(() => loadReviews());

  const fetchCorpus = useCallback(async () => {
    const [ovRes, candRes, mechRes, docRes] = await Promise.all([
      fetch('/api/overview'),
      fetch('/api/candidates'),
      fetch('/api/mechanics'),
      fetch('/api/documents'),
    ]);
    if (!ovRes.ok || !candRes.ok || !mechRes.ok || !docRes.ok) {
      throw new Error('Failed to load Project Registry corpus from server');
    }
    const [ovData, candData, mechData, docData] = await Promise.all([
      ovRes.json() as Promise<OverviewResponse>,
      candRes.json() as Promise<{ candidates: CandidateSummary[] }>,
      mechRes.json() as Promise<{ categories: MechanicCategory[] }>,
      docRes.json() as Promise<{ documents: IndexedDocument[] }>,
    ]);
    setOverview(ovData);
    setCandidates(candData.candidates);
    setMechanics(mechData.categories);
    setSelectedMechanicId((prev) => prev || mechData.categories[0]?.id || '');
    setDocuments(docData.documents);
  }, []);

  useEffect(() => {
    fetchCorpus()
      .catch((err) => {
        setInitialError(err instanceof Error ? err.message : 'Unknown error loading corpus');
      })
      .finally(() => {
        setLoadingInitial(false);
      });
  }, [fetchCorpus]);

  // Keyboard shortcut `/` to focus search, `Escape` to close modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === 'Escape') {
        if (sourceFile || sourceLoading || sourceError) {
          setSourceFile(null);
          setSourceError(null);
        } else if (docStack.length > 0) {
          setDocStack([]);
          setActiveDoc(null);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docStack.length, sourceFile, sourceLoading, sourceError]);

  // Debounced full-corpus search
  useEffect(() => {
    const trimmed = globalQuery.trim();
    if (!trimmed) {
      setSearchHits([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        if (res.ok) {
          const data = (await res.json()) as { hits: SearchHit[] };
          setSearchHits(data.hits);
        }
      } finally {
        setSearching(false);
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [globalQuery]);

  const handleConnectLocalFolder = async () => {
    setLocalConnectNotice(null);
    if (!isFileSystemAccessSupported() || !window.showDirectoryPicker) {
      setLocalConnectNotice(
        'File System Access API requires Chrome or Edge in a standalone tab.'
      );
      return;
    }
    try {
      const handle = await window.showDirectoryPicker({
        id: 'project-backpack-dev-root',
        mode: 'read',
      });
      setLocalRootHandle(handle);
      setLocalConnectNotice(null);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      if (err instanceof DOMException && err.name === 'SecurityError') {
        setLocalConnectNotice(
          'Browser blocked folder picker inside this embedded iframe. Open the app in a standalone tab to connect D:\\Development.'
        );
        return;
      }
      setLocalConnectNotice(
        err instanceof Error ? err.message : 'Unable to connect local directory.'
      );
    }
  };

  const handleOpenSourcePath = async (targetPath: string, candidateSourceRoot?: string) => {
    if (!localRootHandle) {
      setSourceFile(null);
      setSourceLoading(false);
      setSourceError(
        `Connect your local D:\\Development folder first to read "${targetPath}" directly from disk.`
      );
      return;
    }

    setSourceLoading(true);
    setSourceError(null);
    setSourceFile(null);
    try {
      const file = await readLocalSourceFile(localRootHandle, targetPath, candidateSourceRoot);
      setSourceFile(file);
    } catch (err) {
      setSourceError(err instanceof Error ? err.message : 'Failed to read local file');
    } finally {
      setSourceLoading(false);
    }
  };

  const openDocument = async (targetPath: string, pushToHistory = true) => {
    const normalized = targetPath.replace(/\\/g, '/').replace(/^\/+/, '');
    setDocLoading(true);
    setDocError(null);
    if (pushToHistory) {
      setDocStack((prev) => (prev[prev.length - 1] === normalized ? prev : [...prev, normalized]));
    }
    try {
      const res = await fetch(`/api/doc?path=${encodeURIComponent(normalized)}`);
      if (!res.ok) {
        const errData = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(errData.error || `Document not found: ${normalized}`);
      }
      const data = (await res.json()) as DocumentPayload;
      setActiveDoc(data);
    } catch (err) {
      setDocError(err instanceof Error ? err.message : 'Unable to open document');
      setActiveDoc(null);
    } finally {
      setDocLoading(false);
    }
  };

  const handleBackDoc = () => {
    if (docStack.length <= 1) return;
    const nextStack = docStack.slice(0, -1);
    setDocStack(nextStack);
    openDocument(nextStack[nextStack.length - 1], false);
  };

  const handleCloseDoc = () => {
    setDocStack([]);
    setActiveDoc(null);
    setDocError(null);
  };

  const handleSaveReview = (candidateId: string, status: ReviewStatus, note: string) => {
    setReviews((prev) => saveReview(prev, candidateId, status, note));
  };

  const handleToggleContextBundle = (candidate: CandidateSummary) => {
    setBundleCandidates((prev) =>
      prev.some((c) => c.id === candidate.id)
        ? prev.filter((c) => c.id !== candidate.id)
        : [...prev, candidate]
    );
  };

  const handleAddSourceToBundle = (file: LocalSourceFile) => {
    setBundleSourceFiles((prev) =>
      prev.some((f) => f.resolvedPath === file.resolvedPath) ? prev : [...prev, file]
    );
  };

  const handleExportDecisions = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      scanRoot: overview?.scanMeta.root ?? 'D:\\Development',
      decisions: candidates.map((c) => ({
        id: c.id,
        name: c.name,
        sourcePath: c.sourcePath,
        type: c.type,
        decision: reviews[c.id]?.status ?? 'pending',
        note: reviews[c.id]?.note ?? '',
        updatedAt: reviews[c.id]?.updatedAt ?? null,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'project-backpack-decisions.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const reviewStats = useMemo(() => {
    const counts = { pending: 0, keep: 0, document: 0, archive: 0 };
    for (const c of candidates) {
      const status = reviews[c.id]?.status ?? 'pending';
      counts[status] += 1;
    }
    return counts;
  }, [candidates, reviews]);

  const projectTypes = useMemo(() => {
    return Array.from(new Set(candidates.map((c) => c.type))).sort();
  }, [candidates]);

  const filteredCandidates = useMemo(() => {
    const q = candSearch.trim().toLowerCase();
    const list = candidates.filter((c) => {
      if (typeFilter !== 'all' && c.type !== typeFilter) return false;
      if (docFilter !== 'all' && c.docCategory !== docFilter) return false;
      if (mechanicFilter !== 'all' && !c.mechanics.includes(mechanicFilter)) return false;
      if (onlyKb && !c.kbPath) return false;
      if (onlyAudit && !c.priorAudit) return false;
      const reviewStatus = reviews[c.id]?.status ?? 'pending';
      if (reviewFilter !== 'all' && reviewStatus !== reviewFilter) return false;
      if (q) {
        const hay = [
          c.name,
          c.id,
          c.sourcePath,
          c.type,
          c.advisorySummary,
          c.excerpt,
          ...c.markers,
          ...c.mechanics,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sortBy === 'docs') return b.docFilesCount - a.docFilesCount || a.name.localeCompare(b.name);
      if (sortBy === 'files')
        return b.sourceFilesCount - a.sourceFilesCount || a.name.localeCompare(b.name);
      return a.name.localeCompare(b.name);
    });
  }, [
    candidates,
    candSearch,
    typeFilter,
    docFilter,
    mechanicFilter,
    onlyKb,
    onlyAudit,
    reviewFilter,
    reviews,
    sortBy,
  ]);

  const activeMechanicCategory = useMemo(
    () => mechanics.find((m) => m.id === selectedMechanicId) ?? mechanics[0] ?? null,
    [mechanics, selectedMechanicId]
  );

  const filteredLibraryDocs = useMemo(() => {
    const q = libraryQuery.trim().toLowerCase();
    return documents
      .filter((d) => d.section === librarySection)
      .filter((d) => {
        if (!q) return true;
        return (
          d.title.toLowerCase().includes(q) ||
          d.path.toLowerCase().includes(q) ||
          d.excerpt.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.title.localeCompare(b.title));
  }, [documents, librarySection, libraryQuery]);

  if (loadingInitial) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 text-stone-600">
        <div className="flex items-center gap-3 text-sm font-medium">
          <Backpack className="h-5 w-5 animate-pulse text-amber-700" />
          Indexing Project Registry corpus...
        </div>
      </div>
    );
  }

  if (initialError || !overview) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-stone-50 p-6">
        <div className="max-w-md rounded-xl border border-red-200 bg-white p-6 shadow-sm">
          <h1 className="text-lg font-semibold text-red-900">Unable to load corpus</h1>
          <p className="mt-2 text-sm text-red-700">{initialError ?? 'Missing overview payload.'}</p>
        </div>
      </div>
    );
  }

  const bundleCount = bundleCandidates.length + bundleSourceFiles.length;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-900 text-amber-50 shadow-xs">
                <Backpack className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-bold tracking-tight text-stone-950">
                  Project Backpack
                </div>
                <div className="text-[11px] font-mono text-stone-500">
                  {overview.scanMeta.root} · {overview.scanMeta.totalCandidates} candidates
                </div>
              </div>
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-md min-w-[220px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={globalQuery}
              onChange={(e) => {
                const val = e.target.value;
                setGlobalQuery(val);
                if (val.trim()) {
                  setActiveTab('search');
                } else if (activeTab === 'search') {
                  setActiveTab('overview');
                }
              }}
              placeholder="Search mechanics, projects, scripts, audits... ( / )"
              className="w-full rounded-lg border border-stone-300 bg-stone-50 py-1.5 pl-9 pr-8 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-600 focus:bg-white focus:outline-none"
            />
            {globalQuery && (
              <button
                type="button"
                onClick={() => {
                  setGlobalQuery('');
                  if (activeTab === 'search') setActiveTab('overview');
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleConnectLocalFolder}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                localRootHandle
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                  : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
              }`}
              title="Grant read-only access to D:\Development in Chrome/Edge"
            >
              <FolderOpen className="h-3.5 w-3.5 text-emerald-700" />
              {localRootHandle ? `Connected: ${localRootHandle.name}` : 'Connect D:\\Development'}
            </button>

            <button
              type="button"
              onClick={() => setRegisterModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Register Project
            </button>

            <button
              type="button"
              onClick={handleExportDecisions}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 cursor-pointer"
              title="Export your local Keep/Document decisions as JSON"
            >
              <Download className="h-3.5 w-3.5" />
              Export Triage
            </button>
          </div>
        </div>

        {localConnectNotice && (
          <div className="border-t border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900 sm:px-6 flex items-center justify-between gap-2">
            <span>{localConnectNotice}</span>
            <button
              type="button"
              onClick={() => setLocalConnectNotice(null)}
              className="font-semibold underline cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 sm:px-6">
          {(
            [
              { id: 'overview', label: 'Overview', icon: Compass },
              {
                id: 'candidates',
                label: `Candidates (${overview.scanMeta.totalCandidates})`,
                icon: FolderGit2,
              },
              { id: 'mechanics', label: `Mechanics Index (${mechanics.length})`, icon: Wrench },
              {
                id: 'library',
                label: 'Knowledge Base & Audits',
                icon: BookOpen,
              },
              {
                id: 'antigravity',
                label: `Antigravity & AI${bundleCount > 0 ? ` (${bundleCount})` : ''}`,
                icon: Bot,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 border-b-2 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? 'border-amber-800 text-amber-950'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
          {globalQuery.trim() && (
            <button
              type="button"
              onClick={() => setActiveTab('search')}
              className={`inline-flex items-center gap-1.5 border-b-2 px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap cursor-pointer ${
                activeTab === 'search'
                  ? 'border-amber-800 text-amber-950'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              <Search className="h-3.5 w-3.5" />
              Search Results ({searchHits.length})
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Hero / Scan Summary */}
            <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-xs">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl space-y-2">
                  <div className="inline-flex items-center gap-1.5 rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                    Scan Date: {overview.scanMeta.date}
                  </div>
                  <h1 className="text-2xl font-bold tracking-tight text-stone-950">
                    Personal Project Backpack &amp; Reusable Mechanics Corpus
                  </h1>
                  <p className="text-sm leading-6 text-stone-600">
                    Evidence-labeled inventory across{' '}
                    <span className="font-mono font-medium text-stone-800">
                      {overview.scanMeta.root}
                    </span>
                    . Connect your local folder to read referenced source files straight from disk,
                    or connect Antigravity via MCP to build and register new games.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('candidates')}
                    className="rounded-lg bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
                  >
                    Browse {overview.scanMeta.totalCandidates} Candidates
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('antigravity')}
                    className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100 cursor-pointer"
                  >
                    Antigravity MCP Setup
                  </button>
                  <button
                    type="button"
                    onClick={() => openDocument('handoff/RPG_MECHANICS_IMPLEMENTATION_GUIDE.md')}
                    className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                  >
                    RPG Mechanics Guide
                  </button>
                </div>
              </div>

              {/* KPI Strip */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                <div className="rounded-lg border border-stone-200 bg-stone-50 p-3">
                  <div className="text-xs text-stone-500">Candidate Profiles</div>
                  <div className="mt-1 text-xl font-bold text-stone-950">
                    {overview.scanMeta.totalCandidates}
                  </div>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3">
                  <div className="text-xs text-emerald-800">Source-Reviewed KB</div>
                  <div className="mt-1 text-xl font-bold text-emerald-950">
                    {overview.withKbCount}{' '}
                    <span className="text-xs font-normal text-emerald-700">
                      ({overview.scanMeta.kbPagesCount} pages)
                    </span>
                  </div>
                </div>
                <div className="rounded-lg border border-sky-200 bg-sky-50/50 p-3">
                  <div className="text-xs text-sky-800">Prior Audits</div>
                  <div className="mt-1 text-xl font-bold text-sky-950">
                    {overview.withAuditCount}
                  </div>
                </div>
                <div className="rounded-lg border border-stone-200 bg-stone-50 p-3">
                  <div className="text-xs text-stone-500">Dirs Enumerated</div>
                  <div className="mt-1 text-xl font-bold text-stone-950">
                    {overview.scanMeta.reachableDirs}
                  </div>
                </div>
                <div className="rounded-lg border border-stone-200 bg-stone-50 p-3">
                  <div className="text-xs text-stone-500">Files Enumerated</div>
                  <div className="mt-1 text-xl font-bold text-stone-950">
                    {overview.scanMeta.totalFiles}
                  </div>
                </div>
                <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3">
                  <div className="text-xs text-amber-900">Your Triage Progress</div>
                  <div className="mt-1 text-xl font-bold text-amber-950">
                    {overview.scanMeta.totalCandidates - reviewStats.pending} /{' '}
                    {overview.scanMeta.totalCandidates}
                  </div>
                </div>
              </div>
            </section>

            {/* Two Column Grid: Featured Guides & Project Breakdown */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Featured Guides */}
              <section className="lg:col-span-2 rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-semibold text-stone-950">
                    Start Here — Guides, Indexes &amp; Reports
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('library')}
                    className="text-xs font-medium text-amber-800 hover:underline cursor-pointer"
                  >
                    Open Library →
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {overview.featuredGuides.map((g) => (
                    <button
                      key={g.path}
                      type="button"
                      onClick={() => openDocument(g.path)}
                      className="flex flex-col items-start rounded-lg border border-stone-200 bg-stone-50/60 p-3.5 text-left transition hover:border-amber-400 hover:bg-amber-50/40 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-stone-900">
                        <FileText className="h-4 w-4 shrink-0 text-amber-800" />
                        {g.title}
                      </div>
                      <p className="mt-1 text-xs leading-5 text-stone-600">{g.description}</p>
                      <span className="mt-2 font-mono text-[11px] text-stone-400">{g.path}</span>
                    </button>
                  ))}
                </div>
              </section>

              {/* Breakdown & Triage */}
              <section className="space-y-4">
                <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
                  <h2 className="text-base font-semibold text-stone-950 mb-3">
                    Candidates by Type
                  </h2>
                  <div className="space-y-2">
                    {Object.entries(overview.typeCounts)
                      .sort((a, b) => b[1] - a[1])
                      .map(([type, count]) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setTypeFilter(type);
                            setActiveTab('candidates');
                          }}
                          className="flex w-full items-center justify-between rounded-md px-2.5 py-1.5 text-xs hover:bg-stone-100 cursor-pointer"
                        >
                          <span className="font-medium text-stone-700">{type}</span>
                          <span className="rounded bg-stone-200/80 px-2 py-0.5 font-mono font-semibold text-stone-800">
                            {count}
                          </span>
                        </button>
                      ))}
                  </div>
                </div>

                <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
                  <h2 className="text-base font-semibold text-stone-950 mb-3">
                    Mechanics Categories
                  </h2>
                  <div className="flex flex-wrap gap-1.5">
                    {overview.mechanicsSummary.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setSelectedMechanicId(m.id);
                          setActiveTab('mechanics');
                        }}
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium cursor-pointer ${
                          m.verified
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                            : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        {m.verified && <ShieldCheck className="h-3 w-3" />}
                        {m.name}
                        <span className="text-[10px] opacity-70">({m.count})</span>
                      </button>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        )}

        {/* CANDIDATES TAB */}
        {activeTab === 'candidates' && (
          <div className="space-y-4">
            {/* Filter Controls */}
            <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Filter className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={candSearch}
                    onChange={(e) => setCandSearch(e.target.value)}
                    placeholder="Filter candidates by name, path, marker, or summary..."
                    className="w-full rounded-lg border border-stone-200 bg-stone-50 py-1.5 pl-8 pr-3 text-xs text-stone-900 focus:border-amber-600 focus:bg-white focus:outline-none"
                  />
                </div>

                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700"
                >
                  <option value="all">All Types</option>
                  {projectTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>

                <select
                  value={docFilter}
                  onChange={(e) => setDocFilter(e.target.value)}
                  className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700"
                >
                  <option value="all">All Doc Levels</option>
                  <option value="existing">Existing Docs</option>
                  <option value="partial">Partial Docs</option>
                  <option value="thin">Thin Docs</option>
                  <option value="none">No Local Docs</option>
                </select>

                <select
                  value={mechanicFilter}
                  onChange={(e) => setMechanicFilter(e.target.value)}
                  className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700"
                >
                  <option value="all">All Mechanics</option>
                  {mechanics.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>

                <select
                  value={reviewFilter}
                  onChange={(e) => setReviewFilter(e.target.value as 'all' | ReviewStatus)}
                  className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700"
                >
                  <option value="all">All Triage States</option>
                  <option value="pending">Pending ({reviewStats.pending})</option>
                  <option value="keep">Keep ({reviewStats.keep})</option>
                  <option value="document">Document ({reviewStats.document})</option>
                  <option value="archive">Archive ({reviewStats.archive})</option>
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'name' | 'docs' | 'files')}
                  className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-700"
                >
                  <option value="name">Sort: Name</option>
                  <option value="docs">Sort: Doc Files</option>
                  <option value="files">Sort: Source Files</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={onlyKb}
                      onChange={(e) => setOnlyKb(e.target.checked)}
                      className="rounded border-stone-300 text-emerald-700 focus:ring-emerald-600"
                    />
                    Has Code-Grounded KB ({overview.withKbCount})
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={onlyAudit}
                      onChange={(e) => setOnlyAudit(e.target.checked)}
                      className="rounded border-stone-300 text-sky-700 focus:ring-sky-600"
                    />
                    Has Prior Audit ({overview.withAuditCount})
                  </label>
                </div>
                <div className="text-xs text-stone-500">
                  Showing <span className="font-semibold text-stone-900">{filteredCandidates.length}</span>{' '}
                  of {candidates.length} candidates
                </div>
              </div>
            </div>

            {/* Candidate Cards */}
            <div className="grid gap-3 md:grid-cols-2">
              {filteredCandidates.map((c) => {
                const revStatus = reviews[c.id]?.status ?? 'pending';
                const revMeta = REVIEW_BADGE[revStatus];
                const docMeta = DOC_BADGE[c.docCategory];
                const inBundle = bundleCandidates.some((b) => b.id === c.id);

                return (
                  <div
                    key={c.id}
                    className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 shadow-xs transition hover:border-amber-400"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => openDocument(c.profilePath)}
                            className="text-base font-semibold text-stone-950 hover:text-amber-800 text-left cursor-pointer"
                          >
                            {c.name}
                          </button>
                          <div className="mt-0.5 font-mono text-[11px] text-stone-500">
                            {c.sourcePath || c.id}
                          </div>
                        </div>
                        <span
                          className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-semibold ${revMeta.cls}`}
                        >
                          {revMeta.label}
                        </span>
                      </div>

                      {/* Badges */}
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <span className="rounded border border-stone-200 bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-700">
                          {c.type}
                        </span>
                        <span
                          className={`rounded border px-2 py-0.5 text-[11px] font-medium ${docMeta.cls}`}
                        >
                          {docMeta.label} ({c.docFilesCount})
                        </span>
                        {c.kbPath && (
                          <button
                            type="button"
                            onClick={() => openDocument(c.kbPath!)}
                            className="inline-flex items-center gap-1 rounded border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                          >
                            <CheckCircle2 className="h-3 w-3" />
                            Code-Grounded KB
                          </button>
                        )}
                        {c.priorAudit && (
                          <span className="rounded border border-sky-200 bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-800">
                            Prior Audit
                          </span>
                        )}
                      </div>

                      {/* Excerpt / Advisory */}
                      <p className="mt-2.5 line-clamp-2 text-xs leading-5 text-stone-600">
                        {c.excerpt || c.advisorySummary}
                      </p>

                      {/* Mechanics tags */}
                      {c.mechanics.length > 0 && (
                        <div className="mt-2.5 flex flex-wrap gap-1">
                          {c.mechanics.slice(0, 4).map((m) => (
                            <span
                              key={m}
                              className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-medium text-stone-600"
                            >
                              {m}
                            </span>
                          ))}
                          {c.mechanics.length > 4 && (
                            <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] text-stone-500">
                              +{c.mechanics.length - 4} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Footer actions */}
                    <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-2.5 text-xs">
                      <button
                        type="button"
                        onClick={() => handleToggleContextBundle(c)}
                        className={`rounded px-2 py-0.5 text-[11px] font-medium cursor-pointer ${
                          inBundle
                            ? 'bg-amber-100 text-amber-950 font-semibold'
                            : 'text-stone-500 hover:bg-stone-100'
                        }`}
                      >
                        {inBundle ? '✓ In LLM Bundle' : '+ Stage for Antigravity'}
                      </button>
                      <div className="flex items-center gap-2">
                        {c.kbPath && (
                          <button
                            type="button"
                            onClick={() => openDocument(c.kbPath!)}
                            className="font-medium text-emerald-800 hover:underline cursor-pointer"
                          >
                            Read KB →
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => openDocument(c.profilePath)}
                          className="font-semibold text-amber-800 hover:underline cursor-pointer"
                        >
                          Open Profile →
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* MECHANICS INDEX TAB */}
        {activeTab === 'mechanics' && (
          <div className="grid gap-6 lg:grid-cols-4">
            <aside className="rounded-xl border border-stone-200 bg-white p-3 shadow-xs h-fit">
              <div className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-stone-400">
                Categories
              </div>
              <div className="space-y-1">
                {mechanics.map((cat) => {
                  const active = cat.id === activeMechanicCategory?.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedMechanicId(cat.id)}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-medium transition cursor-pointer ${
                        active
                          ? 'bg-amber-900 text-white'
                          : 'text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        {cat.verified && (
                          <ShieldCheck
                            className={`h-3.5 w-3.5 shrink-0 ${
                              active ? 'text-emerald-300' : 'text-emerald-700'
                            }`}
                          />
                        )}
                        <span className="truncate">{cat.name}</span>
                      </span>
                      <span
                        className={`ml-2 rounded px-1.5 py-0.5 font-mono text-[10px] ${
                          active ? 'bg-amber-800 text-amber-100' : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {cat.entries.length}
                      </span>
                    </button>
                  );
                })}
              </div>
            </aside>

            <section className="lg:col-span-3 space-y-4">
              {activeMechanicCategory && (
                <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-bold text-stone-950">
                          {activeMechanicCategory.name}
                        </h2>
                        {activeMechanicCategory.verified ? (
                          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Code-Reviewed Evidence
                          </span>
                        ) : (
                          <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
                            Filename &amp; Folder Clues (Unverified)
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-stone-500">
                        {activeMechanicCategory.verified
                          ? 'These entries link to behavior verified in source code during the registry pass.'
                          : 'Click any file path badge to read the real file from your connected D:\\Development folder.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openDocument('handoff/projects/mechanics-index.md')}
                      className="text-xs font-medium text-amber-800 hover:underline cursor-pointer"
                    >
                      View Raw Index
                    </button>
                  </div>

                  <div className="mt-4 space-y-3">
                    {activeMechanicCategory.entries.map((entry, idx) => {
                      const cand = candidates.find((c) => c.id === entry.projectId);
                      return (
                        <div
                          key={`${entry.profilePath}-${idx}`}
                          className="rounded-lg border border-stone-200 bg-stone-50/60 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => openDocument(entry.profilePath)}
                              className="text-sm font-semibold text-stone-950 hover:text-amber-800 cursor-pointer"
                            >
                              {entry.projectName}
                            </button>
                            <button
                              type="button"
                              onClick={() => openDocument(entry.profilePath)}
                              className="text-xs font-medium text-amber-800 hover:underline cursor-pointer"
                            >
                              Open Profile →
                            </button>
                          </div>
                          {entry.description && (
                            <p className="mt-1.5 text-xs leading-5 text-stone-700">
                              {entry.description}
                            </p>
                          )}
                          {entry.clues.length > 0 && (
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {entry.clues.map((clue) => (
                                <button
                                  key={clue}
                                  type="button"
                                  onClick={() => handleOpenSourcePath(clue, cand?.sourcePath)}
                                  title="Click to read from connected D:\Development folder"
                                  className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-white px-2 py-0.5 font-mono text-[11px] text-emerald-950 hover:border-emerald-400 hover:bg-emerald-50 cursor-pointer"
                                >
                                  <FileCode2 className="h-3 w-3 text-emerald-700 shrink-0" />
                                  {clue}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {/* KNOWLEDGE BASE & AUDITS LIBRARY TAB */}
        {activeTab === 'library' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-xs">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    {
                      id: 'knowledge-base',
                      label: 'Knowledge Base (Source-Reviewed)',
                      icon: FileCode2,
                    },
                    { id: 'audit', label: 'Prior Audits', icon: Sparkles },
                    { id: 'reference', label: 'Guides, Specs & Architecture', icon: Layers },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = librarySection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLibrarySection(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        active
                          ? 'border-stone-900 bg-stone-900 text-white'
                          : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
              <input
                type="text"
                value={libraryQuery}
                onChange={(e) => setLibraryQuery(e.target.value)}
                placeholder="Filter documents..."
                className="w-full sm:w-64 rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs text-stone-900 focus:border-amber-600 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {filteredLibraryDocs.map((doc) => (
                <button
                  key={doc.path}
                  type="button"
                  onClick={() => openDocument(doc.path)}
                  className="flex flex-col justify-between rounded-xl border border-stone-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-400 cursor-pointer"
                >
                  <div>
                    <div className="text-sm font-semibold text-stone-950">{doc.title}</div>
                    <div className="mt-1 truncate font-mono text-[11px] text-stone-400">
                      {doc.path}
                    </div>
                    <p className="mt-2 line-clamp-3 text-xs leading-5 text-stone-600">
                      {doc.excerpt}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2 text-[11px] text-stone-500">
                    <span>{doc.wordCount.toLocaleString()} words</span>
                    <span className="font-semibold text-amber-800">Read →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ANTIGRAVITY & AI TAB */}
        {activeTab === 'antigravity' && (
          <AntigravityWorkspace
            candidates={candidates}
            bundleCandidates={bundleCandidates}
            bundleSourceFiles={bundleSourceFiles}
            onAddCandidate={(cand) =>
              setBundleCandidates((prev) =>
                prev.some((c) => c.id === cand.id) ? prev : [...prev, cand]
              )
            }
            onRemoveCandidate={(id) =>
              setBundleCandidates((prev) => prev.filter((c) => c.id !== id))
            }
            onRemoveSourceFile={(resolvedPath) =>
              setBundleSourceFiles((prev) => prev.filter((f) => f.resolvedPath !== resolvedPath))
            }
            onOpenRegisterModal={() => setRegisterModalOpen(true)}
            onNavigateDoc={(p) => openDocument(p)}
          />
        )}

        {/* GLOBAL SEARCH RESULTS TAB */}
        {activeTab === 'search' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-stone-900">
                {searching
                  ? 'Searching corpus...'
                  : `${searchHits.length} results for "${globalQuery.trim()}"`}
              </h2>
              <span className="text-xs text-stone-500">
                Searches candidates, code-grounded KB, audits, and architecture docs
              </span>
            </div>

            {!searching && searchHits.length === 0 && (
              <div className="rounded-xl border border-stone-200 bg-white p-8 text-center text-sm text-stone-500">
                <Archive className="mx-auto mb-2 h-6 w-6 text-stone-400" />
                No matching documents found in the Project Registry corpus.
              </div>
            )}

            <div className="space-y-2.5">
              {searchHits.map((hit) => (
                <button
                  key={hit.path}
                  type="button"
                  onClick={() => openDocument(hit.path)}
                  className="block w-full rounded-xl border border-stone-200 bg-white p-4 text-left shadow-xs transition hover:border-amber-400 cursor-pointer"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-stone-950">{hit.title}</div>
                    <span className="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600 capitalize">
                      {hit.section.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-stone-400">{hit.path}</div>
                  <p className="mt-2 text-xs leading-5 text-stone-600">{hit.snippet}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Document Reader Slide-Over */}
      {(activeDoc || docLoading || docError) && (
        <DocumentModal
          doc={activeDoc}
          loading={docLoading}
          error={docError}
          canGoBack={docStack.length > 1}
          review={activeDoc?.candidate ? reviews[activeDoc.candidate.id] : undefined}
          localRootHandle={localRootHandle}
          inContextBundle={
            activeDoc?.candidate
              ? bundleCandidates.some((b) => b.id === activeDoc.candidate!.id)
              : false
          }
          onToggleContextBundle={handleToggleContextBundle}
          onSaveReview={handleSaveReview}
          onOpenSourcePath={handleOpenSourcePath}
          onConnectLocalFolder={handleConnectLocalFolder}
          onProjectUpdated={async (targetPath) => {
            await fetchCorpus();
            await openDocument(targetPath, false);
          }}
          onBack={handleBackDoc}
          onNavigate={(p) => openDocument(p, true)}
          onClose={handleCloseDoc}
        />
      )}

      {/* Local Source File Viewer Modal */}
      {(sourceFile || sourceLoading || sourceError) && (
        <SourceFileModal
          file={sourceFile}
          loading={sourceLoading}
          error={sourceError}
          localRootName={localRootHandle?.name ?? null}
          onConnectFolder={handleConnectLocalFolder}
          onAddToContext={handleAddSourceToBundle}
          onClose={() => {
            setSourceFile(null);
            setSourceError(null);
          }}
        />
      )}

      {/* Register New Project Modal */}
      <RegisterProjectModal
        open={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
        onCreated={async (_cand, profilePath) => {
          await fetchCorpus();
          if (profilePath) {
            await openDocument(profilePath);
          }
        }}
      />
    </div>
  );
}
