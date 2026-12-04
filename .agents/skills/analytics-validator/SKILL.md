---
name: analytics-validator
description: "Audit dan implementasikan Analytics & Lead Intelligence untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# Analytics & Lead Intelligence
Gunakan saat tugas menyentuh Analytics & Lead Intelligence. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-09, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-09.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Gunakan GA4/GTM atau stack yang sudah ada; audit tag aktual sebelum memasang ulang.
   - Pisahkan event interaksi, lead valid, partner dan outcome CRM. Jangan kirim PII atau free text ke analytics, URL, session replay atau log yang tidak perlu.
   - Terapkan consent sesuai kebijakan dan wilayah, masking input, role access, retention dan exclusion internal/test traffic.
   - Gunakan ID pseudonim yang diizinkan untuk dedup/join; CRM adalah sumber kebenaran lead dan outcome.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-09-01: Setiap event pada tracking plan mempunyai trigger, parameter allowlist, owner dan tes; event sukses tidak muncul pada gagal.
- AC-09-02: DebugView/network dan data CRM teruji; tidak ada PII pada payload/URL; consent denial sesuai konfigurasi.

## Evidence
Event matrix; network captures redacted; DebugView; CRM reconciliation. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
