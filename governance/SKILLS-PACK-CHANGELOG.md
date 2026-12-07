# Changelog

## 1.2.0 — 2026-12-07

- Migrated security audit baseline and checklist controls to **OWASP ASVS 5.0.0** (`V1–V17`, cumulative `L1`/`L2`/`L3` risk profiles, canonical `v5.0.0-<ch>.<sec>.<req>` IDs).
- Expanded `security-auditor` checklist with explicit upload/SVG CSP sandboxing, PII-free telemetry checks, dependency reachability gates, and contractual repo boundaries.
- Updated `cicd-security-auditor` checklist (`11`) and `governance/PROJECT-INTAKE.md` (`repository_access_contract` & `asvs_profile`) so repository visibility and collaborator access strictly match active `MSA`/`SOW`/`NDA` project contracts.
- Reconciled `governance/FEATURE-STANDARDS-AUDIT-REPORT.md` to current quality-gate truth (honest `BLOCKED` release status on open CVEs and external owner clearances).

## 1.1.0 — 2026-11-23

- Added **cobit-governance-auditor** with field checklist (13 skills total).
- Added COBIT 7 registry source and provisional COBIT 2019 compatibility crosswalk (17 selected objectives; no invented COBIT 7 equivalences).
- Added governance operating model, risk/RACI/capability/monitoring policies, traceability and adoption roadmap.
- Added four governance record JSON Schemas + governance gate results schema and synthetic examples.
- Added semantic validation of ownership, referenced and verified evidence, role independence, assessment scope, and overdue risk/monitoring.
- Added four governance gates to enterprise/regulated quality profiles; fail-closed integration into existing release evaluator.
- Added governance tests for negative cases, positive internal readiness, mixed project, forged gate bypass and exception expiry.
- Original 12 skills, release-evidence schemas, ISO/OWASP standards and original test suite retained.

# Changelog

## 1.0.0 — 2026-11-23

- Introduced 12 skills with actionable workflows and local checklists.
- Added standards registry, JSON schemas, fail-closed quality profiles and validators.
- Added synthetic examples, unit tests and CI workflow.
