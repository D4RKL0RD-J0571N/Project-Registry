import type { Request, Response } from 'express';
import { searchCorpus, type CorpusData } from './corpus.ts';
import {
  registerProjectInCorpus,
  updateProjectInCorpus,
  type RegisterProjectInput,
  type UpdateProjectInput,
} from './registryWriter.ts';

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method: string;
  params?: Record<string, unknown>;
}

const MCP_TOOLS = [
  {
    name: 'search_registry',
    description:
      'Search across all registered projects, code-grounded knowledge base notes, mechanics index, and prior audits in the Project Registry.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search terms (e.g. "inventory", "echo reveal", "maze", "combat").' },
        limit: { type: 'number', description: 'Max results to return (default 20).' },
      },
      required: ['query'],
    },
  },
  {
    name: 'list_candidates',
    description:
      'List and filter project candidates in the registry by type, mechanic category, or whether they have code-grounded KB notes.',
    inputSchema: {
      type: 'object',
      properties: {
        type: { type: 'string', description: 'Optional project type filter (e.g. "Unity / C# project", "JavaScript / web project").' },
        mechanic: { type: 'string', description: 'Optional mechanic category name.' },
        onlyCodeReviewed: { type: 'boolean', description: 'Only return candidates with a code-grounded knowledge-base page.' },
      },
    },
  },
  {
    name: 'get_project_context',
    description:
      'Fetch the complete context bundle for a candidate project by ID: profile markdown, linked code-grounded KB markdown, audit paths, and exact source file references.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Candidate stable ID (e.g. "1daygame-9349fa3", "signal-breacher-991ce2d").' },
      },
      required: ['id'],
    },
  },
  {
    name: 'get_mechanics_index',
    description:
      'Browse reusable gameplay & software mechanics grouped by category, distinguishing code-reviewed patterns from unverified filename clues.',
    inputSchema: {
      type: 'object',
      properties: {
        category: { type: 'string', description: 'Optional category name or ID filter.' },
      },
    },
  },
  {
    name: 'read_corpus_doc',
    description: 'Read any Markdown document in the registry by relative path (e.g. "handoff/RPG_MECHANICS_IMPLEMENTATION_GUIDE.md").',
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Relative path to the Markdown document.' },
      },
      required: ['path'],
    },
  },
  {
    name: 'register_project',
    description:
      'Register a brand-new project in the Project Registry (creates profile markdown, updates index.md, and optionally creates a code-grounded knowledge-base entry).',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Project name.' },
        sourcePath: { type: 'string', description: 'Relative path under D:\\Development or repo path.' },
        type: { type: 'string', description: 'Project type (e.g. "Unity / C# project", "JavaScript / web project").' },
        description: { type: 'string', description: 'Project summary, core loop, and features.' },
        markers: { type: 'array', items: { type: 'string' }, description: 'Detected project markers (e.g. package.json, *.sln).' },
        codeReviewedNotes: { type: 'string', description: 'Source-checked implementation notes.' },
        kbContent: { type: 'string', description: 'Optional full code-grounded knowledge-base markdown with code excerpts.' },
      },
      required: ['name', 'sourcePath'],
    },
  },
  {
    name: 'update_project',
    description:
      'Update an existing project profile or append new code-grounded knowledge-base notes by candidate ID.',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Existing candidate stable ID.' },
        name: { type: 'string' },
        sourcePath: { type: 'string' },
        type: { type: 'string' },
        humanDecision: { type: 'string', description: 'Pending | Keep | Document | Archive' },
        description: { type: 'string' },
        codeReviewedNotes: { type: 'string' },
        appendNote: { type: 'string', description: 'Timestamped update note to append to the profile.' },
        kbContent: { type: 'string', description: 'Code-grounded markdown to create or append to the project KB page.' },
      },
      required: ['id'],
    },
  },
];

