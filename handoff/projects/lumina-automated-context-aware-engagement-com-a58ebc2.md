# Lumina Automated Context-Aware Engagement & Compliance Engine

## Registry fields

- **Stable ID:** `lumina-automated-context-aware-engagement-com-a58ebc2`
- **Source path:** `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine`
- **Tentative type:** JavaScript / web project
- **Classification confidence:** Medium
- **Human keep/document decision:** Pending
- **Scan date:** 2026-12-10

## What the scan found

- Direct files: 35
- Child directories: 8
- Source-like files in scannable subtree: 67 (may include vendored or asset code; not individually reviewed)
- Project-local documentation files in root, docs folders, or README files: 23
- Project markers: `package.json`, `readme.md`, `requirements.txt`
- Child locations counted (excluding common generated/dependency paths): 32

## Existing description and features

Project README: `README-MIGRATION.md`. Headings: 🚀 Migration Complete: Flask → Supabase Edge Functions; ✅ **MIGRATION SUCCESSFUL**; 🔄 **What Changed**; **Backend Architecture**; **Frontend Configuration**; **Deployment Infrastructure**; 🌐 **Live Demo URLs**; **Frontend (Vercel)**; **Backend (Supabase Edge Functions)**; **API Endpoints**

README excerpt:

> The Lumina Engine has been successfully migrated from Flask backend to Supabase Edge Functions, fixing all 404 deployment issues and creating a production-ready prompt orchestration system. --- - **Before**: Flask on Vercel serverless (❌ 404 errors) - **After**: TypeScript Edge Functions on Supabase (✅ Fully functional) - Updated API service to use Supabase Edge Functions - Modified environment variables for production - Removed Flask-specific configurations - Created Supabase Edge Functions deployment - Updated Vercel configuration for static hosting - Set up environment variables and secrets --- ``` ``` ``` ``` All endpoints are fully functional: - `GET /api/v1/ping` - LM Studio connectivity test - `GET /api/v1/domains` - Domain configurations - `GET /api/v1/compliance/metrics` - Compliance statistics - `GET /api/v1/compliance/violations` - Security events - `POST /api/v1/orchestrate` 

Mechanics/features captured in this pass: use the linked audit or README excerpt above where available. Other code behavior has not yet been inspected; no mechanics are inferred from file counts alone.

## Searchable system clues (unverified)

These clues come from exact words in sampled source-code filenames and their folders. They are navigation aids, not verified descriptions; imported code may still appear.
- **Managers and services:** `frontend\src\services`
- **Networking and integration:** `backend\app\api`, `backend\app\api\v1`, `backend\app\api\v1\endpoints`, `backend\tests`, `backend\tests\test_api.py`, `frontend\src\services`
- **Data and configuration:** `backend\app\core`, `backend\app\core\config.py`, `frontend`, `frontend\eslint.config.js`, `frontend\postcss.config.js`, `frontend\tailwind.config.js`

## Documentation assessment

- **Source documentation status:** Existing documentation: 23 files detected; coverage not verified
- **Prior registry audit:** No matching audit found by name
- **Documentation gap:** Implementation/usage coverage is not verified from file counts; inspect existing notes.

Representative documentation paths:
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\CHANGELOG-ES.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\CHANGELOG.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\CONTRIBUTING-ES.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\CONTRIBUTING.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\DEPLOY-NOW.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\DEPLOYMENT-COMPLETION.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\DEPLOYMENT.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\DOCS-EN.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\DOCS-ES.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\last interactions.txt`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\lumina_audit_report.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\lumina_prompt_engineer_audit_report.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\MIGRATION-SUMMARY.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\README-MIGRATION.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\README-RECRUITER.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\README.md`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\requirements.txt`
- `Dialogue Labs Development\Lumina Automated Context-Aware Engagement & Compliance Engine\resume.pdf`
- Plus 5 more listed under this project tree.

## Advisory preservation assessment

- **Recommendation:** Likely worth reviewing for reusable mechanics, features, or implementation patterns. Human decision pending.
- **Reason/evidence:** Project markers and 67 source-like files were detected in the scannable subtree; files were not individually reviewed.
- This is an advisory for your review, not a keep, delete, or documentation decision.

## Open review items

- Confirm whether this is an independent project, a version, a backup, a resource folder, or a workspace grouping.
- Confirm whether the source documentation explains how to reuse its mechanics and implementation.
- Add your decision under **Human keep/document decision** after review.
