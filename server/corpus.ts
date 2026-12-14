import fs from 'node:fs';
import path from 'node:path';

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

export interface CorpusData {
  scanMeta: {
    root: string;
    date: string;
    reachableDirs: string;
    totalFiles: string;
    totalCandidates: number;
    kbPagesCount: number;
    auditsCount: number;
    referencesCount: number;
  };
  candidates: CandidateSummary[];
  mechanics: MechanicCategory[];
  documents: IndexedDocument[];
  docContents: Map<string, string>;
}

const EXCLUDED_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'src',
  'server',
  '.aistudio',
]);

function normalizeRelPath(p: string): string {
  return p.replace(/\\/g, '/').replace(/^\/+/, '');
}

function walkMarkdownFiles(rootDir: string, currentDir = rootDir): string[] {
  const results: string[] = [];
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.') && entry.name !== '.impeccable.md') continue;
    const fullPath = path.join(currentDir, entry.name);
    const relPath = normalizeRelPath(path.relative(rootDir, fullPath));
    if (entry.isDirectory()) {
      const topDir = relPath.split('/')[0];
      if (EXCLUDED_DIRS.has(topDir) || entry.name === '_working') continue;
      results.push(...walkMarkdownFiles(rootDir, fullPath));
    } else if (entry.isFile() && /\.md$/i.test(entry.name)) {
      results.push(relPath);
    }
  }
  return results;
}

