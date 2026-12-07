# security-auditor: inspection checklist & evidence guide

> Versi 1.2.0 (`2026-12-07` — OWASP ASVS `5.0.0` Baseline & Contractual Access Scope). Ini merupakan checklist internal operasional, **bukan kutipan klausul ISO**. Selalu konfirmasi edisi di `../../../standards/registry.json`.

## Test protocol

1. Tuliskan scope, target build, reviewer, data classification, otorisasi tertulis, serta batasan akses repositori/lingkungan sesuai `MSA`/`SOW`/`NDA`.
2. Tetapkan target profil risiko OWASP ASVS `5.0.0` (`Level 1`, `Level 2`, atau `Level 3` — bersifat kumulatif pada `V1–V17`); catat requirement ID kanonis `v5.0.0-<ch>.<sec>.<req>` yang berlaku maupun yang dikecualikan.
3. Periksa tiap item menggunakan static review, controlled dynamic test, atau document sampling sesuai ketersediaan dan otorisasi.
4. Simpan evidence ber-ID dengan URI, timestamp, commit/build hash, serta permission yang tepat tanpa menyertakan secrets atau PII.
5. Status hanya `pass` bila evidence mendukung; `not-tested` bila tidak diuji, `not-applicable` memerlukan rationale dan sign-off owner.
6. Temuan dalam `reports/security-auditor.json` mengacu ke evidence ID dan standard ID (`OWASP-ASVS` `5.0.0` / `v5.0.0-<ch>.<sec>.<req>`) yang valid.

## Detailed controls

| ID | Inspeksi | ASVS 5.0.0 Domain | Metode bukti minimum | Jika gagal/tidak diuji |
|---|---|---|---|---|
| 01 | Seluruh endpoint, API route, dan background job menerapkan explicit authorization decision (default deny / role check). | `V8` Authorization | Review source / integration test pada environment berizin; simpan artifact URI, commit/build, hasil dan penilai. | Jika tidak terbukti: `not-tested` / `suspected`; jika gagal: finding dengan severity berbasis dampak. |
| 02 | Object-level access & tenant/ownership isolation diuji lintas user maupun anon vs. admin/service-role. | `V8` Authorization | Static/integration check RLS, object-ownership query filter, serta test lintas role berizin. | Jika tidak terbukti: `not-tested` / `suspected`; jika gagal: finding dengan severity berbasis dampak. |
| 03 | Secrets, HMAC signing keys, dan service tokens tidak hardcoded atau bocor di logs, build artifacts, maupun bundle client. | `V13` Configuration & `V14` Data Protection | Scan source, `.env.example`, client bundle, dan CI logs; pastikan `crypto.timingSafeEqual` / HMAC aman untuk cookie admin. | Jika tidak terbukti: `not-tested` / `suspected`; jika gagal: finding kritis/tinggi + rotasi segera. |
| 04 | Transport security (`HTTPS`/TLS sesuai lingkungan target) & proteksi data saat disimpan selaras klasifikasi & `UU PDP`/`GDPR`. | `V12` Secure Communication, `V11` Cryptography & `V14` Data Protection | Verifikasi konfigurasi TLS gateway, cookie flags (`HttpOnly`, `SameSite`, `Secure`), dan enkripsi storage terkelola. | Jika tidak terbukti: `not-tested` / `suspected`; jika gagal: finding sesuai tingkat eksposur. |
| 05 | Dependency & framework vulnerabilities (`npm audit`, SBOM/SCA) dipilah berdasarkan reachability, exploitability, dan patch vendor. | `V15` Secure Coding and Architecture | Jalankan `npm audit --omit=dev --json` + analisis advisories; verifikasi apakah versi rentan tercapai runtime (`BLOCKED` bila unresolved critical/high). | Unresolved reachable critical/high memblokir rilis hingga mitigasi/upgrade atau risk acceptance sah. |
| 06 | Input validation dilakukan server-side (schema + length bounds) dan output encoding diterapkan sesuai konteks (`HTML`/SVG/URL/JSON). | `V1` Encoding and Sanitization, `V2` Validation and Business Logic & `V3` Web Frontend Security | Audit Zod/server validators, sanitasi/CSP `dangerouslySetInnerHTML`, serta penolakan payload tak terstruktur. | Jika tidak terbukti: `not-tested` / `suspected`; jika gagal: finding XSS/injection sesuai bukti. |
| 07 | Upload file & remote SVG diproteksi (magic-bytes/extension check, batas ukuran, UUID naming, sandboxed CSP `script-src 'none'`). | `V5` File Handling | Review endpoint upload (`/api/blog/upload`), verifikasi rejection tipe ilegal & header SVG sandbox di `next.config.ts`. | Jika tidak terbukti: `not-tested` / `suspected`; jika gagal: finding stored XSS / file upload abuse. |
| 08 | Session controls, HMAC cookie expiry, token revocation, dan proteksi CSRF/SameSite terverifikasi. | `V7` Session Management & `V3` Web Frontend Security | Review `lib/adminAuth.ts` & `/api/admin/auth`; uji tampered cookie, expired token, dan logout cookie clearing. | Jika tidak terbukti: `not-tested` / `suspected`; jika gagal: finding broken session/CSRF. |
| 09 | Security events, lead submissions, dan audit trail tercatat dengan baik tanpa menyimpan PII sensitif ke analytics/GA4/logs. | `V16` Security Logging and Error Handling | Verifikasi consent-gated telemetry (`lib/analytics.ts`), struktur log bebas PII/secret, dan tabel/policy `inquiries`. | Jika ditemukan PII ke GA4/logs: finding kepatuhan privasi prioritas tinggi. |
| 10 | Security headers, Content Security Policy (CSP), dan CORS/origin bounds terkonfigurasi sesuai threat model deployment. | `V13` Configuration, `V3` Web Frontend Security & `V4` API and Web Service | Verifikasi response headers (`X-Frame-Options`, `X-Content-Type-Options`, CSP, CORS); catat limitasi CDN/Vercel vs. Next runtime. | Jika belum diverifikasi pada host staging/prod: tandai `not-tested` dengan owner action. |
| 11 | Akses repositori Git, branch protection, dan collaborator onboarding/offboarding sesuai kontrak proyek (`MSA`/`SOW`) dan prinsip least privilege. | Internal Gov & `NIST-SSDF` | Cocokkan daftar kolaborator repo, scope NDA, & klausul serah terima/visibilitas kode terhadap kontrak aktif; hindari klaim akses tanpa dasar kontrak. | Jika menyimpang dari kontrak atau over-privileged: buat temuan tata kelola akses & eskalasi owner. |
| 12 | Test scope, aturan keselamatan, serta klasifikasi pembuktian OWASP ASVS `5.0.0` (bukan sekadar checklist Top 10) disetujui dan didokumentasikan. | `V1–V17` Verification Governance | Periksa intake record (`governance/PROJECT-INTAKE.md`) dan keterlacakan ID `v5.0.0-<ch>.<sec>.<req>`. | Jika scope belum ditandatangani: `not-tested` / `blocked` sebelum active testing. |

