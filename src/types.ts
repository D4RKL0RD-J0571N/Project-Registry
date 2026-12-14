export interface ScanMeta {
  root: string;
  date: string;
  reachableDirs: string;
  totalFiles: string;
  totalCandidates: number;
  kbPagesCount: number;
  auditsCount: number;
  referencesCount: number;
}

export interface FeaturedGuide {
  title: string;
  path: string;
  description: string;
}

export interface OverviewResponse {
  scanMeta: ScanMeta;
  typeCounts: Record<string, number>;
  docCounts: Record<string, number>;
  withKbCount: number;
  withAuditCount: number;
  mechanicsSummary: Array<{
    id: string;
    name: string;
    verified: boolean;
    count: number;
  }>;
  featuredGuides: FeaturedGuide[];
}

export interface CandidateSummary {
  id: string;
  name: string;
  profilePath: string;
  sourcePath: string;
  type: string;
  confidence: string;
  docStatus: string;
  docCategory: 'none' | 'thin' | 'partial' | 'existing';
  docFilesCount: number;
  sourceFilesCount: number;
  priorAudit: boolean;
  auditPaths: string[];
  kbPath: string | null;
  advisorySummary: string;
  markers: string[];
  mechanics: string[];
  hasCodeReviewedNotes: boolean;
  evidenceLevel: string | null;
  excerpt: string;
}

export interface MechanicEntry {
  projectName: string;
  projectId: string | null;
  profilePath: string;
  clues: string[];
  description: string;
  verified: boolean;
}

export interface MechanicCategory {
  id: string;
  name: string;
  verified: boolean;
  entries: MechanicEntry[];
}

export interface IndexedDocument {
  path: string;
  title: string;
  section: 'candidate' | 'knowledge-base' | 'audit' | 'reference';
  wordCount: number;
  excerpt: string;
}

export interface SearchHit {
  path: string;
  title: string;
  section: IndexedDocument['section'];
  score: number;
  snippet: string;
  candidateId?: string;
}

export interface DocumentPayload {
  path: string;
  title: string;
  section: IndexedDocument['section'];
  wordCount: number;
  content: string;
  candidate: CandidateSummary | null;
}

export type ReviewStatus = 'pending' | 'keep' | 'document' | 'archive';

export interface ReviewDecision {
  status: ReviewStatus;
  note: string;
  updatedAt: string;
}
