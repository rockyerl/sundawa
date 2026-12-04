---
name: experimentation
description: "Audit dan implementasikan A/B Testing & Experimentation untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# A/B Testing & Experimentation
Gunakan saat tugas menyentuh A/B Testing & Experimentation. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-05, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-05.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Preregistrasi hipotesis, unit randomisasi, populasi, baseline, MDE, alpha, power, sample size, durasi minimum, primary metric, guardrails dan decision rule.
   - Mulai dengan pembagian 50:50 dan assignment sticky; catat exposure setelah varian benar-benar tampil; hindari overlap eksperimen yang mengganggu.
   - Jangan memulai eksperimen tanpa traffic, tracking dan sample yang layak; gunakan usability testing jika volume rendah.
   - Uji SRM, bot/internal traffic, kualitas data, latency, error, aksesibilitas, efek per locale; jangan menghentikan uji hanya karena p-value sementara.
   - Gunakan canonical URL asli, 302 untuk redirect sementara jika perlu; tidak melakukan cloaking.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-05-01: A/A atau verifikasi assignment dan exposure lulus; tidak ada SRM yang belum dijelaskan.
- AC-05-02: Keputusan menang/kalah/tidak konklusif didasarkan pada rencana, interval kepercayaan, guardrail dan outcome yang telah matang.
- AC-05-03: Rollback flag diuji; eksperimen berhenti dan varian sementara dibersihkan setelah keputusan.

## Evidence
Experiment brief; sample calculation; exposure report; decision log. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
