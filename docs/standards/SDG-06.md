# SDG-06 — Technical SEO & Performance

**Owner usulan:** Engineering + SEO

**Tujuan:** Halaman publik dapat diakses, diindeks dan cepat.

## Aturan
- Crawl URL aktual; periksa HTTP status, robots, sitemap, canonical, hreflang reciprocal, x-default bila sesuai, metadata, internal links dan structured data yang mencerminkan konten terlihat.
- Pastikan konten utama tersedia dalam rendered HTML, dan halaman private/staging tidak terindeks; autentikasi tetap wajib untuk data private.
- Optimasi image, font, animasi, JavaScript; gunakan dimensi image, lazy-load yang tepat dan reduced motion.
- Ukur LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 pada p75 field data; pisahkan lab dan field. Jika field belum tersedia, catat unknown dan gunakan lab untuk diagnosis.

## Acceptance criteria
- AC-06-01: Tidak ada 4xx/5xx internal yang tidak disengaja, canonical/locale konflik atau halaman komersial orphan pada crawl yang disepakati.
- AC-06-02: Sitemap memuat URL indexable canonical 200; validasi hreflang reciprocal dan metadata unik secara semantik.
- AC-06-03: Lighthouse CI baseline dan budget disetujui; regresi di luar budget diblokir atau memiliki pengecualian resmi.

## Bukti
Crawl export; rendered HTML; URL inspection; PSI/CrUX; CI report.

## Gate
Status PASS, FAIL, UNKNOWN, NOT_RUN atau NOT_APPLICABLE (dengan alasan). FAIL material menghalangi rilis; UNKNOWN/NOT_RUN tidak boleh disamakan dengan PASS. Gunakan mekanisme pengecualian di SDG-11.
