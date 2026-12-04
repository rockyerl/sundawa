# SDG-10 — Revenue Attribution

**Owner usulan:** Sales Ops + Finance

**Tujuan:** Hubungkan sumber lead dengan opportunity, kontrak dan pendapatan.

## Aturan
- Simpan first known dan last eligible non-direct touch dengan timestamp serta model yang terdokumentasi; unknown tetap unknown.
- Definisikan stage lead, qualified, opportunity, proposal, won/lost; simpan reason dan perubahan stage.
- Bedakan nilai kontrak, nilai pipeline, dan pendapatan diakui oleh Finance; hindari double count opportunity yang memiliki banyak kontak.
- Jangan menyimpulkan causal ROI dari attribution saja; gunakan cohort dan catat lag siklus sales.

## Acceptance criteria
- AC-10-01: Dashboard cocok dengan CRM/Finance pada periode dan mata uang yang sama; duplikat dan unknown dilaporkan.
- AC-10-02: Rumus denominator, window, model atribusi dan periode tersedia; target Rp10 miliar tidak dianggap aktual.

## Bukti
CRM export redacted; reconciliation; KPI dictionary.

## Gate
Status PASS, FAIL, UNKNOWN, NOT_RUN atau NOT_APPLICABLE (dengan alasan). FAIL material menghalangi rilis; UNKNOWN/NOT_RUN tidak boleh disamakan dengan PASS. Gunakan mekanisme pengecualian di SDG-11.
