# portfolio-site

## Registry fields

- **Stable ID:** `portfolio-site-e1f9bcc`
- **Source path:** `Business Profile Creation\portfolio-site`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 18
- Child directories: 16
- Source-like files in scannable subtree: 56 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 10
- Project markers: `package.json`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 28

## Existing description and features

Project README: `README.md`. Headings: Portfolio — Jostin Mauricio López Sobalbarro; Stack; Key Structure; Local Verification; Runtime Disclosure

README excerpt:

> Personal engineering portfolio and dual-track CV hub showcasing deterministic business software, ERP workflow tooling, desktop binary pipelines, and compliance-guarded AI applications. **Live Site:** jostinlopez-github-io.vercel.app --- - **Frontend:** React 19.2, Vite 7.2, Tailwind CSS 3.4, Framer Motion 12.29, `lucide-react` - **Localization:** `i18next` / `react-i18next` (English and Spanish toggle) - **Content Validation & Editor:** JSON-schema-driven project catalog (`Ajv` + `@rjsf/core`, lazy-loaded via `Ctrl+Shift+E`) - **Testing & Quality:** ESLint 9, Vitest 4.0 (`jsdom` + Testing Library), Playwright E2E, GitHub Actions CI (`ubuntu-24.04`) - **Deployment:** Vercel (root SPA config via `vercel.json`) --- - `src/data/projects.json` — Curated catalog pairing 3 flagship projects (`ClearDock`, `Mod Localization Workbench`, `Lumina`) with 7 secondary engineering repositories, schema-v

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Saving and persistence:** `api`, `api\save-content.js`
- **UI and input:** `src\components\ui`
- **Networking and integration:** `api`, `api\sync-projects.js`, `e2e`, `e2e\github-sync.spec.js`, `src\components`, `src\components\GitHubSyncPanel.jsx`
- **Data and configuration:** `eslint.config.js`, `playwright.config.js`, `postcss.config.js`, `tailwind.config.js`, `vite.config.js`, `src\components`

## Documentation assessment

- **Source documentation status:** Existing documentation: 10 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Business Profile Creation\portfolio-site\ACTIVE.md`
- `Business Profile Creation\portfolio-site\AGENTS.MD`
- `Business Profile Creation\portfolio-site\AUDIT.md`
- `Business Profile Creation\portfolio-site\lint_output.txt`
- `Business Profile Creation\portfolio-site\README.md`
- `Business Profile Creation\portfolio-site\api\README.md`
- `Business Profile Creation\portfolio-site\docs\ENGINEERING-STANDARDS.md`
- `Business Profile Creation\portfolio-site\docs\UI-GUIDELINES-REPORT.md`
- `Business Profile Creation\portfolio-site\docs\UI-Guidelines.md`
- `Business Profile Creation\portfolio-site\_legacy_v1\README.md`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 56 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
