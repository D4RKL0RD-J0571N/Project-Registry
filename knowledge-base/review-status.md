# Source review status

All **81 project candidates** remain in the same review queue and keep/document decisions remain pending. RPG candidates are reviewed first because they provide the initial game-design context. Non-RPG projects will receive the same source, behavior, boundary, and reuse analysis afterward.

Current coverage: **27 knowledge-base pages cover 28 candidate profiles** (the two Lumina profiles share identical source files and one linked note). These are selected, partial source reviews; **53 candidates still have only their inventory profile** and no code-grounded page.

## Selected systems with source reviewed

These are partial system reviews, not complete audits of each project.

| Project | Candidate profile | Reviewed areas |
|---|---|---|
| 2DRPG | [Profile](../handoff/projects/2drpg-527efb7.md) | Per-skill XP progression; data validation; partial save/load behavior |
| 2D_RPG-master | [Profile](../handoff/projects/2d-rpg-master-d2aad63.md) | Actor/stat data, base container, movement helpers, early level-threshold model |
| Project-X | [Profile](../handoff/projects/project-x-b090314.md) | Use-based skill XP, actor XP, item pooling/inventory, player save DTO |
| 3D Learning | [Profile](../handoff/projects/3d-learning-1c7183a.md) | Threshold progression, actor integration, perk points, unfinished save system |
| Neighborly Sim | [Profile](../handoff/projects/neighborly-sim-7a908fd.md) | Time stages, NPC schedules, event triggers, conditional dialogue |
| 1DayGame | [Profile](../handoff/projects/1daygame-9349fa3.md) | Prim-style maze generation, echo-based reveal, player input and exit event |
| Prototype RGP | [Profile](../handoff/projects/prototype-rgp-460bbba.md) | Actor progression; inventory, equipment, and effect contracts |
| DatingSimEngine — RPG 2026 | [Profile](../handoff/projects/datingsimengine-c7d8875.md) | Combat and health; inventory; seeded world generation; movement/stamina; resource harvesting; save-service integration gaps |
| 3D 2D World | [Profile](../handoff/projects/3d-2d-world-74e7778.md) | Skill progression; faction reputation/disposition; event, service, pool, and inventory patterns |
| VisualNovelEngine | [Profile](../handoff/projects/visualnovelengine-69a0f4a.md) | Dialogue graph, conditional choices, narrative actions, flag/time/stat persistence |
| Character Companion Game | [Profile](../handoff/projects/character-companion-game-8f20a98.md) | Relationship-style affection, moods, reactions, and persistence |
| Signal Breacher | [Profile](../handoff/projects/signal-breacher-991ce2d.md) | Tactical skills, generated weapons, swarm movement, run configuration, and save envelopes |
| SmutCombatDemo | [Profile](../handoff/projects/smutcombatdemo-05f4fd1.md) | Passage-driven encounter state, response modifiers, guard-break threshold, satisfaction rewards, unlock spending, and missing passage references |
| android-mobile-game-audit-studio | [Profile](../handoff/projects/android-mobile-game-audit-studio-a6c56ba.md) | Shared audit harness, four isolated game domains, scorecard defaults, simulated monetization, local persistence, and browser stress metrics |

## Cross-domain source reviews

These projects use the same extraction depth as the RPG records. Their actual domain is preserved instead of being relabeled as game mechanics.

| Project | Candidate profile | Reviewed areas |
|---|---|---|
| Portfolio Site | [Profile](../handoff/projects/portfolio-site-e1f9bcc.md) | Editable content state, local persistence, schema definitions, GitHub save endpoint |
| TrackA_Tourism_Rebuild | [Profile](../handoff/projects/tracka-tourism-rebuild-b123373.md) | Typed page content, CTA flow, pricing-source split |
| Lumina Engine (shared source) | [Lumina profile](../handoff/projects/lumina-automated-context-aware-engagement-com-a58ebc2.md), [LuminaEngine profile](../handoff/projects/luminaengine-d3e15b2.md) | Prompt orchestration, guardrails, mock RAG, redaction, audit, Edge Function parity gap |
| local-ai-companion | [Profile](../handoff/projects/local-ai-companion-97488a0.md) | Conversation memory, entity/sentiment processing, semantic recall, local model call |
| local-ai-companion-agentic-version | [Profile](../handoff/projects/local-ai-companion-agentic-version-96d1dd0.md) | Profile management, project scanning/reporting, README-to-code implementation gap |
| ai-research-agent | [Profile](../handoff/projects/ai-research-agent-effb82f.md) | Crawl, chunk, embed, retrieve, analyze, report pipeline |
| gamedevagent | [Profile](../handoff/projects/gamedevagent-9a729b0.md) | Sequential planning/code/review crew with directory and file tools |
| gamedevagent-back | [Profile](../handoff/projects/gamedevagent-back-a3cc44c.md) | Staged code generation and separate human approval/apply helper |
| unity_game_dev_crew | [Profile](../handoff/projects/unity-game-dev-crew-b8a8989.md) | Local LLM task runner, output staging, heuristic code checks |
| 3-way Inventory Reconciliation | [Profile](../handoff/projects/3-way-inventory-reconciliation-main-45691c9.md) | Three-source discrepancy rules, carton/packaging cases, proportional BOM receipt allocation |
| Enterprise AI CRM Human-in-the-Loop Orchestrator | [Profile](../handoff/projects/enterprise-ai-crm-human-in-the-loop-orchestra-0da98e5.md) | Inbound message flow, keyword guardrails, model context and confidence routing, approval/order/delivery path, WebSocket and audit boundaries |
| OmniFetch | [Profile](../handoff/projects/omnifetch-24b43df.md) | Job/item lifecycle, JSON persistence, bounded concurrent downloads, partial completion |
| Fulcrum | [Profile](../handoff/projects/fulcrum-8ae9f88.md) | Stock observation replacement, order allocation, conflicts/readiness, simulation branches |

## Queue rules

- A project is not marked fully reviewed after inspecting only a few systems.
- Apply the [same project-record template](project-record-template.md) to all candidates, including non-game projects; document domain rules and workflow instead of forcing RPG terminology onto them.
- The remaining candidates are still registered in [Project candidates](../handoff/projects/index.md); their current profiles retain source clues and documentation evidence.
- Backups, nested projects, design collections, and non-game applications stay in the queue until the human decides otherwise.
- When a project has no source code, its entry records what its documents support and labels implementation behavior as unknown.
- Current top RPG follow-ups include 2D_RPG-master, Project-X, VisualNovelEngine, 1DayGame, and the other nested DatingSimEngine versions. The complete queue remains the 81-profile index.
