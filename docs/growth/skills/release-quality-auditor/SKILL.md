---
name: release-quality-auditor
description: "Audit dan implementasikan Automated Quality Assurance untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# Automated Quality Assurance
Gunakan saat tugas menyentuh Automated Quality Assurance. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-11, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-11.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Gunakan stack aktual; integrasikan lint, typecheck, unit, E2E, accessibility, SEO crawl, visual regression dan Lighthouse CI sesuai risiko.
   - Jangan mengarang hasil test; status NOT_RUN/UNKNOWN jika tidak tersedia. Gunakan staging, test credentials dan synthetic data.
   - Simpan bukti hasil, commit SHA, environment dan reviewer; gate blocking untuk kegagalan fungsional kritis, PII leak, broken indexability atau regresi yang disepakati.
   - Tidak deploy production, mengubah tracking live, atau menimpa brand tanpa persetujuan pemilik.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-11-01: Semua gate wajib PASS atau pengecualian tertulis berjangka; tidak ada pengecualian untuk kebocoran data atau kehilangan lead yang diketahui.
- AC-11-02: Rollback dan smoke test tersedia; human approval direkam.

## Evidence
CI artifacts; PR review; release checklist; rollback plan. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
