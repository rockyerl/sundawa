# SDG-07 — Accessibility & User Experience

**Owner usulan:** QA + Design

**Tujuan:** Target WCAG 2.2 AA untuk halaman dan alur publik.

## Aturan
- Audit automated axe dan manual keyboard, screen reader, focus visible/not obscured, zoom/reflow, contrast, labels, form error, target size dan motion.
- Gunakan HTML semantik, heading logis, alt sesuai fungsi, accessible names dan live region ketika diperlukan.
- Jangan mengklaim kepatuhan hanya dari skor Lighthouse atau axe.
- Uji alur konsultasi, navigasi, menu, assessment, calculator dan locale switch sesuai cakupan aktual.

## Acceptance criteria
- AC-07-01: Tidak ada temuan axe serious/critical yang belum diselesaikan pada cakupan perubahan; semua kegagalan WCAG AA yang diketahui harus diperbaiki sebelum klaim konformitas.
- AC-07-02: Manual keyboard dan screen reader pada alur kritis lulus; bukti per kriteria dan halaman disimpan.

## Bukti
axe report; manual WCAG checklist; assistive technology test.

## Gate
Status PASS, FAIL, UNKNOWN, NOT_RUN atau NOT_APPLICABLE (dengan alasan). FAIL material menghalangi rilis; UNKNOWN/NOT_RUN tidak boleh disamakan dengan PASS. Gunakan mekanisme pengecualian di SDG-11.
