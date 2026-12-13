# Fulcrum

## Registry fields

- **Stable ID:** `fulcrum-8ae9f88`
- **Source path:** `Software Development\Fulcrum`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 6
- Child directories: 7
- Source-like files in scannable subtree: 23 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 19
- Project markers: `package.json`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 19

## Existing description and features

Project README: `README.md`. Headings: Fulcrum — Order-Specific Material Planning & Fulfillment Tool; 🌟 Key Capabilities; 🏗️ Architecture; 🚀 Quick Start; Prerequisites; 1. Install Dependencies; 2. Run the Web Application; 3. Run Test Suites; Run Vitest test suite across all monorepo packages (Domain, Contracts, Persistence, SimEngine, Web); Run strict TypeScript typecheck across all packages

README excerpt:

> Fulcrum is a fast, professional, desk-side order-fulfillment planning tool engineered for warehouse operators and planners. Used alongside an existing warehouse checkout and billing application, Fulcrum consolidates material demand across selected customer orders, organizes offline stock observations, and generates an actionable, reliable physical collection plan before workers step onto the warehouse floor. Fulcrum eliminates costly floor round-trips caused by missing instructions, ambiguous quantities, multi-order confusion, or conflicting container locations. --- 1. **Order-Specific Demand & Physical Manipulation Unit (MU) Planning**: - Models physical containers (6-digit Manipulation Units like `502900`, `101003`) as shared handling units. - Distinct metric tracking: unambiguously reports **total distinct physical MUs to collect** versus **total material pieces to extract**. - Multi-

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Documentation-verified planning and simulation systems

Fulcrum is an order-specific warehouse material-picking planner paired with deterministic warehouse simulation. The README and simulation contract describe a pure domain/simulation boundary; code was not independently re-audited in this pass.

- **Order material planning:** aggregate demand across orders and SKUs, map it to physical Manipulation Units (MUs), distinguish unique containers from pieces, and keep order-line allocation traceability.
- **Observation refresh:** new stock observations replace stale observations for the same SKU/location/MU without erasing unrelated stock; stale data is flagged rather than silently invalidated.
- **Conflict safety:** the same MU observed at multiple locations produces an explicit conflict and marks the plan non-executable instead of guessing or double-counting.
- **Floor workflow:** print-friendly pick plan, touch checklist with local progress, and clipboard export. Checklist state is kept separate from inventory/planning state.
- **Simulation contract:** TypeScript and C# workers are intended to produce deterministic results from the same versioned input snapshot and seed. The simulation consumes normalized coordinates and does not parse location codes or depend on UI/storage.

**Evidence paths:** `README.md`, `docs/SIMULATION_CONTRACT.md`, `docs/DOMAIN_MODEL.md`, and `docs/ARCHITECTURE.md` under `Software Development\Fulcrum`.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Data and configuration:** `apps\web`, `apps\web\next.config.js`, `apps\web\playwright.config.ts`, `apps\web\postcss.config.js`, `apps\web\tailwind.config.js`, `apps\web\vitest.config.ts`

## Documentation assessment

- **Source documentation status:** Existing documentation: 19 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\Fulcrum\AGENTS.md`
- `Software Development\Fulcrum\README.md`
- `Software Development\Fulcrum\docs\AI_AND_SECURITY.md`
- `Software Development\Fulcrum\docs\ARCHITECTURE.md`
- `Software Development\Fulcrum\docs\DEMO.md`
- `Software Development\Fulcrum\docs\DESIGN_SYSTEM.md`
- `Software Development\Fulcrum\docs\DOMAIN_MODEL.md`
- `Software Development\Fulcrum\docs\LAYOUT_MODEL.md`
- `Software Development\Fulcrum\docs\OPEN_QUESTIONS.md`
- `Software Development\Fulcrum\docs\PERFORMANCE_REPORT.md`
- `Software Development\Fulcrum\docs\PRODUCT_SPEC.md`
- `Software Development\Fulcrum\docs\ROADMAP.md`
- `Software Development\Fulcrum\docs\SIMULATION_CONTRACT.md`
- `Software Development\Fulcrum\docs\ADR\ADR-001-simulation-engine-boundary.md`
- `Software Development\Fulcrum\docs\ADR\ADR-002-layout-as-configuration.md`
- `Software Development\Fulcrum\docs\ADR\ADR-003-fixed-segment-order-v1.md`
- `Software Development\Fulcrum\docs\ADR\ADR-004-inventory-as-append-only-ledger.md`
- `Software Development\Fulcrum\docs\ADR\ADR-005-2d-plan-view-vs-3d.md`
- Plus 1 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 23 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
