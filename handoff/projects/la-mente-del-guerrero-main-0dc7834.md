# la-mente-del-guerrero-main

## Registry fields

- **Stable ID:** `la-mente-del-guerrero-main-0dc7834`
- **Source path:** `Software Development\la-mente-del-guerrero-main`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 12
- Child directories: 6
- Source-like files in scannable subtree: 72 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 31
- Project markers: `package.json`, `readme.md`
- Child locations counted (excluding common generated/dependency paths): 43

## Existing description and features

Project README: `README.md`. Headings: Overview; Core Modules; Interface Preview; Platform Architecture; Student & Commerce Journey; Quick Start; Prerequisites; 1. Install Dependencies; 2. Configure Environment (Optional); 3. Start Full-Stack Server

README excerpt:

> **Modular Digital Academy, 21-Day Interactive Diary, PNL Mastery LMS, Commerce & Mentorship Platform** --- **La Mente del Guerrero** is a full-stack modular education, commerce, and mentorship platform built with **React 19**, **TypeScript**, **Express**, and **Supabase SQL/RLS**. It powers an end-to-end digital academy featuring the **21-Day Warrior Diary**, **PAUSA Method**, **PNL Basic & PRO Mastery** tracks, live **Zoom Mentorships**, an **ONVO-ready Commerce Engine**, **Student CRM**, and role-based **Executive Analytics**. --- | Module | Capabilities | | :--- | :--- | | **Identity & RBAC** | Multi-role access control (`student`, `mentor`, `administrator`, `super_administrator`), email verification gates, rate limiting, and horizontal/vertical IDOR protection. | | **Content Studio** | 15 structured content types with immutable version snapshots, folder cycle guards, scheduled publis

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Documentation-verified platform feature map

The README describes a modular digital academy, commerce, and mentorship platform built with React, TypeScript, Express, and Supabase.

- **Learning:** 21-Day Warrior Diary, PAUSA Method, PNL Basic/PRO tracks, progress states, assessments, and certificates.
- **Content operations:** content studio with typed content records, version snapshots, scheduling, and deletion safeguards.
- **Commerce and student workflows:** product/catalog and order state handling, coupons/bundles, student CRM, mentor-scoped notes/consent, mentorship scheduling, and Zoom integration.
- **Cross-cutting systems:** role-based identity, separate notification channels, and separate commercial/educational/operational analytics.

This is a README-based feature map; behavior and implementation details require source review. **Evidence path:** `README.md` under `Software Development\la-mente-del-guerrero-main`.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Networking and integration:** `src\lib`, `src\lib\api.ts`, `tests`, `tests\e2e-platform-integration.test.ts`
- **Data and configuration:** `vite.config.ts`

## Documentation assessment

- **Source documentation status:** Existing documentation: 31 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Software Development\la-mente-del-guerrero-main\README.md`
- `Software Development\la-mente-del-guerrero-main\TODO.md`
- `Software Development\la-mente-del-guerrero-main\docs\00-project-overview.md`
- `Software Development\la-mente-del-guerrero-main\docs\manual-del-dueno.md`
- `Software Development\la-mente-del-guerrero-main\docs\analytics\metrics-methodology.md`
- `Software Development\la-mente-del-guerrero-main\docs\architecture\authorization-model.md`
- `Software Development\la-mente-del-guerrero-main\docs\architecture\database-design.md`
- `Software Development\la-mente-del-guerrero-main\docs\architecture\domain-model.md`
- `Software Development\la-mente-del-guerrero-main\docs\architecture\integrations.md`
- `Software Development\la-mente-del-guerrero-main\docs\architecture\system-architecture.md`
- `Software Development\la-mente-del-guerrero-main\docs\commerce\onvo-pre-integration.md`
- `Software Development\la-mente-del-guerrero-main\docs\communications\email-smtp-dns-strategy.md`
- `Software Development\la-mente-del-guerrero-main\docs\implementation\acceptance-criteria.md`
- `Software Development\la-mente-del-guerrero-main\docs\implementation\changelog.md`
- `Software Development\la-mente-del-guerrero-main\docs\implementation\release-checklist.md`
- `Software Development\la-mente-del-guerrero-main\docs\implementation\roadmap.md`
- `Software Development\la-mente-del-guerrero-main\docs\migration\current-state.md`
- `Software Development\la-mente-del-guerrero-main\docs\migration\executive-report.md`
- Plus 13 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 72 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
