---
name: revenue-attribution
description: "Audit dan implementasikan Revenue Attribution untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# Revenue Attribution
Gunakan saat tugas menyentuh Revenue Attribution. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-10, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-10.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Simpan first known dan last eligible non-direct touch dengan timestamp serta model yang terdokumentasi; unknown tetap unknown.
   - Definisikan stage lead, qualified, opportunity, proposal, won/lost; simpan reason dan perubahan stage.
   - Bedakan nilai kontrak, nilai pipeline, dan pendapatan diakui oleh Finance; hindari double count opportunity yang memiliki banyak kontak.
   - Jangan menyimpulkan causal ROI dari attribution saja; gunakan cohort dan catat lag siklus sales.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-10-01: Dashboard cocok dengan CRM/Finance pada periode dan mata uang yang sama; duplikat dan unknown dilaporkan.
- AC-10-02: Rumus denominator, window, model atribusi dan periode tersedia; target Rp10 miliar tidak dianggap aktual.

## Evidence
CRM export redacted; reconciliation; KPI dictionary. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
