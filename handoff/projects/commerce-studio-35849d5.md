# commerce-studio

## Registry fields

- **Stable ID:** `commerce-studio-35849d5`
- **Source path:** `WEB Development\Store RBK - Copy\commerce-studio`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 14
- Child directories: 8
- Source-like files in scannable subtree: 74 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 4
- Project markers: `package.json`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 48

## Existing description and features

Project README: `README.md`. Headings: Commerce Studio; Layout and UX notes; Supabase bootstrap; Getting Started; or; or; or; Learn More; Deploy on Vercel

README excerpt:

> Fresh storefront starter with Supabase, Cloudinary, and editable branding. Guest checkout is supported: customers can place orders without an account, with WhatsApp number required and email optional. Sign-in is still recommended if they want to save order history. - The **admin area** uses a wide responsive shell so dashboard, catalog, stock, and branding pages can use the available desktop space without clipping. - The **storefront** uses the same spacious treatment across the homepage, product pages, cart, checkout, tracking, account, and success flows. - Larger breakpoints use expanded content columns, while centered utility pages and drawers stay intentionally narrow for readability. - Run `supabase/migrations/0001_baseline.sql` on a fresh project. - Then run `supabase/seed.sql` for the starter branding row and the `Shirts` / `Mugs` categories. - Create an auth user in Supabase Auth

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Inventory and items:** `src\components\admin`, `src\components\admin\InventoryLog.tsx`, `src\lib\queries`, `src\lib\queries\inventory.ts`
- **Managers and services:** `src\components\admin`, `src\components\admin\CategoryManager.tsx`, `src\components\admin\ImageManager.tsx`
- **Networking and integration:** `src\app\api\cloudinary-sign`, `src\app\api\email\order-confirmation`
- **Data and configuration:** `next.config.ts`, `src\components\admin`, `src\components\admin\AdminSettingsWidget.tsx`

## Documentation assessment

- **Source documentation status:** Partial: 4 documentation files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `WEB Development\Store RBK - Copy\commerce-studio\AGENTS.md`
- `WEB Development\Store RBK - Copy\commerce-studio\CLAUDE.md`
- `WEB Development\Store RBK - Copy\commerce-studio\README.md`
- `WEB Development\Store RBK - Copy\commerce-studio\TODO.md`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 74 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
