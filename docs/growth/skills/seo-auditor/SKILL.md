---
name: seo-auditor
description: "Audit dan implementasikan SEO & Search Intelligence untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# SEO & Search Intelligence
Gunakan saat tugas menyentuh SEO & Search Intelligence. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-01, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-01.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Petakan URL aktual EN/ID, intent, ICP, keyword utama dan CTA; utamakan transactional dan commercial investigation.
   - Gunakan data GSC 90 hari dan riset SERP; catat negara, periode, sumber dan volume jika tersedia. Jangan mengarang volume atau ranking.
   - Pertahankan URL yang relevan; perubahan URL wajib memiliki redirect 301 dan pembaruan internal link, canonical, hreflang dan sitemap.
   - Hubungkan halaman layanan, industri, studi kasus dan artikel menurut intent; hindari doorway pages dan keyword stuffing.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-01-01: Seluruh halaman komersial yang diinventarisasi memiliki satu intent utama, title deskriptif, CTA dan pemilik.
- AC-01-02: Tidak ada benturan intent yang belum ditinjau; semua perubahan URL mempunyai mapping dan tes redirect.
- AC-01-03: Keyword tanpa data diberi status kandidat, bukan peluang tervalidasi.

## Evidence
URL inventory; keyword map; GSC export; SERP notes; crawl diff. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
