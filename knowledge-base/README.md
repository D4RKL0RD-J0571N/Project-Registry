# Code-grounded project knowledge

This knowledge base records concrete systems and implementation patterns found in the projects listed in the registry. RPG projects are first in the review order. The same extraction format applies to all 81 candidates, including tools, business software, utilities, and design-only projects.

## What each record captures

- What the system does and what state it owns.
- The call or event flow from input to state change and output.
- Exact source paths and short excerpts of the original code.
- Dependencies, boundaries, incomplete behavior, and edge cases visible in source.
- Existing test expectations when read; test files are labeled as read and are not represented as executed.
- Reuse notes marked as inference, separate from confirmed project behavior.

The same depth applies across the entire registry. Game projects are described in terms of mechanics; business tools, websites, automations, and other projects are described in terms of their own workflows, rules, and state transitions. RPG context is the first topic, not a filter for which projects get reviewed.

## Evidence labels

- **Source checked:** the cited implementation was read. This does not mean it was run or tested.
- **Test source read:** a test or test specification was read; it was not run in this registry pass.
- **Documentation only:** described in project documentation but not confirmed in source.
- **Unverified clue:** found from names or folder structure only.
- **Inference:** a possible reuse idea derived from the evidence, not behavior already implemented.

## Scope and code size

A broad source-file estimate across the 81 candidate roots found about **88,654 code-like files totaling 920 MB**, after excluding common generated and dependency directories. The estimate may still include third-party code. A full code dump would be a poor fit for this LLM corpus, so this repository carries selected original code excerpts with their source paths. It does not replace the source projects.

## Start here

- [Review status across all projects](review-status.md)
- [RPG systems index](rpg/index.md)
- [Reusable project-record template](project-record-template.md)
- [Verified implementations in the inventory](../handoff/projects/verified-implementations.md)
- [All project profiles](../handoff/projects/index.md)

## Cross-domain source reviews

- [Portfolio Site](projects/portfolio-site.md)
- [3-way Inventory Reconciliation](projects/3-way-inventory-reconciliation.md)
- [OmniFetch](projects/omnifetch.md)
- [Fulcrum](projects/fulcrum.md)
- [1DayGame](projects/1daygame.md)
- [3D Learning](projects/3d-learning.md)
- [Neighborly Sim](projects/neighborly-sim.md)
- [TrackA_Tourism_Rebuild](projects/tracka-tourism-rebuild.md)
- [Lumina Engine](projects/lumina-engine.md)
- [local-ai-companion](projects/local-ai-companion.md)
- [local-ai-companion-agentic-version](projects/local-ai-companion-agentic-version.md)
- [ai-research-agent](projects/ai-research-agent.md)
- [gamedevagent](projects/gamedevagent.md)
- [gamedevagent-back](projects/gamedevagent-back.md)
- [unity_game_dev_crew](projects/unity-game-dev-crew.md)
- [Android Mobile Game Audit Studio](projects/android-mobile-game-audit-studio.md)
- [Enterprise AI CRM Human-in-the-Loop Orchestrator](projects/enterprise-ai-crm-human-in-the-loop-orchestrator.md)

Every keep/document choice remains the human's. The knowledge base describes evidence; it does not decide which projects or patterns should be reused.
