# Verified project mechanics and implementations

These summaries are grounded in project documentation or source files read during this pass. Entries distinguish code-reviewed behavior from documentation-only descriptions and unresolved mismatches.

## [3D 2D World](3d-2d-world-74e7778.md)

**Evidence level:** Code-reviewed systems and documentation mismatch

This review read selected project documentation and C# source files. Several core gameplay/service patterns are present in code:

- **Typed event bus:** `GameEventManager` stores listeners by event type, invokes a snapshot in registration order, isolates exceptions per listener, and offers disposable subscription scopes.
- **Service registry:** `ServiceLocator` registers services by interface/implementation, supports deferred initialization, initializes a shared instance once, and calls shutdown when its last registration is removed.
- **Object pooling:** `ObjectPool<T>` supports factory creation, reset callbacks, warm-up, and active/inactive counts.
- **Player controls:** `Player_Movement` handles move/run/crouch/jump through typed game events and a keyboard fallback, with configurable gravity, jump, grounded movement, speed multipliers, and crouch height.
- **Inventory/crafting:** `InventoryComponent` publishes inventory-change events; `CraftingService` validates recipe ingredients, consumes inputs, attempts to add output, and publishes an item-crafted event.
- **Scheduler caveat:** `AreaSchedulerService` exists, but its `Tick` method is empty. Its implemented behavior stores virtual entity states by area and removes/returns them on wake.

**Important documentation mismatch:** `LEVEL_GENERATION.md` and `TECHNICAL_DESIGN.md` describe a seeded room graph, voxel rendering, meshing, and room triggers. In the current `.cs` source tree, no `RoomGraphGenerator`, `LevelGenerationService`, `LevelLayoutRenderer`, `GreedyMeshingService`, `VoxelStairBuilder`, or `RoomTrackerTrigger` class was found. The expected `Systems/LevelGeneration`, `Systems/Meshing`, and `Domain/LevelGeneration` folders contain no C# files; `Domain/Meshing` contains only `MeshTypes.cs`. Treat that procedural pipeline as documented but unverified (possibly planned, removed, or in another checkout), not as a confirmed reusable implementation.

**Code paths read:** `Assets/Scripts/Core/GameEventManager.cs`, `Core/ServiceLocator.cs`, `Systems/Pooling/ObjectPool.cs`, `Gameplay/Player/Player_Movement.cs`, `Gameplay/Entities/InventoryComponent.cs`, `Systems/Crafting/CraftingService.cs`, and `Systems/Scheduler/AreaSchedulerService.cs`. **Related project docs:** [Architecture](../source-notes/projects/3d-2d-world/ARCHITECTURE.md), [Level generation](../source-notes/projects/3d-2d-world/LEVEL_GENERATION.md), [Events](../source-notes/projects/3d-2d-world/EVENTS.md), [Technical design](../source-notes/projects/3d-2d-world/TECHNICAL_DESIGN.md), [Reusable code notes](../source-notes/projects/3d-2d-world/reusable_code_combinations.md).

## [AetherForge](aetherforge-50aff6d.md)

**Evidence level:** Documentation-verified proposed tool architecture

AetherForge is a research and implementation handoff for a local-first Skyrim modding workbench; its current documents describe a proposal, not a verified finished application.

- **Product idea:** a human and coding agents plan, author, inspect, validate, test, package, and document mods through deterministic CLI and MCP tools, with an optional desktop workbench later.
- **Proposed architecture:** modular monolith with shared application services behind CLI/MCP hosts, a typed mod-project model, workflow/build graph, adapter boundaries for plugin/script/asset tools, validation evidence, and local SQLite state.
- **Human review boundary:** changes stage in a project workspace; live game/mod-manager profiles are not mutated or enabled without explicit human approval.
- **Potential reusable implementation pattern:** typed intent + deterministic adapters + provenance/validation, but the current profile has no implementation evidence to claim this system is built.

