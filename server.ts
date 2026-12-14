import express from 'express';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { loadCorpus, searchCorpus, type CorpusData } from './server/corpus.ts';
import {
  registerProjectInCorpus,
  updateProjectInCorpus,
  type RegisterProjectInput,
  type UpdateProjectInput,
} from './server/registryWriter.ts';
import { buildProjectContextBundle, createMcpHandler } from './server/mcp.ts';

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT_DIR = process.cwd();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  let corpus: CorpusData = loadCorpus(ROOT_DIR);
  const getCorpus = () => corpus;
  const reloadCorpus = () => {
    corpus = loadCorpus(ROOT_DIR);
    return corpus;
  };

  // Agent discovery / llms.txt
  app.get('/llms.txt', (req, res) => {
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    res.type('text/plain; charset=utf-8').send(
      [
        '# Project Backpack — D:\\Development Project Registry',
        '',
        `Total registered candidates: ${corpus.candidates.length}`,
        `Code-grounded knowledge-base pages: ${corpus.scanMeta.kbPagesCount}`,
        '',
        '## MCP Server (for Antigravity, Cursor, Claude Code, Gemini CLI)',
        `- Endpoint: ${baseUrl}/mcp (HTTP JSON-RPC 2.0)`,
        '- Tools: search_registry, list_candidates, get_project_context, get_mechanics_index, read_corpus_doc, register_project, update_project',
        '',
        '## REST Endpoints',
        `- GET ${baseUrl}/api/overview`,
        `- GET ${baseUrl}/api/candidates?q=...&type=...&onlyKb=true`,
        `- GET ${baseUrl}/api/search?q=...`,
        `- GET ${baseUrl}/api/context/:id`,
        `- GET ${baseUrl}/api/doc?path=...`,
        `- POST ${baseUrl}/api/projects (register a new project)`,
        `- PATCH /api/projects/:id (update an existing project or add KB notes)`,
        '',
        '## Evidence Rules',
        '- Preserve distinction between "Source checked" (code-reviewed KB), "Documentation only", and "Unverified clue" (filename clues).',
        '- Never invent mechanics not confirmed in source code or documentation.',
      ].join('\n')
    );
  });

  // MCP JSON-RPC 2.0 endpoint for Antigravity
  const mcpHandler = createMcpHandler(getCorpus, reloadCorpus, ROOT_DIR);
  app.get('/mcp', mcpHandler);
  app.post('/mcp', mcpHandler);

  app.get('/api/overview', (_req, res) => {
    const typeCounts: Record<string, number> = {};
    const docCounts: Record<string, number> = {};
    let withKbCount = 0;
    let withAuditCount = 0;

    for (const c of corpus.candidates) {
      typeCounts[c.type] = (typeCounts[c.type] ?? 0) + 1;
      docCounts[c.docCategory] = (docCounts[c.docCategory] ?? 0) + 1;
      if (c.kbPath) withKbCount += 1;
      if (c.priorAudit) withAuditCount += 1;
    }

    res.json({
      scanMeta: corpus.scanMeta,
      typeCounts,
      docCounts,
      withKbCount,
      withAuditCount,
      mechanicsSummary: corpus.mechanics.map((m) => ({
        id: m.id,
        name: m.name,
        verified: m.verified,
        count: m.entries.length,
      })),
      featuredGuides: [
        {
          title: 'Project Backpack Handoff',
          path: 'handoff/README.md',
          description: 'How the inventory is organized, scan scope, and review rules.',
        },
        {
          title: 'RPG Mechanics Implementation Guide',
          path: 'handoff/RPG_MECHANICS_IMPLEMENTATION_GUIDE.md',
          description: 'Implementation patterns distilled from the RPG prototypes.',
        },
        {
          title: 'Verified Implementations',
          path: 'handoff/projects/verified-implementations.md',
          description: 'Summaries grounded in source code or documentation with mismatches flagged.',
        },
        {
          title: 'Code-Grounded Knowledge Base',
          path: 'knowledge-base/README.md',
          description: 'Source-reviewed deep dives covering candidate profiles.',
        },
        {
          title: 'RPG Systems Index',
          path: 'knowledge-base/rpg/index.md',
          description: 'Cross-project observations on progression, combat, saves, and dialogue.',
        },
        {
          title: 'Recursive Scan Report',
          path: 'handoff/scan-report.md',
          description: 'Coverage metrics across 203,105 directories and 2,047,875 files.',
        },
        {
          title: 'Code Encyclopedia',
          path: 'code_encyclopedia.md',
          description: 'Reference encyclopedia of reusable scripts and components.',
        },
        {
          title: 'Backpack Inventory Design Spec',
          path: 'docs/superpowers/specs/2026-12-10-project-backpack-inventory-design.md',
          description: 'Original specification for the Project Backpack corpus and UI.',
        },
      ],
    });
  });

  app.get('/api/candidates', (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
    const type = typeof req.query.type === 'string' ? req.query.type : '';
    const docCategory = typeof req.query.docCategory === 'string' ? req.query.docCategory : '';
    const mechanic = typeof req.query.mechanic === 'string' ? req.query.mechanic : '';
    const onlyKb = req.query.onlyKb === 'true';
    const onlyAudit = req.query.onlyAudit === 'true';

    const filtered = corpus.candidates.filter((c) => {
      if (type && c.type !== type) return false;
      if (docCategory && c.docCategory !== docCategory) return false;
      if (onlyKb && !c.kbPath) return false;
      if (onlyAudit && !c.priorAudit) return false;
      if (mechanic && !c.mechanics.includes(mechanic)) return false;
      if (q) {
        const haystack = [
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
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    res.json({ candidates: filtered, total: corpus.candidates.length });
  });

  app.get('/api/mechanics', (_req, res) => {
    res.json({ categories: corpus.mechanics });
  });

  app.get('/api/documents', (req, res) => {
    const section = typeof req.query.section === 'string' ? req.query.section : '';
    const docs = section
      ? corpus.documents.filter((d) => d.section === section)
      : corpus.documents;
    res.json({ documents: docs });
  });

  app.get('/api/search', (req, res) => {
    const q = typeof req.query.q === 'string' ? req.query.q : '';
    const hits = searchCorpus(corpus, q);
    res.json({ query: q, hits });
  });

  app.get('/api/doc', (req, res) => {
    const rawPath = typeof req.query.path === 'string' ? req.query.path : '';
    if (!rawPath) {
      res.status(400).json({ error: 'Missing path query parameter' });
      return;
    }

    const normalized = rawPath.replace(/\\/g, '/').replace(/^\/+/, '');
    const resolved = path.resolve(ROOT_DIR, normalized);
    if (!resolved.startsWith(ROOT_DIR + path.sep)) {
      res.status(403).json({ error: 'Invalid path' });
      return;
    }

    const content = corpus.docContents.get(normalized);
    if (content === undefined) {
      res.status(404).json({ error: 'Document not found in corpus', path: normalized });
      return;
    }

    const meta = corpus.documents.find((d) => d.path === normalized);
    const candidate =
      meta?.section === 'candidate'
        ? corpus.candidates.find((c) => c.profilePath === normalized) ?? null
        : corpus.candidates.find((c) => c.kbPath === normalized) ?? null;

    res.json({
      path: normalized,
      title: meta?.title ?? path.basename(normalized),
      section: meta?.section ?? 'reference',
      wordCount: meta?.wordCount ?? 0,
      content,
      candidate,
    });
  });

  // Full context bundle for a candidate project (for Antigravity & Context Backpack)
  app.get('/api/context/:id', (req, res) => {
    const bundle = buildProjectContextBundle(corpus, req.params.id);
    if (!bundle) {
      res.status(404).json({ error: `Project "${req.params.id}" not found` });
      return;
    }
    res.json(bundle);
  });

  // Register a new project into the Markdown corpus
  app.post('/api/projects', (req, res) => {
    try {
      const input = req.body as RegisterProjectInput;
      const result = registerProjectInCorpus(ROOT_DIR, corpus, input);
      const nextCorpus = reloadCorpus();
      const created = nextCorpus.candidates.find((c) => c.id === result.id) ?? null;
      res.status(201).json({ ...result, candidate: created });
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Failed to register project',
      });
    }
  });

  // Update an existing project profile or KB record
  app.patch('/api/projects/:id', (req, res) => {
    try {
      const patch = req.body as UpdateProjectInput;
      const result = updateProjectInCorpus(ROOT_DIR, corpus, req.params.id, patch);
      const nextCorpus = reloadCorpus();
      const updated = nextCorpus.candidates.find((c) => c.id === result.id) ?? null;
      res.json({ ...result, candidate: updated });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update project';
      res.status(message.includes('not found') ? 404 : 400).json({ error: message });
    }
  });

  // Export current corpus Markdown files for GitHub sync
  app.get('/api/export-corpus', (_req, res) => {
    const files: Record<string, string> = {};
    for (const [relPath, content] of corpus.docContents.entries()) {
      if (
        relPath.startsWith('handoff/projects/') ||
        relPath.startsWith('knowledge-base/projects/')
      ) {
        files[relPath] = content;
      }
    }
    res.json({
      exportedAt: new Date().toISOString(),
      totalCandidates: corpus.candidates.length,
      files,
    });
  });

  // Gemini server-side Game Architect / Mechanic Synthesizer
  app.post('/api/ai/synthesize', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in server environment.',
      });
      return;
    }

    const { prompt, candidateIds = [], sourceSnippets = [] } = req.body as {
      prompt?: string;
      candidateIds?: string[];
      sourceSnippets?: Array<{ path: string; content: string }>;
    };

    if (!prompt?.trim()) {
      res.status(400).json({ error: 'Prompt is required.' });
      return;
    }

    const contextSections: string[] = [];
    for (const cid of candidateIds.slice(0, 6)) {
      const bundle = buildProjectContextBundle(corpus, cid);
      if (!bundle) continue;
      contextSections.push(
        `### Candidate: ${bundle.candidate.name} (${bundle.candidate.id})\nSource root: ${bundle.candidate.sourcePath}\n\n${bundle.profileContent}`
      );
      if (bundle.kbContent) {
        contextSections.push(`#### Code-Grounded KB for ${bundle.candidate.name}\n${bundle.kbContent}`);
      }
    }

    for (const snippet of sourceSnippets.slice(0, 8)) {
      contextSections.push(
        `### Local Source File: ${snippet.path}\n\`\`\`\n${snippet.content.slice(0, 12000)}\n\`\`\``
      );
    }

    const systemInstruction = [
      'You are a senior game systems architect helping the user and Antigravity build new games using their Project Backpack registry.',
      'Strictly distinguish between confirmed code behavior ("Source checked" / provided local source files), documentation claims, and unverified clues.',
      'Cite exact project names and file paths from the provided context. Produce concrete, modular, production-ready architecture, code adaptations, or registry documentation as requested.',
    ].join('\n');

    const fullContents =
      contextSections.length > 0
        ? `## Selected Registry & Local Source Context\n\n${contextSections.join('\n\n---\n\n')}\n\n## Request\n${prompt.trim()}`
        : prompt.trim();

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: fullContents,
        config: {
          systemInstruction,
        },
      });

      res.json({
        text: response.text ?? '',
        model: 'gemini-4-hydrogen',
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gemini synthesis failed';
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(ROOT_DIR, 'dist');
    app.use(express.static(distDir));
    app.use((_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, HOST, () => {
    console.log(`Project Backpack server running at http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
