---
name: design-system-auditor
description: "Audit dan implementasikan Design System & Visual Governance untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# Design System & Visual Governance
Gunakan saat tugas menyentuh Design System & Visual Governance. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-03, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-03.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Audit token dan komponen aktual terlebih dahulu; gunakan palet brand sebagai kandidat, bukan overwrite otomatis.
   - Pertahankan logo resmi, orbit emas dan kosmos; gunakan dekorasi secara terbatas dan fungsional.
   - Gunakan semantic tokens untuk warna, tipografi, spacing, radius, focus, motion dan tema; satu library ikon.
   - Hindari gradient generik, kartu berulang tanpa fungsi, ilustrasi palsu dan layout tidak konsisten.
   - Dokumentasikan komponen beserta state default, hover, focus, disabled, loading, error dan empty.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-03-01: Tidak ada hard-coded token baru di luar pengecualian terdokumentasi.
- AC-03-02: Visual regression untuk halaman yang berubah pada viewport yang disepakati; perubahan baseline disetujui manusia.
- AC-03-03: Tidak ada overflow horizontal yang tidak disengaja pada 320, 390, 768, 1024, 1440 px; cek keyboard dan reduced motion.

## Evidence
Token inventory; component catalog; screenshots; approved visual diff. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