**Evidence paths:** `docs/00_PROJECT_BRIEF.md`, `docs/04_ARCHITECTURE.md`, `docs/06_CLI_MCP_CONTRACT.md`, `docs/07_VALIDATION_SECURITY.md` under `Software Development\AetherForge`.

## [ai-research-agent](ai-research-agent-effb82f.md)

**Evidence level:** Documentation-verified local research pipeline

The README describes a local AI pipeline for investigating large API ecosystems: crawl documentation sites, convert pages to structured Markdown, chunk and index them, then ask a local LLM to analyze and generate engineering documents.

- **Pipeline stages:** crawl → parse/chunk → build a searchable vector index → run multiple analysis types → generate structured API documentation.
- **Model boundary:** uses LM Studio’s local HTTP API, avoiding paid/cloud model dependencies according to the README.
- **Reusable pattern:** turn external documentation into a persistent Markdown corpus before asking the model for domain/endpoint/auth/error-flow analysis.

This is documentation-based and does not verify every pipeline step. **Evidence path:** `README.md` under `Tooling\New Quick Project\ai-research-agent`.

## [Character Companion Game](character-companion-game-8f20a98.md)

**Evidence level:** Code-reviewed mechanics and implementation

The GDD frames this as a deliberately small, cozy character-interaction prototype: touch/click, reactions, affection, simple moods, expression changes, and save/load. The scripts reviewed implement the following loop:

1. `InteractionSystem` maps pointer hits on head, cheek, hand, and stomach colliders to a `TouchZone` and forwards it to `CharacterManager`.
2. `CharacterManager` enforces a 2-second reaction cooldown, applies zone-specific affection changes (head +3, cheek +2, hand +1, stomach −1, general +1), clamps affection to 0–100, chooses a reaction from a zone/mood pool, and shows a temporary expression for 0.8 seconds.
3. `MoodSystem` maps affection to five thresholds: Neutral (0–19), Happy (20–39), Friendly (40–59), Affectionate (60–79), and Love (80–100). Positive and negative interactions select happy or angry temporary reactions.
4. `SaveSystem` persists only the affection integer in Unity `PlayerPrefs`; the current implementation does not save a broader character state.

**Implementation paths read:** `Assets/Scripts/InteractionSystem.cs`, `CharacterManager.cs`, `MoodSystem.cs`, and `SaveSystem.cs`. **Source references:** [GDD](../source-notes/projects/character-companion-game/GDD.md), [Input callback issue note](../source-notes/projects/character-companion-game/InputSystem_CallbackContext_Data.md).

**Planned versus implemented:** the GDD lists dialogue, expression switching, and optional TTS/local AI as prototype ideas. The reviewed scripts confirm touch/reaction/affection/mood/save behavior; they do not establish that a full dialogue or AI system exists.

## Enterprise AI CRM Human-in-the-Loop Orchestrator

**Evidence level:** Code-reviewed customer messaging and human-review workflow; partial source scope.

The FastAPI webhook persists incoming messages, runs literal substring guardrails, builds a business prompt, and routes model suggestions by confidence. Human approval invokes a channel adapter and can create a pending order; rejection deletes the suggestion and writes an audit event. The reviewed code also shows material gaps: automatic paths mark suggestions sent without delivery, delayed-send units disagree, the out-of-scope intent token casing differs, and the WebSocket manager has no durable per-client queue or event idempotency. See the [full code-grounded workflow and limitations](../../knowledge-base/projects/enterprise-ai-crm-human-in-the-loop-orchestrator.md).

**Code paths read:** `server\routers\whatsapp.py`, `server\routers\conversations.py`, `server\routers\websocket.py`, `server\services\ai_agent.py`, `server\services\messaging_hub.py`, `server\services\whatsapp_service.py`, and `server\models.py` under `WEB Development\Enterprise-AI-CRM-Human-in-the-Loop-Orchestrator`.

