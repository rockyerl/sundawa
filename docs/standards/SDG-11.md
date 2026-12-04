# SDG-11 — Automated Quality Assurance

**Owner usulan:** QA + DevOps

**Tujuan:** Mencegah regresi dan perubahan tanpa bukti.

## Aturan
- Gunakan stack aktual; integrasikan lint, typecheck, unit, E2E, accessibility, SEO crawl, visual regression dan Lighthouse CI sesuai risiko.
- Jangan mengarang hasil test; status NOT_RUN/UNKNOWN jika tidak tersedia. Gunakan staging, test credentials dan synthetic data.
- Simpan bukti hasil, commit SHA, environment dan reviewer; gate blocking untuk kegagalan fungsional kritis, PII leak, broken indexability atau regresi yang disepakati.
- Tidak deploy production, mengubah tracking live, atau menimpa brand tanpa persetujuan pemilik.

## Acceptance criteria
- AC-11-01: Semua gate wajib PASS atau pengecualian tertulis berjangka; tidak ada pengecualian untuk kebocoran data atau kehilangan lead yang diketahui.
- AC-11-02: Rollback dan smoke test tersedia; human approval direkam.

## Bukti
CI artifacts; PR review; release checklist; rollback plan.

## Gate
Status PASS, FAIL, UNKNOWN, NOT_RUN atau NOT_APPLICABLE (dengan alasan). FAIL material menghalangi rilis; UNKNOWN/NOT_RUN tidak boleh disamakan dengan PASS. Gunakan mekanisme pengecualian di SDG-11.