export function buildProjectContextBundle(corpus: CorpusData, id: string) {
  const candidate = corpus.candidates.find((c) => c.id === id);
  if (!candidate) return null;

  const profileContent = corpus.docContents.get(candidate.profilePath) ?? '';
  const kbContent = candidate.kbPath ? corpus.docContents.get(candidate.kbPath) ?? '' : null;
  const audits = candidate.auditPaths.map((p) => ({
    path: p,
    content: corpus.docContents.get(p) ?? '',
  }));

  return {
    candidate,
    profileContent,
    kbContent,
    audits,
  };
}

export function createMcpHandler(
  getCorpus: () => CorpusData,
  reloadCorpus: () => CorpusData,
  rootDir: string
) {
  return (req: Request, res: Response) => {
    if (req.method === 'GET') {
      const corpus = getCorpus();
      res.json({
        name: 'project-backpack-registry',
        version: '1.0.0',
        protocolVersion: '2024-11-05',
        description:
          'MCP endpoint for Project Backpack (D:\\Development Project Registry). Enables coding agents like Antigravity to search mechanics, read code-grounded notes, register new projects, and update existing profiles.',
        candidatesCount: corpus.candidates.length,
        tools: MCP_TOOLS,
      });
      return;
    }

    const body = req.body as JsonRpcRequest | undefined;
    if (!body || typeof body.method !== 'string') {
      res.status(400).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: 'Invalid JSON-RPC request' },
      });
      return;
    }

    const id = body.id ?? null;
    const params = body.params ?? {};
    const corpus = getCorpus();

    try {
      if (body.method === 'initialize') {
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            protocolVersion: '2024-11-05',
            capabilities: {
              tools: { listChanged: true },
              resources: { listChanged: false },
            },
            serverInfo: {
              name: 'project-backpack-registry',
              version: '1.0.0',
            },
          },
        });
        return;
      }

      if (body.method === 'notifications/initialized') {
        res.status(204).end();
        return;
      }

      if (body.method === 'tools/list') {
        res.json({
          jsonrpc: '2.0',
          id,
          result: { tools: MCP_TOOLS },
        });
        return;
      }

      if (body.method === 'resources/list') {
        res.json({
          jsonrpc: '2.0',
          id,
          result: {
            resources: [
              {
                uri: 'registry://overview',
                name: 'Project Registry Overview',
                mimeType: 'application/json',
              },
              {
                uri: 'registry://guide/rpg-mechanics',
                name: 'RPG Mechanics Implementation Guide',
                mimeType: 'text/markdown',
              },
              {
                uri: 'registry://index/mechanics',
                name: 'Mechanics and Implementation Search Index',
                mimeType: 'text/markdown',
              },
            ],
          },
        });
        return;
      }

      if (body.method === 'resources/read') {
        const uri = String(params.uri ?? '');
        let text = '';
        let mimeType = 'text/markdown';
        if (uri === 'registry://overview') {
          text = JSON.stringify(corpus.scanMeta, null, 2);
          mimeType = 'application/json';
        } else if (uri === 'registry://guide/rpg-mechanics') {
          text = corpus.docContents.get('handoff/RPG_MECHANICS_IMPLEMENTATION_GUIDE.md') ?? '';
        } else if (uri === 'registry://index/mechanics') {
          text = corpus.docContents.get('handoff/projects/mechanics-index.md') ?? '';
        } else {
          res.json({
            jsonrpc: '2.0',
            id,
            error: { code: -32602, message: `Unknown resource URI: ${uri}` },
          });
          return;
        }
        res.json({
          jsonrpc: '2.0',
          id,
          result: { contents: [{ uri, mimeType, text }] },
        });
        return;
      }

      if (body.method === 'tools/call') {
        const toolName = String(params.name ?? '');
        const args = (params.arguments ?? {}) as Record<string, unknown>;

        if (toolName === 'search_registry') {
          const query = String(args.query ?? '');
          const limit = typeof args.limit === 'number' ? args.limit : 20;
          const hits = searchCorpus(corpus, query, limit);
          res.json({
            jsonrpc: '2.0',
            id,
            result: {
              content: [{ type: 'text', text: JSON.stringify({ query, hits }, null, 2) }],
            },
          });
          return;
        }

        if (toolName === 'list_candidates') {
          const typeFilter = typeof args.type === 'string' ? args.type.toLowerCase() : '';
          const mechanicFilter =
            typeof args.mechanic === 'string' ? args.mechanic.toLowerCase() : '';
          const onlyKb = args.onlyCodeReviewed === true;
          const items = corpus.candidates
            .filter((c) => {
              if (typeFilter && !c.type.toLowerCase().includes(typeFilter)) return false;
              if (onlyKb && !c.kbPath) return false;
              if (
                mechanicFilter &&
                !c.mechanics.some((m) => m.toLowerCase().includes(mechanicFilter))
              ) {
                return false;
              }
              return true;
            })
            .map((c) => ({
              id: c.id,
              name: c.name,
              type: c.type,
              sourcePath: c.sourcePath,
              hasCodeGroundedKb: Boolean(c.kbPath),
              kbPath: c.kbPath,
              mechanics: c.mechanics,
            }));
          res.json({
            jsonrpc: '2.0',
            id,
            result: { content: [{ type: 'text', text: JSON.stringify(items, null, 2) }] },
          });
          return;
        }

        if (toolName === 'get_project_context') {
          const candId = String(args.id ?? '');
          const bundle = buildProjectContextBundle(corpus, candId);
          if (!bundle) {
            res.json({
              jsonrpc: '2.0',
              id,
              isError: true,
              result: {
                content: [{ type: 'text', text: `Candidate "${candId}" not found.` }],
                isError: true,
              },
            });
            return;
          }
          res.json({
            jsonrpc: '2.0',
            id,
            result: { content: [{ type: 'text', text: JSON.stringify(bundle, null, 2) }] },
          });
          return;
        }

        if (toolName === 'get_mechanics_index') {
          const catFilter = typeof args.category === 'string' ? args.category.toLowerCase() : '';
          const cats = catFilter
            ? corpus.mechanics.filter(
                (m) => m.id.includes(catFilter) || m.name.toLowerCase().includes(catFilter)
              )
            : corpus.mechanics;
          res.json({
            jsonrpc: '2.0',
            id,
            result: { content: [{ type: 'text', text: JSON.stringify(cats, null, 2) }] },
          });
          return;
        }

        if (toolName === 'read_corpus_doc') {
          const docPath = String(args.path ?? '').replace(/\\/g, '/').replace(/^\/+/, '');
          const content = corpus.docContents.get(docPath);
          if (content === undefined) {
            res.json({
              jsonrpc: '2.0',
              id,
              result: {
                isError: true,
                content: [{ type: 'text', text: `Document not found: ${docPath}` }],
              },
            });
            return;
          }
          res.json({
            jsonrpc: '2.0',
            id,
            result: { content: [{ type: 'text', text: content }] },
          });
          return;
        }

        if (toolName === 'register_project') {
          const created = registerProjectInCorpus(
            rootDir,
            corpus,
            args as unknown as RegisterProjectInput
          );
          reloadCorpus();
          res.json({
            jsonrpc: '2.0',
            id,
            result: {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({ status: 'registered', ...created }, null, 2),
                },
              ],
            },
          });
          return;
        }

        if (toolName === 'update_project') {
          const targetId = String(args.id ?? '');
          const updated = updateProjectInCorpus(
            rootDir,
            corpus,
            targetId,
            args as unknown as UpdateProjectInput
          );
          reloadCorpus();
          res.json({
            jsonrpc: '2.0',
            id,
            result: {
              content: [
                {
                  type: 'text',
                  text: JSON.stringify({ status: 'updated', ...updated }, null, 2),
                },
              ],
            },
          });
          return;
        }

        res.json({
          jsonrpc: '2.0',
          id,
          error: { code: -32601, message: `Unknown tool: ${toolName}` },
        });
        return;
      }

      res.json({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Method not found: ${body.method}` },
      });
    } catch (err) {
      res.status(500).json({
        jsonrpc: '2.0',
        id,
        error: {
          code: -32000,
          message: err instanceof Error ? err.message : 'Internal server error',
        },
      });
    }
  };
}
