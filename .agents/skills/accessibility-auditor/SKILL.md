---
name: accessibility-auditor
description: "Audit dan implementasikan Accessibility & User Experience untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# Accessibility & User Experience
Gunakan saat tugas menyentuh Accessibility & User Experience. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-07, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-07.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Audit automated axe dan manual keyboard, screen reader, focus visible/not obscured, zoom/reflow, contrast, labels, form error, target size dan motion.
   - Gunakan HTML semantik, heading logis, alt sesuai fungsi, accessible names dan live region ketika diperlukan.
   - Jangan mengklaim kepatuhan hanya dari skor Lighthouse atau axe.
   - Uji alur konsultasi, navigasi, menu, assessment, calculator dan locale switch sesuai cakupan aktual.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-07-01: Tidak ada temuan axe serious/critical yang belum diselesaikan pada cakupan perubahan; semua kegagalan WCAG AA yang diketahui harus diperbaiki sebelum klaim konformitas.
- AC-07-02: Manual keyboard dan screen reader pada alur kritis lulus; bukti per kriteria dan halaman disimpan.

## Evidence
axe report; manual WCAG checklist; assistive technology test. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
