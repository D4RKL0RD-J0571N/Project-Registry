import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { CorpusData } from './corpus.ts';

export interface RegisterProjectInput {
  name: string;
  sourcePath: string;
  type?: string;
  confidence?: string;
  description?: string;
  markers?: string[];
  mechanics?: Array<{ category: string; paths: string[] }>;
  codeReviewedNotes?: string;
  evidenceLevel?: string;
  kbContent?: string;
  humanDecision?: string;
  advisorySummary?: string;
}

export interface UpdateProjectInput {
  name?: string;
  sourcePath?: string;
  type?: string;
  confidence?: string;
  humanDecision?: string;
  description?: string;
  codeReviewedNotes?: string;
  evidenceLevel?: string;
  appendNote?: string;
  kbContent?: string;
  advisorySummary?: string;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 44);
}

function makeStableId(name: string, sourcePath: string): string {
  const slug = slugify(name) || 'project';
  const hash = crypto
    .createHash('sha1')
    .update(`${name}::${sourcePath}::${Date.now()}`)
    .digest('hex')
    .slice(0, 7);
  return `${slug}-${hash}`;
}

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function escapeTableCell(val: string): string {
  return val.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

export function registerProjectInCorpus(
  rootDir: string,
  corpus: CorpusData,
  input: RegisterProjectInput
): { id: string; profilePath: string; kbPath: string | null } {
  const name = (input.name ?? '').trim();
  const sourcePath = (input.sourcePath ?? '').trim();
  if (!name || !sourcePath) {
    throw new Error('Both name and sourcePath are required.');
  }

  const id = makeStableId(name, sourcePath);
  const profileRelPath = `handoff/projects/${id}.md`;
  const profileAbsPath = path.join(rootDir, profileRelPath);

  if (fs.existsSync(profileAbsPath)) {
    throw new Error(`Profile already exists for id ${id}`);
  }

  const type = (input.type ?? 'Game / software project').trim();
  const confidence = (input.confidence ?? 'High (agent/human registered)').trim();
  const humanDecision = (input.humanDecision ?? 'Pending').trim();
  const scanDate = todayIso();
  const markers = (input.markers ?? []).filter(Boolean);
  const advisory =
    (input.advisorySummary ?? '').trim() ||
    'Registered via Project Backpack; inspect source-grounded notes before reusing mechanics. Human decision pending.';

  const markersLine =
    markers.length > 0 ? markers.map((m) => `\`${m}\``).join(', ') : 'Registered manually / via agent';

  const mechanicsLines =
    input.mechanics && input.mechanics.length > 0
      ? input.mechanics
          .map(
            (m) =>
              `- **${m.category}:** ${m.paths.map((p) => `\`${p.trim()}\``).join(', ')}`
          )
          .join('\n')
      : '- No unverified filename clues recorded yet.';

  const codeReviewedBlock = input.codeReviewedNotes?.trim()
    ? `\n## Code-reviewed implementation notes\n\n**Evidence level:** ${
        input.evidenceLevel?.trim() || 'Source checked during registration'
      }\n\n${input.codeReviewedNotes.trim()}\n`
    : '';

  const slug = slugify(name) || id;
  let kbRelPath: string | null = null;
  if (input.kbContent?.trim()) {
    kbRelPath = `knowledge-base/projects/${slug}.md`;
    const kbAbsPath = path.join(rootDir, kbRelPath);
    if (fs.existsSync(kbAbsPath)) {
      kbRelPath = `knowledge-base/projects/${id}.md`;
    }
    const kbFinalAbs = path.join(rootDir, kbRelPath);
    fs.mkdirSync(path.dirname(kbFinalAbs), { recursive: true });
    const kbMarkdown = [
      `# ${name} — source-grounded notes`,
      '',
      `- **Candidate:** [${name}](../../${profileRelPath})`,
      `- **Source root:** \`${sourcePath}\``,
      `- **Evidence level:** ${input.evidenceLevel?.trim() || 'Source checked'}`,
      `- **Human keep/document decision:** ${humanDecision}.`,
      '',
      input.kbContent.trim(),
      '',
    ].join('\n');
    fs.writeFileSync(kbFinalAbs, kbMarkdown, 'utf8');
  }

  const profileMarkdown = [
    `# ${name}`,
    '',
    '## Registry fields',
    '',
    `- **Stable ID:** \`${id}\``,
    `- **Source path:** \`${sourcePath}\``,
    `- **Tentative type:** ${type}`,
    `- **Classification confidence:** ${confidence}`,
    `- **Human keep/document decision:** ${humanDecision}`,
    `- **Scan date:** ${scanDate}`,
    '',
    '## What the scan found',
    '',
    `- Project markers: ${markersLine}`,
    ...(kbRelPath ? [`- Code-grounded knowledge page: [${path.basename(kbRelPath)}](../../${kbRelPath})`] : []),
    '',
    '## Existing description and features',
    '',
    input.description?.trim() ||
      'No README excerpt provided yet. Add project overview or code-grounded notes.',
    codeReviewedBlock,
    '## Searchable system clues (unverified)',
    '',
    mechanicsLines,
    '',
    '## Documentation assessment',
    '',
    `- **Source documentation status:** ${
      kbRelPath ? 'Existing documentation: 1 knowledge-base record created' : 'Thin: registered profile only'
    }`,
    '- **Prior registry audit:** No matching audit found by name',
    '',
    '## Advisory preservation assessment',
    '',
    `- **Recommendation:** ${advisory}`,
    '- This is an advisory for your review, not a keep, delete, or documentation decision.',
    '',
    '## Open review items',
    '',
    '- Confirm reusable mechanics and verify source paths against local workspace.',
    '- Add your decision under **Human keep/document decision** after review.',
    '',
  ].join('\n');

  fs.mkdirSync(path.dirname(profileAbsPath), { recursive: true });
  fs.writeFileSync(profileAbsPath, profileMarkdown, 'utf8');

  // Update handoff/projects/index.md
  const indexAbsPath = path.join(rootDir, 'handoff/projects/index.md');
  if (fs.existsSync(indexAbsPath)) {
    let indexContent = fs.readFileSync(indexAbsPath, 'utf8');
    const nextCount = corpus.candidates.length + 1;
    indexContent = indexContent.replace(
      /Candidates:\s+\*\*\d+\*\*/,
      `Candidates: **${nextCount}**`
    );
    const docCell = kbRelPath
      ? 'Existing documentation: 1 files detected; code-grounded KB added'
      : 'Thin: 1 documentation files detected';
    const newRow = `| \`${id}\` | [${escapeTableCell(name)}](${id}.md) | ${escapeTableCell(
      type
    )} | ${escapeTableCell(docCell)} | No matching audit | ${escapeTableCell(advisory)} |`;
    indexContent = `${indexContent.trimEnd()}\n${newRow}\n`;
    fs.writeFileSync(indexAbsPath, indexContent, 'utf8');
  }

  return { id, profilePath: profileRelPath, kbPath: kbRelPath };
}

