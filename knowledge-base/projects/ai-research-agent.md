# ai-research-agent — source-grounded documentation pipeline notes

- **Candidate:** [ai-research-agent](../../handoff/projects/ai-research-agent-effb82f.md)
- **Source root:** `Tooling\New Quick Project\ai-research-agent`
- **Reviewed scope:** CLI pipeline, documentation crawler, chunk processor, vector index, LLM analysis, and report generation
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Research pipeline

The Click CLI exposes staged operations: crawl documentation, process raw Markdown, index processed chunks, analyze a platform, query the index, generate docs, and assemble a report. `DocCrawler` follows internal documentation links and saves cleaned page content. `DocProcessor` splits Markdown into token-bounded chunks with overlap and attaches source URL, title, section, category, chunk index, and hashes. `KnowledgeIndexer` embeds chunks with a sentence-transformer and stores them in ChromaDB. `Analyzer` retrieves relevant chunks for predefined API-analysis tasks and sends them to the configured LLM; the report generator combines those results into a structured Markdown report.

Source: `research_agent.py`, `core\crawler.py`, `core\processor.py`, `core\indexer.py`, `core\analyzer.py`, and `core\report_generator.py`.

```python
@cli.command()
@click.argument("platform")
def process(platform: str) -> None:
    """Process raw documentation into chunked, metadata-enriched format."""
    from core.processor import DocProcessor
    result = DocProcessor().process_platform(platform)
```

## Boundaries and reuse inference

- The indexer requires a local embedding model and ChromaDB; model/device configuration is separate from the pipeline stages.
- The project stores crawled and processed documentation per platform. Cached API documentation under `.cache/` was not read or copied into this registry.
- This is the closest existing implementation pattern for the future project backpack: crawl/source → normalize/chunk → index/retrieve → analyze → generate report. The backpack still needs code-aware parsing and provenance rules for local projects.

## Test evidence

Test source was not read; tests were not run in this review.
