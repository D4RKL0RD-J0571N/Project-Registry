# Project record template

Use this record for every candidate, whether it is a game, a web app, a business workflow, a tool, or a documentation-only project. Keep facts from code separate from claims in project documents and ideas for reuse.

````markdown
# Project — source-grounded notes

- **Candidate:** Project name (link to its registry profile)
- **Source root:** `D:\Development\...`
- **Reviewed scope:** named systems, folders, or versions inspected
- **Evidence level:** Source checked / Documentation only / Unverified clue
- **Human keep/document decision:** Pending

## Purpose and scope
What problem or player need the project addresses. State which version or nested project was reviewed.

## System or workflow
Explain inputs, owned state, main operations or events, outputs, and how systems connect.

Source: `relative\path\to\file.ext`.

```language
// Short original excerpt that demonstrates a core rule or flow.
```

## Boundaries and unfinished behavior
Observed constraints, stubs, missing persistence, mismatch between docs and code, or unknowns.

## Reuse inference
Potentially useful patterns and the conditions needed to adapt them. This section is inference, not implemented behavior.

## Test evidence
Test files read and their stated expectations. Say explicitly whether tests were run; otherwise use `Not run in this review`.
````

For projects with no implementation source, use **Documentation only** and explain what is supported by the documents. Do not invent an equivalent RPG mechanic for a non-game project; document its actual domain rules at the same level of detail.
