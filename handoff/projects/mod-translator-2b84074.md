# Mod Translator

## Registry fields

- **Stable ID:** `mod-translator-2b84074`
- **Source path:** `Skyrim Related Development\Mod Translator`
- **Tentative type:** Unity / C# project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 6
- Child directories: 11
- Source-like files in scannable subtree: 155 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 11
- Project markers: `readme.md`, `modtranslator.sln`
- Child locations counted (excluding common generated/dependency paths): 86

## Existing description and features

Project README: `README.md`. Headings: Mod Localization Workbench; Why Skyrim Translators Use Mod Localization Workbench; Key Engineering Pillars; Visual Tour; End-to-End Localization Pipeline & System Topology; Community Ecosystem & How to Contribute; Quickstart; Option A — Download Single-File Portable Release *(Recommended)*; Launch the desktop workbench (or drag & drop any .esp / .esm / .esl / .bsa / .locproj onto the window); Run headless CLI checks or launch the 14-tool MCP stdio server directly from the same .exe

README excerpt:

> **The local-first, community-driven IDE for Skyrim SE / AE mod localization.** *Zero-ESP-overwrite DSD exports · Safe 3-tier `.PEX` patching · Portable `.locdict` `N1`–`N6` canon · Native `.FUZ` voice & book inspection · Optional AI & 14-tool MCP server.* **Download Release** · **Visual Tour** · **User & MCP Guide** · **Architecture** · **Community Contributions** --- Traditional plugin translators treat mod localization like isolated spreadsheet rows inside monolithic `.ESP` copies that break whenever a mod author updates masters, scripts, or FOMODs. **Mod Localization Workbench** approaches modding as software engineering: \> [!TIP] \> **Built for real Skyrim load orders:** Ship **Dynamic String Distributor (DSD)** JSON packs by default so players never risk dirty `.ESP` overwrites, missing quests, or broken save-game FormIDs — while still surgically patching safe `.PEX` MCM labels, SkyU

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Actors and characters:** `src\ui-workbench\src\components\phase4`, `src\ui-workbench\src\components\phase4\DialogueAudioPlayer.tsx`
- **AI and pathfinding:** `src\ModTranslator.AiGateway`, `src\ModTranslator.AiGateway\AiBatchCoordinator.cs`, `src\ModTranslator.AiGateway\AiBatchModels.cs`, `src\ModTranslator.AiGateway\AiConnectionDetector.cs`, `src\ModTranslator.AiGateway\OpenAiCompatibleProvider.cs`, `src\ModTranslator.Host.Desktop\Rpc`
- **Saving and persistence:** `src\ModTranslator.Persistence.Sqlite`, `src\ModTranslator.Persistence.Sqlite\Dictionaries`
- **Dialogue and narrative:** `src\ui-workbench\src\components\phase4`, `src\ui-workbench\src\components\phase4\DialogueAudioPlayer.tsx`
- **UI and input:** `scripts`, `scripts\verify-ui-playwright.py`, `src\ui-workbench`, `src\ui-workbench\src`, `src\ui-workbench\src\components`, `src\ui-workbench\src\components\WorkbenchContextMenu.tsx`
- **Managers and services:** `src\ui-workbench\src\components\dictionaries`, `src\ui-workbench\src\components\dictionaries\DictionaryManagerPanel.tsx`
- **Audio and visuals:** `src\ModTranslator.Binary.Bethesda\Audio`, `src\ModTranslator.Binary.Bethesda\Audio\FuzAudioReader.cs`, `src\ui-workbench\src\components\phase4`, `src\ui-workbench\src\components\phase4\DialogueAudioPlayer.tsx`
- **Networking and integration:** `src\ui-workbench\src\rpc`, `src\ui-workbench\src\rpc\popoutSync.ts`
- **Data and configuration:** `src\ModTranslator.AiGateway`, `src\ModTranslator.AiGateway\AiBatchModels.cs`, `src\ModTranslator.Binary.Bethesda\Config`, `src\ModTranslator.Binary.Bethesda\Pex`, `src\ModTranslator.Binary.Bethesda\Pex\PexModels.cs`, `src\ModTranslator.Domain\Dictionaries`

## Documentation assessment

- **Source documentation status:** Existing documentation: 11 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Skyrim Related Development\Mod Translator\CONTRIBUTING.md`
- `Skyrim Related Development\Mod Translator\README.md`
- `Skyrim Related Development\Mod Translator\docs\architecture-suite-v2.md`
- `Skyrim Related Development\Mod Translator\docs\architecture.md`
- `Skyrim Related Development\Mod Translator\docs\binary-formats-and-contracts.md`
- `Skyrim Related Development\Mod Translator\docs\database-schema.md`
- `Skyrim Related Development\Mod Translator\docs\multi-branch-migration-guide.md`
- `Skyrim Related Development\Mod Translator\docs\planned-texture-translation.md`
- `Skyrim Related Development\Mod Translator\docs\releasing.md`
- `Skyrim Related Development\Mod Translator\docs\translating-the-app.md`
- `Skyrim Related Development\Mod Translator\docs\user-and-cli-guide.md`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 155 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
