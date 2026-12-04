# SDG-09 — Analytics & Lead Intelligence

**Owner usulan:** Analytics + Engineering

**Tujuan:** Data funnel dapat dipercaya dengan privasi terjaga.

## Aturan
- Gunakan GA4/GTM atau stack yang sudah ada; audit tag aktual sebelum memasang ulang.
- Pisahkan event interaksi, lead valid, partner dan outcome CRM. Jangan kirim PII atau free text ke analytics, URL, session replay atau log yang tidak perlu.
- Terapkan consent sesuai kebijakan dan wilayah, masking input, role access, retention dan exclusion internal/test traffic.
- Gunakan ID pseudonim yang diizinkan untuk dedup/join; CRM adalah sumber kebenaran lead dan outcome.

## Acceptance criteria
- AC-09-01: Setiap event pada tracking plan mempunyai trigger, parameter allowlist, owner dan tes; event sukses tidak muncul pada gagal.
- AC-09-02: DebugView/network dan data CRM teruji; tidak ada PII pada payload/URL; consent denial sesuai konfigurasi.

## Bukti
Event matrix; network captures redacted; DebugView; CRM reconciliation.

## Gate
Status PASS, FAIL, UNKNOWN, NOT_RUN atau NOT_APPLICABLE (dengan alasan). FAIL material menghalangi rilis; UNKNOWN/NOT_RUN tidak boleh disamakan dengan PASS. Gunakan mekanisme pengecualian di SDG-11.
