# Jafeth Web

## Registry fields

- **Stable ID:** `jafeth-web-8efbff7`
- **Source path:** `WEB Development\Jafeth Web`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 23
- Child directories: 6
- Source-like files in scannable subtree: 54 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 4
- Project markers: `package.json`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 37

## Existing description and features

Project README: `README.md`. Headings: Getting Started; or; or; or; Learn More; Deploy on Vercel

README excerpt:

> This is a Next.js project bootstrapped with `create-next-app`. First, run the development server: ```bash npm run dev yarn dev pnpm dev bun dev ``` Open with your browser to see the result. You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file. This project uses `next/font` to automatically optimize and load Geist, a new font family for Vercel. To learn more about Next.js, take a look at the following resources: - Next.js Documentation - learn about Next.js features and API. - Learn Next.js - an interactive Next.js tutorial. You can check out the Next.js GitHub repository - your feedback and contributions are welcome! The easiest way to deploy your Next.js app is to use the Vercel Platform from the creators of Next.js. Check out our Next.js deployment documentation for more details.

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **AI and pathfinding:** `src\components\shared`, `src\components\shared\NavigationHeader.tsx`
- **Saving and persistence:** `src\app\[locale]\dashboard`, `src\app\[locale]\dashboard\loading.tsx`, `src\app\[locale]\dashboard\day\[id]`, `src\app\[locale]\dashboard\day\[id]\loading.tsx`, `src\components\shared`, `src\components\shared\LoadingSkeletons.tsx`
- **UI and input:** `src\components\ui`, `src\data`, `src\data\ui-content.ts`
- **Networking and integration:** `src\app\api\checkout`, `src\app\api\webhooks\lemon-squeezy`, `src\app\api\webhooks\stripe`
- **Data and configuration:** `next.config.ts`, `src\data`, `src\data\curriculumData.ts`

## Documentation assessment

- **Source documentation status:** Partial: 4 documentation files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `WEB Development\Jafeth Web\AGENTS.md`
- `WEB Development\Jafeth Web\CLAUDE.md`
- `WEB Development\Jafeth Web\DEPLOYMENT.md`
- `WEB Development\Jafeth Web\README.md`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 54 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