## [Fulcrum](fulcrum-8ae9f88.md)

**Evidence level:** Documentation-verified planning and simulation systems

Fulcrum is an order-specific warehouse material-picking planner paired with deterministic warehouse simulation. The README and simulation contract describe a pure domain/simulation boundary; code was not independently re-audited in this pass.

- **Order material planning:** aggregate demand across orders and SKUs, map it to physical Manipulation Units (MUs), distinguish unique containers from pieces, and keep order-line allocation traceability.
- **Observation refresh:** new stock observations replace stale observations for the same SKU/location/MU without erasing unrelated stock; stale data is flagged rather than silently invalidated.
- **Conflict safety:** the same MU observed at multiple locations produces an explicit conflict and marks the plan non-executable instead of guessing or double-counting.
- **Floor workflow:** print-friendly pick plan, touch checklist with local progress, and clipboard export. Checklist state is kept separate from inventory/planning state.
- **Simulation contract:** TypeScript and C# workers are intended to produce deterministic results from the same versioned input snapshot and seed. The simulation consumes normalized coordinates and does not parse location codes or depend on UI/storage.

**Evidence paths:** `README.md`, `docs/SIMULATION_CONTRACT.md`, `docs/DOMAIN_MODEL.md`, and `docs/ARCHITECTURE.md` under `Software Development\Fulcrum`.

## [gamedevagent-back](gamedevagent-back-a3cc44c.md)

**Evidence level:** Documentation-verified agent template workflow

The README describes a CrewAI starter template rather than a mature custom game-development system. Agent roles and tasks are configured in YAML, custom tools/logic live in the Python crew module, and `crewai run` executes the crew to generate a Markdown research report.

**Reuse note:** potentially useful as a minimal multi-agent task/config pattern; verify what has been customized before treating it as a distinct project. **Evidence path:** `README.md` under `Software Development\gamedevagent-back`.

## [la-mente-del-guerrero-main](la-mente-del-guerrero-main-0dc7834.md)

**Evidence level:** Documentation-verified platform feature map

The README describes a modular digital academy, commerce, and mentorship platform built with React, TypeScript, Express, and Supabase.

- **Learning:** 21-Day Warrior Diary, PAUSA Method, PNL Basic/PRO tracks, progress states, assessments, and certificates.
- **Content operations:** content studio with typed content records, version snapshots, scheduling, and deletion safeguards.
- **Commerce and student workflows:** product/catalog and order state handling, coupons/bundles, student CRM, mentor-scoped notes/consent, mentorship scheduling, and Zoom integration.
- **Cross-cutting systems:** role-based identity, separate notification channels, and separate commercial/educational/operational analytics.

This is a README-based feature map; behavior and implementation details require source review. **Evidence path:** `README.md` under `Software Development\la-mente-del-guerrero-main`.

## [local-ai-companion](local-ai-companion-97488a0.md)

**Evidence level:** Documentation-verified local conversational loop

The README describes v0.1 as a text-based companion using Python and LM Studio’s local inference API.

- The CLI collects user input and maintains message sequencing in a conversation core, then sends requests through an LM Studio connector.
- Character/personality behavior comes from configurable system prompts; model, temperature, and token limits are environment-configurable.
- Persistent personality memory and emotional adaptation appear in the roadmap, not in the documented v0.1 implementation. The README identifies CLI chat and local API integration as the completed scope.

**Evidence path:** `README.md` under `Software Development\local-ai-companion`.

## [OmniFetch](omnifetch-24b43df.md)

**Evidence level:** Documentation-verified automation and job architecture

The README and `docs/AGENTIC_ARCHITECTURE.md` describe a Python downloader/scraper evolved into a job-oriented automation system. The detailed architecture doc calls the job/MCP layer implemented; this summary is documentation-based, not a fresh code audit.

