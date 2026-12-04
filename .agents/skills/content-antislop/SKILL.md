---
name: content-antislop
description: "Audit dan implementasikan Content Quality & Anti-Slop untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# Content Quality & Anti-Slop
Gunakan saat tugas menyentuh Content Quality & Anti-Slop. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-02, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-02.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Tulis sesuai tahap pembelian; gunakan bahasa natural EN dan ID yang ditinjau manusia.
   - Hapus jargon kosong, repetisi, klaim superlatif, testimonial atau hasil proyek tanpa bukti. Jangan gunakan AI detector sebagai gate tunggal.
   - Setiap angka, status produk, standar dan klaim hasil harus memiliki bukti serta izin publikasi jika relevan.
   - Bedakan client project, production product, capability showcase dan product initiative. Jangan publikasikan data sensitif klien.
   - Usulkan dua artikel per minggu hanya jika kualitas dan kapasitas reviewer mencukupi.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-02-01: Seluruh klaim material pada halaman yang diubah terhubung ke evidence register; klaim tanpa bukti dihapus atau diberi batasan.
- AC-02-02: Reviewer ahli dan editor menyetujui kedua locale sebelum publikasi; tidak ada placeholder atau tautan sumber rusak.

## Evidence
Content brief; claim register; review diff; approval. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
