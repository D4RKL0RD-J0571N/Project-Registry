# store-rbk

## Registry fields

- **Stable ID:** `store-rbk-b6977e3`
- **Source path:** `WEB Development\Store RBK\store-rbk`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 18
- Child directories: 13
- Source-like files in scannable subtree: 8654 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 5
- Project markers: `package.json`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 15671

## Existing description and features

Project README: `README.md`. Headings: Store RBK — Accessible Storefront, Retail POS & Inventory Hub; Key Features; Quick Start; Database Migration & Multi-Platform Releases

README excerpt:

> Store RBK is an everyday retail storefront, counter Cash Register (POS), inventory control center, and store Personalization Hub built on Next.js, Tailwind CSS, and Supabase PostgreSQL. Designed specifically for **clarity, large readable text, high contrast, and effortless use** by non-technical and older adults, and packaged for **Web (PWA)**, **Windows Desktop (Electron)**, and **Android (Capacitor)**. - **Always-Visible Accessibility Bar**: Text size (`A / A+ / A++`), WCAG AAA High Contrast mode, Help Hints, Light/Dark mode, and 1-click Español/English + CRC/USD toggles. - **Customer Storefront**: Clear product catalog with search and category filters, live stock badges, 1-step checkout, WhatsApp confirmation, and order tracking. - **In-Store Cash Register (POS)**: Touch-friendly counter sales, SKU search/Enter shortcut, Cash/SINPE/Card/Transfer payments, quick-bill change calculator,

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Inventory and items:** `src\components\admin`, `src\components\admin\InventoryLog.tsx`, `src\lib\queries`, `src\lib\queries\inventory.ts`
- **Managers and services:** `src\components\admin`, `src\components\admin\CategoryManager.tsx`, `src\components\admin\ImageManager.tsx`
- **Networking and integration:** `src\app\api\cloudinary-sign`, `src\app\api\email\order-confirmation`
- **Data and configuration:** `capacitor.config.ts`, `next.config.ts`, `src\components\providers`, `src\components\providers\StoreConfigProvider.tsx`

## Documentation assessment

- **Source documentation status:** Partial: 5 documentation files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `WEB Development\Store RBK\store-rbk\AGENTS.md`
- `WEB Development\Store RBK\store-rbk\CLAUDE.md`
- `WEB Development\Store RBK\store-rbk\README.md`
- `WEB Development\Store RBK\store-rbk\RELEASES.md`
- `WEB Development\Store RBK\store-rbk\.cache\gradle\wrapper\dists\gradle-8.14.3-all\10utluxaxniiv4wxiphsi49nj\gradle-8.14.3\init.d\readme.txt`

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 8654 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