function extractTitle(content: string, fallback: string): string {
  const match = content.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function stripMarkdownSnippet(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^#+\s*/gm, '')
    .replace(/[*_>|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function classifyDocSection(relPath: string): IndexedDocument['section'] {
  if (
    relPath.startsWith('handoff/projects/') &&
    !relPath.endsWith('/index.md') &&
    !relPath.endsWith('/mechanics-index.md') &&
    !relPath.endsWith('/verified-implementations.md')
  ) {
    return 'candidate';
  }
  if (relPath.startsWith('knowledge-base/')) {
    return 'knowledge-base';
  }
  if (
    /_audit(_plan)?\.md$/i.test(relPath) ||
    /audit_report\.md$/i.test(relPath) ||
    relPath === 'audit_progress.md' ||
    relPath.startsWith('handoff/source-notes/audits/')
  ) {
    return 'audit';
  }
  return 'reference';
}

function classifyDocCoverage(status: string): CandidateSummary['docCategory'] {
  const lower = status.toLowerCase();
  if (lower.startsWith('missing')) return 'none';
  if (lower.startsWith('thin')) return 'thin';
  if (lower.startsWith('partial')) return 'partial';
  return 'existing';
}

function parseDocCount(status: string): number {
  const m = status.match(/(\d+)\s+documentation\s+files/i);
  return m ? parseInt(m[1], 10) : 0;
}

function parseKbLinks(docContents: Map<string, string>): Map<string, string> {
  const candidateIdToKb = new Map<string, string>();
  for (const [relPath, content] of docContents.entries()) {
    if (!relPath.startsWith('knowledge-base/projects/')) continue;
    const matches = content.matchAll(/\.\.\/\.\.\/handoff\/projects\/([a-z0-9-]+)\.md/gi);
    for (const m of matches) {
      candidateIdToKb.set(m[1], relPath);
    }
  }
  return candidateIdToKb;
}

function parseMechanicsIndex(
  content: string,
  candidateIdSet: Set<string>
): { categories: MechanicCategory[]; candidateMechanics: Map<string, string[]> } {
  const categories: MechanicCategory[] = [];
  const candidateMechanics = new Map<string, string[]>();
  const lines = content.split(/\r?\n/);

  let currentCategory: MechanicCategory | null = null;

  for (const line of lines) {
    const headingMatch = line.match(/^##\s+(.+)$/);
    if (headingMatch) {
      const name = headingMatch[1].trim();
      const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      currentCategory = {
        id,
        name,
        verified: name.toLowerCase().includes('code-reviewed'),
        entries: [],
      };
      categories.push(currentCategory);
      continue;
    }

    if (!currentCategory) continue;
    const itemMatch = line.match(/^-\s+\[([^\]]+)\]\(([^)]+)\)\s+[—-]\s+(.+)$/);
    if (itemMatch) {
      const projectName = itemMatch[1].trim();
      const targetFile = itemMatch[2].trim();
      const rawDesc = itemMatch[3].trim();
      const projectId = targetFile.replace(/\.md$/i, '');
      const profilePath = `handoff/projects/${targetFile}`;

      const backtickClues = [...rawDesc.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
      currentCategory.entries.push({
        projectName,
        projectId: candidateIdSet.has(projectId) ? projectId : null,
        profilePath,
        clues: backtickClues,
        description: backtickClues.length > 0 && !currentCategory.verified ? '' : rawDesc,
        verified: currentCategory.verified,
      });

      if (candidateIdSet.has(projectId)) {
        const list = candidateMechanics.get(projectId) ?? [];
        if (!list.includes(currentCategory.name)) {
          list.push(currentCategory.name);
        }
        candidateMechanics.set(projectId, list);
      }
    }
  }

  return { categories, candidateMechanics };
}

function parseCandidateProfile(
  id: string,
  profilePath: string,
  content: string,
  indexRow: {
    name: string;
    type: string;
    docStatus: string;
    priorAudit: boolean;
    advisorySummary: string;
  },
  kbPath: string | null,
  mechanics: string[]
): CandidateSummary {
  const sourcePathMatch = content.match(/-\s+\*\*Source path:\*\*\s+`([^`]+)`/);
  const confidenceMatch = content.match(/-\s+\*\*Classification confidence:\*\*\s+(.+)/);
  const sourceFilesMatch = content.match(/-\s+Source-like files in scannable subtree:\s+(\d+)/);
  const markersMatch = content.match(/-\s+Project markers:\s+(.+)/);
  const evidenceLevelMatch = content.match(/\*\*Evidence level:\*\*\s+(.+)/);

  const markers: string[] = [];
  if (markersMatch) {
    for (const m of markersMatch[1].matchAll(/`([^`]+)`/g)) {
      markers.push(m[1]);
    }
  }

  const auditPaths: string[] = [];
  const auditSectionMatches = content.matchAll(/\(([^)]*source-notes\/audits\/[^)]+\.md)\)/gi);
  for (const m of auditSectionMatches) {
    const resolved = normalizeRelPath(path.posix.join('handoff/projects', m[1]));
    if (!auditPaths.includes(resolved)) {
      auditPaths.push(resolved);
    }
  }

  // Extract README excerpt or Existing description for preview
  const blockquoteMatch = content.match(/^>\s+(.+)$/m);
  let excerpt = '';
  if (blockquoteMatch) {
    excerpt = stripMarkdownSnippet(blockquoteMatch[1]).slice(0, 220);
  } else {
    const descMatch = content.match(/## Existing description and features\s+([\s\S]*?)(?=\n##\s|$)/);
    if (descMatch) {
      excerpt = stripMarkdownSnippet(descMatch[1]).slice(0, 220);
    }
  }

  return {
    id,
    name: indexRow.name,
    profilePath,
    sourcePath: sourcePathMatch ? sourcePathMatch[1].trim() : '',
    type: indexRow.type,
    confidence: confidenceMatch ? confidenceMatch[1].trim() : 'Unknown',
    docStatus: indexRow.docStatus,
    docCategory: classifyDocCoverage(indexRow.docStatus),
    docFilesCount: parseDocCount(indexRow.docStatus),
    sourceFilesCount: sourceFilesMatch ? parseInt(sourceFilesMatch[1], 10) : 0,
    priorAudit: indexRow.priorAudit,
    auditPaths,
    kbPath,
    advisorySummary: indexRow.advisorySummary,
    markers,
    mechanics,
    hasCodeReviewedNotes: content.includes('## Code-reviewed implementation notes'),
    evidenceLevel: evidenceLevelMatch ? evidenceLevelMatch[1].trim() : null,
    excerpt,
  };
}

export function loadCorpus(rootDir: string): CorpusData {
  const mdFiles = walkMarkdownFiles(rootDir);
  const docContents = new Map<string, string>();

  for (const relPath of mdFiles) {
    try {
      const content = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
      docContents.set(relPath, content);
    } catch {
      // Skip unreadable file
    }
  }

  const kbMap = parseKbLinks(docContents);
  const indexContent = docContents.get('handoff/projects/index.md') ?? '';
  const candidateRows = new Map<
    string,
    {
      name: string;
      profileFile: string;
      type: string;
      docStatus: string;
      priorAudit: boolean;
      advisorySummary: string;
    }
  >();

  for (const line of indexContent.split(/\r?\n/)) {
    if (!line.startsWith('| `')) continue;
    const cols = line
      .split('|')
      .slice(1, -1)
      .map((c) => c.trim());
    if (cols.length < 6) continue;
    const id = cols[0].replace(/`/g, '');
    const linkMatch = cols[1].match(/\[([^\]]+)\]\(([^)]+)\)/);
    const name = linkMatch ? linkMatch[1].trim() : cols[1];
    const profileFile = linkMatch ? linkMatch[2].trim() : `${id}.md`;
    const type = cols[2];
    const docStatus = cols[3];
    const priorAudit = cols[4].toLowerCase() === 'yes';
    const advisorySummary = stripMarkdownSnippet(cols[5]);
    candidateRows.set(id, { name, profileFile, type, docStatus, priorAudit, advisorySummary });
  }

  const candidateIdSet = new Set(candidateRows.keys());
  const mechanicsContent = docContents.get('handoff/projects/mechanics-index.md') ?? '';
  const { categories: mechanics, candidateMechanics } = parseMechanicsIndex(
    mechanicsContent,
    candidateIdSet
  );

  const candidates: CandidateSummary[] = [];
  for (const [id, row] of candidateRows.entries()) {
    const profilePath = `handoff/projects/${row.profileFile}`;
    const content = docContents.get(profilePath) ?? '';
    candidates.push(
      parseCandidateProfile(
        id,
        profilePath,
        content,
        row,
        kbMap.get(id) ?? null,
        candidateMechanics.get(id) ?? []
      )
    );
  }

  const documents: IndexedDocument[] = [];
  let kbPagesCount = 0;
  let auditsCount = 0;
  let referencesCount = 0;

  for (const [relPath, content] of docContents.entries()) {
    const section = classifyDocSection(relPath);
    if (section === 'knowledge-base' && relPath.startsWith('knowledge-base/projects/')) {
      kbPagesCount += 1;
    } else if (section === 'audit') {
      auditsCount += 1;
    } else if (section === 'reference') {
      referencesCount += 1;
    }
    const title = extractTitle(content, path.basename(relPath, path.extname(relPath)));
    const plain = stripMarkdownSnippet(content);
    documents.push({
      path: relPath,
      title,
      section,
      wordCount: plain ? plain.split(/\s+/).length : 0,
      excerpt: plain.slice(0, 200),
    });
  }

  const scanReport = docContents.get('handoff/scan-report.md') ?? '';
  const rootMatch = scanReport.match(/\*\*Root:\*\*\s+`([^`]+)`/);
  const dateMatch = scanReport.match(/\*\*Scan date:\*\*\s+([^\s\n]+)/);
  const dirsMatch = scanReport.match(/\*\*Reachable directories enumerated:\*\*\s+([^\s\n]+)/);
  const filesMatch = scanReport.match(/\*\*Files enumerated:\*\*\s+([^\s\n]+)/);

  return {
    scanMeta: {
      root: rootMatch ? rootMatch[1] : 'D:\\Development',
      date: dateMatch ? dateMatch[1] : '2026-12-10',
      reachableDirs: dirsMatch ? dirsMatch[1] : '203,105',
      totalFiles: filesMatch ? filesMatch[1] : '2,047,875',
      totalCandidates: candidates.length,
      kbPagesCount,
      auditsCount,
      referencesCount,
    },
    candidates,
    mechanics,
    documents,
    docContents,
  };
}

export function searchCorpus(corpus: CorpusData, rawQuery: string, limit = 40): SearchHit[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];
  const terms = query.split(/\s+/).filter(Boolean);
  const hits: SearchHit[] = [];

  for (const doc of corpus.documents) {
    const content = corpus.docContents.get(doc.path);
    if (!content) continue;
    const titleLower = doc.title.toLowerCase();
    const pathLower = doc.path.toLowerCase();
    const contentLower = content.toLowerCase();

    let allMatch = true;
    let score = 0;

    for (const term of terms) {
      const inTitle = titleLower.includes(term);
      const inPath = pathLower.includes(term);
      const firstBodyIdx = contentLower.indexOf(term);
      if (!inTitle && !inPath && firstBodyIdx === -1) {
        allMatch = false;
        break;
      }
      if (inTitle) score += 25;
      if (inPath) score += 10;
      if (firstBodyIdx !== -1) {
        score += 5;
        // Count a few extra occurrences up to 5
        let idx = firstBodyIdx;
        let occ = 0;
        while (idx !== -1 && occ < 5) {
          occ += 1;
          idx = contentLower.indexOf(term, idx + term.length);
        }
        score += occ * 2;
      }
    }

    if (!allMatch) continue;

    if (doc.section === 'knowledge-base') score += 8;
    if (doc.section === 'candidate') score += 6;

    // Extract snippet around first matching term
    const firstTerm = terms[0];
    const matchPos = contentLower.indexOf(firstTerm);
    let snippet = doc.excerpt;
    if (matchPos !== -1) {
      const start = Math.max(0, matchPos - 80);
      const end = Math.min(content.length, matchPos + 160);
      snippet =
        (start > 0 ? '...' : '') +
        stripMarkdownSnippet(content.slice(start, end)) +
        (end < content.length ? '...' : '');
    }

    let candidateId: string | undefined;
    if (doc.section === 'candidate') {
      candidateId = path.basename(doc.path, '.md');
    }

    hits.push({
      path: doc.path,
      title: doc.title,
      section: doc.section,
      score,
      snippet,
      candidateId,
    });
  }

  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, limit);
}
