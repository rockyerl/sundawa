---
name: ai-search-auditor
description: "Audit dan implementasikan AI Search Optimization untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# AI Search Optimization
Gunakan saat tugas menyentuh AI Search Optimization. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-08, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-08.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Jaga konsistensi nama entitas, layanan, identitas dan profil publik.
   - Tulis jawaban pembeli yang konkret, studi kasus berizin, penulis/reviewer nyata, tanggal revisi faktual dan referensi primer.
   - Pastikan crawler pencarian yang diizinkan dapat menemukan konten; kebijakan crawler training diputuskan terpisah.
   - Tidak menjanjikan ranking AI, tidak membuat schema palsu atau llms.txt sebagai syarat ranking; tidak melakukan prompt injection atau konten tersembunyi.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-08-01: Halaman prioritas memiliki jawaban substantif, tautan internal, bukti dan data entitas konsisten.
- AC-08-02: Pemantauan penyebutan menggunakan prompt, model, tanggal, lokasi dan sumber yang dicatat; hasil bukan ranking stabil.

## Evidence
Entity audit; citations; AI visibility log. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
