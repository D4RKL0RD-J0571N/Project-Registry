# nebula-view

## Registry fields

- **Stable ID:** `nebula-view-f1e7e4f`
- **Source path:** `WEB Development\nebula-view`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 58
- Child directories: 19
- Source-like files in scannable subtree: 228 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 99
- Project markers: `package.json`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 91

## Existing description and features

Project README: `README.md`. Headings: 🌌 NebulaView; ✨ Features; 🎯 Provider-First Architecture; 🤖 AI Skills Integration; 🎬 Media Discovery & Streaming; 🚀 Quick Start; Prerequisites; Setup; 1. Clone the repo; 2. Install dependencies

README excerpt:

> A **Provider-First Content Discovery System** using Consumet extensions directly for meta enrichment and multi-provider streaming. Discover movies, TV shows, and anime with intelligent provider fallback, automated skill-based reviews, and comprehensive governance. --- - **Direct Consumet Extensions** — Uses `@consumet/extensions` directly without API layer - **Meta Enrichment Pipeline** — Search → Merge → Enrich → Watch flow with provider ID normalization - **Multi-Provider Fallback** — Intelligent health-aware routing across 10+ providers - **Provider Registry Service** — Centralized provider metadata and health monitoring - **find-skills** — Discover & install new agent capabilities dynamically - **web-design-guidelines** — Automated UI/UX and accessibility audits - **vercel-react-best-practices** — React/Next.js optimization and coding standards - **Reactive Particle Background** — Ca

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `src\components`, `src\components\AnimeEpisodePlayer.tsx`, `src\components\EmbedPlayer.tsx`, `src\components\MiniPlayer.tsx`, `src\components\PremiumVideoPlayer.tsx`, `src\components\VideoPlayer.tsx`
- **Combat and abilities:** `scripts`, `scripts\generate-skills-report.js`, `src\lib\skills`
- **AI and pathfinding:** `src\lib`, `src\lib\navigation.ts`
- **Procedural generation and levels:** `src\lib\utils`, `src\lib\utils\slug-generator.ts`, `src\lib\utils\url-generation.ts`
- **Saving and persistence:** `src\app\[locale]\anime\[id]`, `src\app\[locale]\anime\[id]\loading.tsx`, `src\app\[locale]\movie\[id]`, `src\app\[locale]\movie\[id]\loading.tsx`, `src\app\[locale]\tv\[id]`, `src\app\[locale]\tv\[id]\loading.tsx`
- **Dialogue and narrative:** `src\components`, `src\components\AuthDialog.tsx`
- **UI and input:** `src\components`, `src\components\SearchInput.tsx`, `src\components\UserMenu.tsx`, `src\components\ui`, `tests\e2e`, `tests\e2e\ui-representation.spec.ts`
- **Managers and services:** `src\lib\services`, `src\lib\services\anime-service.test.ts`, `src\lib\services\anime-service.ts`, `src\lib\services\AnimeProviderService.ts`, `src\lib\services\manual-override-manager.ts`, `src\lib\services\meta-service.ts`
- **Audio and visuals:** `src\components\dev`, `src\components\dev\RenderWatchdog.tsx`
- **Networking and integration:** `src\app\api\anime`, `src\app\api\health`, `src\app\api\movies`, `src\app\api\redis\status`, `src\app\api\search`, `src\app\api\tmdb`
- **Data and configuration:** `commitlint.config.js`, `playwright.config.ts`, `tailwind.config.ts`, `src`, `src\sentry.client.config.ts`, `src\sentry.edge.config.ts`

## Documentation assessment

- **Source documentation status:** Existing documentation: 99 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `WEB Development\nebula-view\AGENTS.md`
- `WEB Development\nebula-view\build_output.txt`
- `WEB Development\nebula-view\CHANGELOG.md`
- `WEB Development\nebula-view\CONTRIBUTING.md`
- `WEB Development\nebula-view\DEVOPS.md`
- `WEB Development\nebula-view\FAQ.md`
- `WEB Development\nebula-view\final_test_output.txt`
- `WEB Development\nebula-view\FIX_CONSUMET_DEPLOYMENT.md`
- `WEB Development\nebula-view\PROVIDER_COMPLIANCE_IMPLEMENTATION.md`
- `WEB Development\nebula-view\README.md`
- `WEB Development\nebula-view\ROADMAP.md`
- `WEB Development\nebula-view\SECURITY.md`
- `WEB Development\nebula-view\tasks.md`
- `WEB Development\nebula-view\docs\architecture.md`
- `WEB Development\nebula-view\docs\asset-requirements.md`
- `WEB Development\nebula-view\docs\AUDIT-CURRENT-STATE.md`
- `WEB Development\nebula-view\docs\audit.md`
- `WEB Development\nebula-view\docs\consumet-provider-integration-plan.md`
- Plus 77 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 228 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