- **Job lifecycle:** MCP tools submit, inspect, list, and cancel jobs. A `JobManager` stores state in `jobs.json`; workers claim queued jobs, report progress, and finalize them as completed, partial, failed, or cancelled.
- **Provider pipeline:** URL resolution selects a provider through a factory/autonomous fallback; the engine separates resolve, download, and archive extraction stages.
- **Reliability:** worker/provider handling includes retries and rate-limit backoff; startup recovery checks stalled running jobs; item-level failures do not stop other items in a job.
- **Reusable pattern:** the engine is stateless about the job lifecycle, while the manager owns persistence and workers own scheduling/execution. README also describes a Streamlit dashboard and MCP integration.

**Evidence paths:** `README.md`, `docs/AGENTIC_ARCHITECTURE.md`, `docs/JOB_SCHEMA.md`, `docs/MCP_CONTRACT.md` under `Software Development\OmniFetch`.

## [signal-breacher](signal-breacher-991ce2d.md)

**Evidence level:** Code-reviewed selected systems; broader feature map is documentation-based.

Selected source files confirm these reusable patterns:

- **Swarm choreography:** pure functions build Bezier entry curves, formation offsets, and dive velocities. Stage and roll select squad templates. The simulation defines fixed caps for enemy slots, pending spawns, and armada groups, plus dive and sniper telegraph timings.
- **Procedural weapons:** an injected random source selects chassis, compatible delivery, payload, and allowed modifiers. The generated record combines combat stats with a layered visual recipe.
- **Tactical skill tree:** 28 nodes across four branches use parent and branch-point gates, available-point checks, rank caps, and an aggregator that turns ranks into runtime bonuses.
- **Run configuration:** stored settings are sanitized and clamped; custom seed text is converted deterministically to an unsigned 32-bit value.
- **Save envelope:** canonical payload serialization feeds an FNV-1a checksum. Export writes schema v2; import validates game identity and checksum, sanitizes values, and migrates schema v1.

**Code paths read:** `src/domain/swarmPatterns.ts`, `src/engine/swarmSimulation.ts`, `src/domain/proceduralWeapons.ts`, `src/domain/skillTreeRegistry.ts`, `src/persistence/runConfigStore.ts`, and `src/persistence/cloudSaveBridge.ts` under `Game Development\signal-breacher`.

The README and architecture guide describe additional camera, rendering, audio, companion, and in-game studio features. Those were not individually verified in source here. **Documentation references:** [Project README](../source-notes/projects/signal-breacher/README.md), [System architecture](../source-notes/projects/signal-breacher/ARCHITECTURE.md), [UI chrome prompts](../source-notes/projects/signal-breacher/GOOGLE_FLOW_UI_CHROME_PROMPTS.md).

**Source references:** [Project README](../source-notes/projects/signal-breacher/README.md), [System architecture](../source-notes/projects/signal-breacher/ARCHITECTURE.md), [UI chrome prompts](../source-notes/projects/signal-breacher/GOOGLE_FLOW_UI_CHROME_PROMPTS.md).

## [YARVIS](yarvis-667c8e7.md)

**Evidence level:** Documentation-verified local AI orchestration architecture

YARVIS is documented as a local-first AI DevOps assistant with CLI and web entry points. The README describes a FastAPI/agent backend connected to Ollama, with SQLite for data and ChromaDB for vectors; it is designed to run in WSL2 with Docker services.

- **Interfaces:** CLI supports asking the assistant, checking status, and managing tasks; an optional web UI calls the API.
- **Runtime:** Docker Compose starts API and Ollama services; setup scripts sync the Windows working tree into WSL2.
- **Knowledge/state:** docs describe separate relational state (SQLite) and vector retrieval (ChromaDB).
- **Project maturity clue:** README lists several completed roadmap phases, but this summary is documentation-based and does not establish that every listed feature currently works.

**Evidence paths:** `README.md`, `docs/ARCHITECTURE.md`, `CHANGELOG.md` under `Software Development\YARVIS`.

