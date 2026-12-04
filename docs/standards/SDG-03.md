# SDG-03 — Design System & Visual Governance

**Owner usulan:** Design Lead + Frontend

**Tujuan:** Konsistensi visual tanpa menghilangkan identitas SUNDAWA.

## Aturan
- Audit token dan komponen aktual terlebih dahulu; gunakan palet brand sebagai kandidat, bukan overwrite otomatis.
- Pertahankan logo resmi, orbit emas dan kosmos; gunakan dekorasi secara terbatas dan fungsional.
- Gunakan semantic tokens untuk warna, tipografi, spacing, radius, focus, motion dan tema; satu library ikon.
- Hindari gradient generik, kartu berulang tanpa fungsi, ilustrasi palsu dan layout tidak konsisten.
- Dokumentasikan komponen beserta state default, hover, focus, disabled, loading, error dan empty.

## Acceptance criteria
- AC-03-01: Tidak ada hard-coded token baru di luar pengecualian terdokumentasi.
- AC-03-02: Visual regression untuk halaman yang berubah pada viewport yang disepakati; perubahan baseline disetujui manusia.
- AC-03-03: Tidak ada overflow horizontal yang tidak disengaja pada 320, 390, 768, 1024, 1440 px; cek keyboard dan reduced motion.

## Bukti
Token inventory; component catalog; screenshots; approved visual diff.

## Gate
Status PASS, FAIL, UNKNOWN, NOT_RUN atau NOT_APPLICABLE (dengan alasan). FAIL material menghalangi rilis; UNKNOWN/NOT_RUN tidak boleh disamakan dengan PASS. Gunakan mekanisme pengecualian di SDG-11.
