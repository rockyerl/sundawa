---
name: growth-reviewer
description: "Audit dan implementasikan Continuous Improvement untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# Continuous Improvement
Gunakan saat tugas menyentuh Continuous Improvement. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-12, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-12.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Review mingguan GSC, GA4, CRM, error dan status eksperimen; review bulanan pipeline dan kualitas lead.
   - Prioritaskan pekerjaan dengan bukti, dampak bisnis, risiko, effort dan confidence; jangan membuat skor tanpa metode.
   - Analisis perubahan menurut channel, page, locale dan cohort; catat seasonality dan sales lag.
   - Jaga decision log, backlog, owner, deadline dan alasan penghentian; lakukan review standar ketika referensi berubah.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-12-01: Setiap review menghasilkan keputusan, PIC, tenggat dan evidence link; metrik tanpa data ditandai unknown.
- AC-12-02: Setiap perubahan standar memiliki versi, changelog dan approval.

## Evidence
Weekly review; decision log; backlog; changelog. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
