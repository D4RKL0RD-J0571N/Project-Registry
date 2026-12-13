# android-mobile-game-audit-studio

## Registry fields

- **Stable ID:** `android-mobile-game-audit-studio-a6c56ba`
- **Source path:** `Game Development\android-mobile-game-audit-studio`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 8
- Child directories: 7
- Source-like files in scannable subtree: 40 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 1
- Project markers: `package.json`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 71

## Existing description and features

Project README: `README.md`. Headings: Android Mobile Game Audit Studio (DGD v4.0); Isolated Games (`src/games/`); Commands

README excerpt:

> 4 completely isolated, portrait-first (`9:16`, `390×844`) hybrid-casual mobile game prototypes inside a shared 5-Bay Audit & Debug Harness, packaged with Capacitor for direct Android sharing. - **01 Volt Jam** (`src/games/volt-jam/`) — Tactile 6×6 sliding-block circuit puzzle + Workshop meta - **02 Relic March** (`src/games/relic-march/`) — 30-day tap-event roguelite auto-battler - **03 Pack & Clash** (`src/games/pack-and-clash/`) — 4×4→6×6 backpack grid-merge auto-battler - **04 Reel Rogue** (`src/games/reel-rogue/`) — Portrait symbol-synergy slot deckbuilder Each folder is strictly isolated (`tests/isolation.test.ts` verifies zero cross-imports, pure TypeScript `domain.ts`, and zero external asset URLs). - `npm run dev` — Run local dev server (` - `npm test` — Run isolation & domain simulation test suites - `npm run build` — Typecheck (`tsc --noEmit`) + Vite production bundle - `npm ru

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Audio and visuals:** `src\harness`, `src\harness\AudioSynth.ts`
- **Data and configuration:** `vite.config.ts`

## Documentation assessment

- **Source documentation status:** Thin: 1 documentation files detected
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\android-mobile-game-audit-studio\README.md`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 40 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
