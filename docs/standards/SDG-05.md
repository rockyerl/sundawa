# SDG-05 — A/B Testing & Experimentation

**Owner usulan:** Growth Analyst

**Tujuan:** Keputusan berbasis eksperimen yang sahih.

## Aturan
- Preregistrasi hipotesis, unit randomisasi, populasi, baseline, MDE, alpha, power, sample size, durasi minimum, primary metric, guardrails dan decision rule.
- Mulai dengan pembagian 50:50 dan assignment sticky; catat exposure setelah varian benar-benar tampil; hindari overlap eksperimen yang mengganggu.
- Jangan memulai eksperimen tanpa traffic, tracking dan sample yang layak; gunakan usability testing jika volume rendah.
- Uji SRM, bot/internal traffic, kualitas data, latency, error, aksesibilitas, efek per locale; jangan menghentikan uji hanya karena p-value sementara.
- Gunakan canonical URL asli, 302 untuk redirect sementara jika perlu; tidak melakukan cloaking.

## Acceptance criteria
- AC-05-01: A/A atau verifikasi assignment dan exposure lulus; tidak ada SRM yang belum dijelaskan.
- AC-05-02: Keputusan menang/kalah/tidak konklusif didasarkan pada rencana, interval kepercayaan, guardrail dan outcome yang telah matang.
- AC-05-03: Rollback flag diuji; eksperimen berhenti dan varian sementara dibersihkan setelah keputusan.

## Bukti
Experiment brief; sample calculation; exposure report; decision log.

## Gate
Status PASS, FAIL, UNKNOWN, NOT_RUN atau NOT_APPLICABLE (dengan alasan). FAIL material menghalangi rilis; UNKNOWN/NOT_RUN tidak boleh disamakan dengan PASS. Gunakan mekanisme pengecualian di SDG-11.
