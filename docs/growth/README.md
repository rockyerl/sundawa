# SUNDAWA Digital Growth & Website Engineering Standard v1.0

**Status:** rancangan standar internal siap direview dan diintegrasikan; 4 Desember 2026. Bukan sertifikasi atau bukti audit produksi.

Tujuan: qualified leads, sales pipeline, dan revenue melalui SEO, CRO, konten bebas slop, konsistensi desain, eksperimen dan engineering quality gates.

## Cara menggunakan
1. Baca `AGENTS.md` dan `docs/standard.md`. Pertahankan aturan repo yang sudah ada; merge secara sadar.
2. Kerjakan backlog P0: inventaris repo dan URL, GSC/GA4/CRM, crawl, visual baseline dan uji form pada staging.
3. Isi template bukti dan mapping. Validasi asumsi sebelum perubahan implementasi. Pilih skill sesuai tugas.
4. Integrasikan tests dan gate ke CI aktual, lakukan review manusia, baru deploy dengan persetujuan.

## Isi
- 12 standar SDG dan skill pendamping, masing-masing memiliki aturan, acceptance criteria, evidence dan workflow.
- Dokumen strategi, brand, keyword mapping, tracking, CRO, eksperimen, KPI, backlog 90 hari dan test matrix.
- Template bukti dan audit; sumber rujukan.

Skill disediakan dalam `skills/` sebagai direktori portabel. Instalasi/discovery bergantung pada coding agent yang dipakai; ikuti mekanisme agent/repository aktual. Tidak ada script yang otomatis melakukan deployment atau mengakses akun eksternal.

## Batasan
Sumber utama ialah strategi yang diberikan pengguna (`Pasted text(2).txt`). Temuan historis tidak diuji ulang terhadap produksi. Belum ada source code, GSC, GA4, CRM, crawl, CSS maupun Lighthouse aktual. Nilai target, desain, SLA dan backlog merupakan usulan; validasi sebelum penerapan. ID/EN dan URL aktual harus diinventarisasi. Tidak ada perubahan website, akses akun, pengiriman formulir atau instalasi tool yang dilakukan.
