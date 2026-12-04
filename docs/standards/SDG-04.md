# SDG-04 — Conversion Rate Optimization

**Owner usulan:** Growth + Sales

**Tujuan:** Meningkatkan lead valid yang sesuai ICP, bukan hanya klik.

## Aturan
- Tetapkan satu CTA utama per halaman dan CTA sekunder yang sesuai intent.
- Form konsultasi: nama, perusahaan, email bisnis, kebutuhan, deskripsi; anggaran dan waktu opsional. Jangan otomatis menolak domain email gratis.
- Bedakan konsultasi, demo, partner, karier dan spam; simpan lead hanya setelah server menerima secara durabel.
- Validasi server-side, rate limit, honeypot atau kontrol anti-spam yang aksesibel; idempotensi, retry dan pesan error jelas.
- Jangan memaksa assessment sebelum konsultasi; WhatsApp click bukan lead sampai percakapan dikualifikasi.

## Acceptance criteria
- AC-04-01: Uji sukses, invalid, duplicate, timeout, failure, keyboard, mobile dan pengiriman CRM; tidak ada kehilangan lead pada skenario uji.
- AC-04-02: Event generate_lead dicatat sekali setelah penerimaan durabel; kontak uji ditandai dan dikecualikan dari laporan.
- AC-04-03: Sales menyetujui definisi lead valid, qualified dan SLA tindak lanjut.

## Bukti
E2E report; CRM test record; CTA map; sales approval.

## Gate
Status PASS, FAIL, UNKNOWN, NOT_RUN atau NOT_APPLICABLE (dengan alasan). FAIL material menghalangi rilis; UNKNOWN/NOT_RUN tidak boleh disamakan dengan PASS. Gunakan mekanisme pengecualian di SDG-11.
