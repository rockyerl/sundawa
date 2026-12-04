# SDG-08 — AI Search Optimization

**Owner usulan:** SEO + Content

**Tujuan:** Meningkatkan kelayakan konten ditemukan mesin pencari dan AI.

## Aturan
- Jaga konsistensi nama entitas, layanan, identitas dan profil publik.
- Tulis jawaban pembeli yang konkret, studi kasus berizin, penulis/reviewer nyata, tanggal revisi faktual dan referensi primer.
- Pastikan crawler pencarian yang diizinkan dapat menemukan konten; kebijakan crawler training diputuskan terpisah.
- Tidak menjanjikan ranking AI, tidak membuat schema palsu atau llms.txt sebagai syarat ranking; tidak melakukan prompt injection atau konten tersembunyi.

## Acceptance criteria
- AC-08-01: Halaman prioritas memiliki jawaban substantif, tautan internal, bukti dan data entitas konsisten.
- AC-08-02: Pemantauan penyebutan menggunakan prompt, model, tanggal, lokasi dan sumber yang dicatat; hasil bukan ranking stabil.

## Bukti
Entity audit; citations; AI visibility log.

## Gate
Status PASS, FAIL, UNKNOWN, NOT_RUN atau NOT_APPLICABLE (dengan alasan). FAIL material menghalangi rilis; UNKNOWN/NOT_RUN tidak boleh disamakan dengan PASS. Gunakan mekanisme pengecualian di SDG-11.