## Completion criteria

- Tidak ada confirmed exploitable critical/high (termasuk unresolved dependency CVEs yang reachable) tanpa mitigation atau risk acceptance sah berjangka waktu.
- ASVS `5.0.0` control mapping (`V1–V17`, Level `L1`/`L2`/`L3`) punya test method, evidence ID, dan status per-kontrol yang jujur.
- No unauthorized intrusive scans, exploitation, availability disruption, or secrets exposure.
- Not-tested controls dinyatakan eksplisit; jangan klaim OWASP ASVS `5.0.0` fully compliant.

## Common false positives & safeguards

- Tidak menjalankan brute force, mass scanning, credential abuse atau destructive exploit pada live system.
- Jangan mengirim secrets/PII ke laporan, issue publik atau third-party tool.
- Jangan menganggap SAST result sebagai confirmed exploit.

## References

- [OWASP-ASVS](https://asvs.owasp.org/) — 5.0.0
- [OWASP-WSTG](https://wstg.owasp.org/v4.2/) — 4.2 pinned
- [OWASP-TOP10](https://owasp.org/projects/top-ten/) — 2025
- [ISO-27001](https://www.iso.org/standard/27001) — 2022+Amd1:2024
- [ISO-27002](https://www.iso.org/standard/75652.html) — 2022
- [NIST-SSDF](https://csrc.nist.gov/pubs/sp/800/218/final) — 1.1 final

Catatan: material berlisensi tidak dipaketkan. `not-applicable` ditentukan oleh konteks/kebijakan dengan owner sign-off, bukan pilihan default AI.
