# signal-breacher

## Registry fields

- **Stable ID:** `signal-breacher-991ce2d`
- **Source path:** `Game Development\signal-breacher`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 11
- Child directories: 9
- Source-like files in scannable subtree: 79 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 14
- Project markers: `package.json`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 76

## Existing description and features

Project README: `README.md`. Headings: SIGNAL BREACHER; Overview; Core Capabilities (`v2.6.0`); Interface & Gameplay Showcase (`v2.6.0`); Controls; System Architecture; Quick Start & Android Build; Web Development; Android Build & Sideload; Scripts & Verification

README excerpt:

> **Deep Void Cyber-Arcade Roguelite · Galaga/Astro-Avenger Armada AI · Hard-Sci-Fi Orbital Command UI · SSAA WebGL2 & Capacitor Android** Playable Releases (v2.6.0) · System Architecture · Interactive Showcase Presentation · Showcase PDF Deck · itch.io Storefront Guide --- **Signal Breacher** is a standalone 2D space-defense arcade roguelite for **Web (Desktop & Mobile)** and **Android** targeting **60+ FPS mobile** and **144 FPS desktop**. Command **Relay Station AEGIS-9** at the center of a vast **`3200 × 1800` Deep Void** sector across Standard Campaigns (Sectors 01–06) or **Endless Free Roam (Sectors 07+)** against coordinated *Galaga* / *Astro-Avenger* enemy armadas, active Sector 1+ plasma volleys, orbital **Void Snipers**, and the 3-phase **Nullifier Sovereign**. In **v2.6.0**, Signal Breacher pairs a **Hard-Sci-Fi Orbital Command UI** (custom brushed-titanium Google Flow HUD chrom

This pass reviewed selected source files for swarm choreography, generated weapons, tactical progression, run configuration, and save import/export. Other feature descriptions below still rely on project documentation unless specifically marked as code-reviewed.

## Code-reviewed implementation notes

**Evidence level:** Code-reviewed selected systems; broader feature map is documentation-based.

- **Swarm choreography:** pure helpers calculate cubic Bezier entry curves, formation slot offsets, and curving dive velocities. `pickSquadTemplateForStage` selects a squad template by stage and roll. The simulation uses bounded capacities of 128 enemy slots, 32 pending spawns, and 12 armada groups; dive telegraphs last 0.85 seconds and sniper charge lasts 1.4 seconds.
- **Generated weapons:** `generateProceduralWeaponRoll` combines a chassis, allowed delivery, payload, and up to two allowed modifiers using an injected random-number function. The returned definition includes combat stats and a visual recipe, keeping generated gameplay data paired with layered presentation data.
- **Tactical progression:** the registry contains 28 tactical skill nodes in four branches. Unlock checks use parent ranks and branch-point thresholds; upgrades enforce available points and rank caps; a separate function aggregates node ranks into runtime bonuses.
- **Run configuration:** defaults and imported values are sanitized and clamped before storage. Optional seed text maps deterministically to an unsigned 32-bit value.
- **Save import/export:** schema-v2 envelopes include app/game identifiers and an FNV-1a checksum over canonicalized payload data. Import validates identifiers and checksum, sanitizes profile fields, and supports migration from schema v1.

**Code paths read:** `src/domain/swarmPatterns.ts`, `src/engine/swarmSimulation.ts`, `src/domain/proceduralWeapons.ts`, `src/domain/skillTreeRegistry.ts`, `src/persistence/runConfigStore.ts`, and `src/persistence/cloudSaveBridge.ts` under `Game Development\signal-breacher`.

The project README and architecture guide also describe camera behavior, XP collection, permanent research, companion operators, renderer backends, audio, and the in-game studio. Those broader features were not individually checked in source during this pass and remain documentation-based.

**Source references:** [Project README](../source-notes/projects/signal-breacher/README.md), [System architecture](../source-notes/projects/signal-breacher/ARCHITECTURE.md), [UI chrome prompts](../source-notes/projects/signal-breacher/GOOGLE_FLOW_UI_CHROME_PROMPTS.md).

## Other searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Combat and abilities:** `src\assets`, `src\assets\layeredWeaponComposer.ts`, `src\assets\weaponLayerRegistry.ts`, `src\domain`, `src\domain\proceduralWeapons.ts`, `src\domain\skillTreeRegistry.ts`
- **Procedural generation and levels:** `src\domain`, `src\domain\proceduralWeapons.ts`
- **Saving and persistence:** `src\persistence`, `src\persistence\cloudSaveBridge.ts`, `src\persistence\persistence.test.ts`, `src\utils`, `src\utils\storage.ts`
- **Dialogue and narrative:** `src\domain`, `src\domain\storyAndSwarm.test.ts`, `src\domain\storyContent.ts`, `src\ui`, `src\ui\StoryBeatOverlay.tsx`
- **UI and input:** `src\input`, `src\input\touchControlController.ts`, `src\ui`, `src\ui\GameMenusOverlay.tsx`, `src\ui\TouchHudControls.tsx`
- **Managers and services:** `src\effects`, `src\effects\effectsManager.ts`
- **Audio and visuals:** `src\audio`, `src\audio\audioAssetBank.ts`, `src\audio\musicEngine.ts`, `src\audio\synthAudio.ts`, `src\editor`, `src\editor\SandboxAudioTab.tsx`
- **Data and configuration:** `capacitor.config.ts`, `vite.config.ts`, `src\persistence`, `src\persistence\runConfigStore.ts`, `src\persistence\settingsStore.ts`, `src\shaders`

## Documentation assessment

- **Source documentation status:** Existing documentation: 14 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Game Development\signal-breacher\.impeccable.md`
- `Game Development\signal-breacher\README.md`
- `Game Development\signal-breacher\TODO.md`
- `Game Development\signal-breacher\docs\ARCHITECTURE.md`
- `Game Development\signal-breacher\docs\GOOGLE_FLOW_UI_CHROME_PROMPTS.md`
- `Game Development\signal-breacher\docs\Signal-Breacher-v2.6-Showcase.pdf`
- `Game Development\signal-breacher\docs\assets\ELEVENLABS_SFX_PROMPTS.md`
- `Game Development\signal-breacher\docs\assets\GOOGLE_FLOW_ART_REMAKE_PROMPTS.md`
- `Game Development\signal-breacher\docs\assets\GOOGLE_FLOW_PROMPTS.md`
- `Game Development\signal-breacher\docs\itch\ITCH_IO_PAGE.md`
- `Game Development\signal-breacher\docs\superpowers\specs\2026-12-03-signal-breacher-polish-and-swarms-design.md`
- `Game Development\signal-breacher\docs\superpowers\specs\2026-12-04-cv-theme-and-faction-art-redesign-design.md`
- `Game Development\signal-breacher\docs\superpowers\specs\2026-12-04-procedural-bullet-hell-and-android-perf-design.md`
- `Game Development\signal-breacher\docs\superpowers\specs\2026-12-07-deep-void-rpg-camera-and-ai-design.md`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 79 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
