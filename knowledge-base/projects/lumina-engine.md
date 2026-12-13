# Lumina Engine — source-grounded orchestration notes

- **Candidates:** [Lumina Automated Context-Aware Engagement & Compliance Engine](../../handoff/projects/lumina-automated-context-aware-engagement-com-a58ebc2.md) and [LuminaEngine](../../handoff/projects/luminaengine-d3e15b2.md)
- **Source roots:** `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine` and `Dialogue Labs Development\LuminaEngine`
- **Reviewed scope:** API orchestration, prompt layers, lexical and semantic checks, context retrieval, redaction, audit logging, and Supabase Edge Function
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending for both registry candidates.

The two candidate folders contain the same 53 Python/JavaScript/TypeScript source files by relative path and SHA-256 in the comparison performed for this review. One set of notes therefore covers the shared implementation; this does not decide whether either folder should be kept.

## Python orchestration flow

The request accepts user input, a domain, optional RAG context, and a streaming flag. The endpoint pre-scans user input, optionally runs a semantic scope classifier, redacts the input and retrieved context, composes a three-layer prompt (universal rules, domain configuration, and context), calls an OpenAI-compatible model or mock response, checks the generated output, retries rejected output up to two times, measures domain leakage, records metrics, and writes an audit record.

Source: `backend\app\api\v1\endpoints\orchestrate.py`, `backend\app\core\prompts.py`, and `backend\app\core\guardrail.py`.

```python
safe_user_input = redactor.redact(request.user_input)
retrieved_context = request.rag_context
if not retrieved_context:
    retrieved_context = await rag_engine.retrieve_context(safe_user_input, request.domain_name)
retrieved_context = redactor.redact(retrieved_context)

system_prompt = prompt_engine.compose_prompt(
    domain_name=request.domain_name,
    rag_context=retrieved_context
)
```

## Context, checks, and audit state

- `RAGEngine` uses a small in-memory mock knowledge base and keyword/tag scoring; the code labels vector search as a future production replacement.
- `GuardrailEngine` applies ordered keyword and domain-signature checks. `SemanticScanner` calls an LLM classifier when configured, but returns in-scope when there is no client or when its request raises an exception.
- `PIIRedactor` masks regex matches for email, phone, and simple 16-digit card patterns in input and retrieved context.
- The Python audit logger writes request input, RAG context, the full composed prompt, and response text to daily JSONL. The review does not establish retention or redaction policy for those logs.

## Supabase deployment implementation

The repository also contains `supabase\functions\lumina-api\index.ts`, matching the migration documents. That edge function routes ping, domain, compliance, and orchestration requests, calls the configured LM Studio-compatible endpoint, and scans input and output with its own guardrail implementation. Its inspected orchestration path does not use the Python semantic scanner, RAG retrieval, PII redactor, output-retry loop, bleed-through evaluator, or Python audit logger. It returns constant latency/token values and a fixed non-bleeding result; its `stream` option produces two preassembled events after the model response rather than forwarding live tokens.

This is a material difference between the Python implementation and the deployed Edge Function source; treat migration claims as documentation until the intended runtime and feature parity are confirmed.

## Reuse inference

The layered prompt, request pipeline, and explicit guardrail stages are useful architecture patterns for a future AI project-search app. Keep knowledge retrieval and domain rules inspectable, distinguish deterministic checks from model judgments, and decide what raw prompt data may be logged before carrying over the audit pattern.

## Test evidence

Backend and frontend test files exist in both folders. Their assertions were not read and tests were not run in this review.