export function updateProjectInCorpus(
  rootDir: string,
  corpus: CorpusData,
  id: string,
  patch: UpdateProjectInput
): { id: string; profilePath: string; kbPath: string | null } {
  const candidate = corpus.candidates.find((c) => c.id === id);
  if (!candidate) {
    throw new Error(`Candidate "${id}" not found.`);
  }

  const profileAbsPath = path.join(rootDir, candidate.profilePath);
  if (!fs.existsSync(profileAbsPath)) {
    throw new Error(`Profile file missing for "${id}".`);
  }

  let content = fs.readFileSync(profileAbsPath, 'utf8');

  if (patch.name?.trim()) {
    content = content.replace(/^#\s+.+$/m, `# ${patch.name.trim()}`);
  }
  if (patch.sourcePath?.trim()) {
    content = content.replace(
      /-\s+\*\*Source path:\*\*\s+`[^`]+`/,
      `- **Source path:** \`${patch.sourcePath.trim()}\``
    );
  }
  if (patch.type?.trim()) {
    content = content.replace(
      /-\s+\*\*Tentative type:\*\*\s+.+/,
      `- **Tentative type:** ${patch.type.trim()}`
    );
  }
  if (patch.confidence?.trim()) {
    content = content.replace(
      /-\s+\*\*Classification confidence:\*\*\s+.+/,
      `- **Classification confidence:** ${patch.confidence.trim()}`
    );
  }
  if (patch.humanDecision?.trim()) {
    content = content.replace(
      /-\s+\*\*Human keep\/document decision:\*\*\s+.+/,
      `- **Human keep/document decision:** ${patch.humanDecision.trim()}`
    );
  }

  // Update scan/update date
  content = content.replace(/-\s+\*\*Scan date:\*\*\s+.+/, `- **Scan date:** ${todayIso()}`);

  if (patch.description?.trim()) {
    const descRegex = /(## Existing description and features\s+)([\s\S]*?)(?=\n##\s|$)/;
    if (descRegex.test(content)) {
      content = content.replace(descRegex, `$1${patch.description.trim()}\n\n`);
    } else {
      content += `\n## Existing description and features\n\n${patch.description.trim()}\n`;
    }
  }

  if (patch.codeReviewedNotes?.trim()) {
    const evidence = patch.evidenceLevel?.trim() || 'Source checked';
    const sectionBody = `## Code-reviewed implementation notes\n\n**Evidence level:** ${evidence}\n\n${patch.codeReviewedNotes.trim()}\n\n`;
    const crRegex = /## Code-reviewed implementation notes\s+[\s\S]*?(?=\n##\s|$)/;
    if (crRegex.test(content)) {
      content = content.replace(crRegex, sectionBody);
    } else if (/## (?:Other )?[Ss]earchable system clues/.test(content)) {
      content = content.replace(
        /(?=## (?:Other )?[Ss]earchable system clues)/,
        sectionBody
      );
    } else {
      content += `\n${sectionBody}`;
    }
  }

  if (patch.appendNote?.trim()) {
    const stamp = todayIso();
    const noteLine = `\n### Update (${stamp})\n\n${patch.appendNote.trim()}\n`;
    if (content.includes('## Open review items')) {
      content = content.replace(/(?=## Open review items)/, `${noteLine}\n`);
    } else {
      content += noteLine;
    }
  }

  if (patch.advisorySummary?.trim()) {
    content = content.replace(
      /-\s+\*\*Recommendation:\*\*\s+.+/,
      `- **Recommendation:** ${patch.advisorySummary.trim()}`
    );
  }

  fs.writeFileSync(profileAbsPath, content, 'utf8');

  // Update or create linked knowledge-base page
  let kbRelPath = candidate.kbPath;
  if (patch.kbContent?.trim()) {
    if (!kbRelPath) {
      const slug = slugify(patch.name || candidate.name) || candidate.id;
      kbRelPath = `knowledge-base/projects/${slug}.md`;
      if (fs.existsSync(path.join(rootDir, kbRelPath))) {
        kbRelPath = `knowledge-base/projects/${candidate.id}.md`;
      }
    }
    const kbAbsPath = path.join(rootDir, kbRelPath);
    fs.mkdirSync(path.dirname(kbAbsPath), { recursive: true });
    if (fs.existsSync(kbAbsPath)) {
      const existing = fs.readFileSync(kbAbsPath, 'utf8');
      const updatedKb = `${existing.trimEnd()}\n\n## Update (${todayIso()})\n\n${patch.kbContent.trim()}\n`;
      fs.writeFileSync(kbAbsPath, updatedKb, 'utf8');
    } else {
      const kbMarkdown = [
        `# ${patch.name?.trim() || candidate.name} — source-grounded notes`,
        '',
        `- **Candidate:** [${candidate.name}](../../${candidate.profilePath})`,
        `- **Source root:** \`${patch.sourcePath?.trim() || candidate.sourcePath}\``,
        `- **Evidence level:** ${patch.evidenceLevel?.trim() || 'Source checked'}`,
        `- **Human keep/document decision:** ${patch.humanDecision?.trim() || 'Pending'}.`,
        '',
        patch.kbContent.trim(),
        '',
      ].join('\n');
      fs.writeFileSync(kbAbsPath, kbMarkdown, 'utf8');
    }
  }

  // Update index.md row if name, type, or advisory changed
  if (patch.name?.trim() || patch.type?.trim() || patch.advisorySummary?.trim()) {
    const indexAbsPath = path.join(rootDir, 'handoff/projects/index.md');
    if (fs.existsSync(indexAbsPath)) {
      const lines = fs.readFileSync(indexAbsPath, 'utf8').split(/\r?\n/);
      const updatedLines = lines.map((line) => {
        if (!line.startsWith(`| \`${id}\` |`)) return line;
        const cols = line.split('|').slice(1, -1).map((c) => c.trim());
        if (cols.length < 6) return line;
        const nextName = patch.name?.trim() ? `[${escapeTableCell(patch.name.trim())}](${id}.md)` : cols[1];
        const nextType = patch.type?.trim() ? escapeTableCell(patch.type.trim()) : cols[2];
        const nextAdv = patch.advisorySummary?.trim()
          ? escapeTableCell(patch.advisorySummary.trim())
          : cols[5];
        return `| \`${id}\` | ${nextName} | ${nextType} | ${cols[3]} | ${cols[4]} | ${nextAdv} |`;
      });
      fs.writeFileSync(indexAbsPath, updatedLines.join('\n'), 'utf8');
    }
  }

  return { id, profilePath: candidate.profilePath, kbPath: kbRelPath };
}
