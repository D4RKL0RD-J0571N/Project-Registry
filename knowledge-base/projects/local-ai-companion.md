# local-ai-companion — source-grounded conversational memory notes

- **Candidate:** [local-ai-companion](../../handoff/projects/local-ai-companion-97488a0.md)
- **Source root:** `Software Development\local-ai-companion`
- **Reviewed scope:** CLI conversation loop, persistent memory/context, entity and sentiment extraction, and memory recall
- **Evidence level:** Source checked, selected systems only.
- **Human keep/document decision:** Pending.

## Conversation-to-memory flow

The terminal UI passes ordinary user messages to `ConversationManager`. It computes sentiment with TextBlob, extracts named entities and nouns with spaCy, stores a per-entity memory entry, scores existing entries for relevance, adds recalled items to the system prompt, calls the LM Studio connector, appends the answer, prunes the in-session message list, and saves conversation context.

Source: `core\conversation_manager.py` and `core\api_connector.py`.

```python
sentiment_score = self._get_sentiment(user_input)
entities = self._extract_entities(user_input)
if entities:
    self._process_memory_entry(user_input, sentiment_score, entities)

recalled_memory = self._recall_relevant_memory(user_input)
messages_for_api = self._build_context_with_memory(user_input, recalled_memory)
```

`MemoryManager` persists memory entries and chat context in separate JSON files. The recall score combines semantic similarity, absolute sentiment score, and entity mention frequency. The CLI provides commands to inspect memory/context and clear stored state.

## Boundaries visible in source

- Conversation theme counts, entity-frequency counts, sentiment history, and last-recall details live in process memory; the reviewed JSON persistence stores entity records and chat context.
- spaCy's `en_core_web_md` model is loaded at module import. If missing, the code attempts to download it before continuing.
- This source is more developed than the README's initial v0.1 description; the reviewed code includes persistent memory and theme/emotional summaries.

## Reuse inference

This is a concrete memory loop for the future project backpack: extract entities from new work, retain facts with source context, retrieve relevant entries, and add them to an LLM prompt. A project registry should prefer code-backed facts and exact paths over inferred sentiment or automatic summaries.

## Test evidence

Test files exist in the project tree, but their assertions were not read and tests were not run in this review.
