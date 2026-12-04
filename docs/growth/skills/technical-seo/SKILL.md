---
name: technical-seo
description: "Audit dan implementasikan Technical SEO & Performance untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# Technical SEO & Performance
Gunakan saat tugas menyentuh Technical SEO & Performance. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-06, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-06.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Crawl URL aktual; periksa HTTP status, robots, sitemap, canonical, hreflang reciprocal, x-default bila sesuai, metadata, internal links dan structured data yang mencerminkan konten terlihat.
   - Pastikan konten utama tersedia dalam rendered HTML, dan halaman private/staging tidak terindeks; autentikasi tetap wajib untuk data private.
   - Optimasi image, font, animasi, JavaScript; gunakan dimensi image, lazy-load yang tepat dan reduced motion.
   - Ukur LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 pada p75 field data; pisahkan lab dan field. Jika field belum tersedia, catat unknown dan gunakan lab untuk diagnosis.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-06-01: Tidak ada 4xx/5xx internal yang tidak disengaja, canonical/locale konflik atau halaman komersial orphan pada crawl yang disepakati.
- AC-06-02: Sitemap memuat URL indexable canonical 200; validasi hreflang reciprocal dan metadata unik secara semantik.
- AC-06-03: Lighthouse CI baseline dan budget disetujui; regresi di luar budget diblokir atau memiliki pengecualian resmi.

## Evidence
Crawl export; rendered HTML; URL inspection; PSI/CrUX; CI report. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
