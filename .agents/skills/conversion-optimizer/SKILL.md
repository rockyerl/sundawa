---
name: conversion-optimizer
description: "Audit dan implementasikan Conversion Rate Optimization untuk website SUNDAWA dengan bukti, acceptance criteria dan batasan rilis."
---
# Conversion Rate Optimization
Gunakan saat tugas menyentuh Conversion Rate Optimization. Jangan menganggap hasil audit sebelumnya masih berlaku.

## Input
Scope/URL atau diff, environment, data yang relevan, owner, standar SDG-04, baseline. Jika tidak tersedia, laporkan UNKNOWN dan lanjutkan pemeriksaan yang aman.

## Workflow
1. Baca `AGENTS.md` dan `docs/standards/SDG-04.md` dari root repo. Inventaris sumber dan kondisi aktual; bedakan observasi, dugaan dan rekomendasi.
2. Periksa aturan domain berikut:
   - Tetapkan satu CTA utama per halaman dan CTA sekunder yang sesuai intent.
   - Form konsultasi: nama, perusahaan, email bisnis, kebutuhan, deskripsi; anggaran dan waktu opsional. Jangan otomatis menolak domain email gratis.
   - Bedakan konsultasi, demo, partner, karier dan spam; simpan lead hanya setelah server menerima secara durabel.
   - Validasi server-side, rate limit, honeypot atau kontrol anti-spam yang aksesibel; idempotensi, retry dan pesan error jelas.
   - Jangan memaksa assessment sebelum konsultasi; WhatsApp click bukan lead sampai percakapan dikualifikasi.
3. Susun temuan dengan evidence lokasi (URL/file/line/commit), dampak, severity dan tindakan minimal. Jangan mengubah di luar scope.
4. Jika diminta implementasi, ubah pada branch/staging sesuai stack aktual, uji acceptance criteria dan siapkan rollback. Jangan deploy tanpa approval.
5. Berikan hasil terstruktur dan minta review owner untuk keputusan yang belum diotorisasi.

## Quality gates
- AC-04-01: Uji sukses, invalid, duplicate, timeout, failure, keyboard, mobile dan pengiriman CRM; tidak ada kehilangan lead pada skenario uji.
- AC-04-02: Event generate_lead dicatat sekali setelah penerimaan durabel; kontak uji ditandai dan dikecualikan dari laporan.
- AC-04-03: Sales menyetujui definisi lead valid, qualified dan SLA tindak lanjut.

## Evidence
E2E report; CRM test record; CTA map; sales approval. Hindari PII dan rahasia.

## Output schema
Gunakan `docs/growth/templates/audit-result.schema.json` untuk keluaran terstruktur; setiap gate mempunyai status dan evidence. Jangan mengarang bukti. Sertakan blockers dan perubahan yang belum diotorisasi.
