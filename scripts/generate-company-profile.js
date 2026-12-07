const fs = require('fs')
const path = require('path')

// Minimalistic, standard-compliant PDF generator without external dependencies
class SimplePDFBuilder {
    constructor() {
        this.objects = []
        this.pages = []
    }

    addObject(content) {
        this.objects.push(content)
        return this.objects.length // 1-based object number
    }

    addPage(streamContent) {
        this.pages.push(streamContent)
    }

    build() {
        const streamRefs = []

        // Object 1: Catalog (will be added after pages)
        // Object 2: Pages container
        // Object 3: Font Helvetica
        // Object 4: Font Helvetica-Bold
        // Subsequent objects: Page objects and their Content streams

        const font1Id = 3
        const font2Id = 4

        const pageObjectIds = []
        const totalPages = this.pages.length

        // Preallocate catalog, pages, fonts
        // Obj 1: Catalog
        // Obj 2: Pages
        // Obj 3: Font Helvetica
        // Obj 4: Font Helvetica-Bold

        let currentObjId = 5
        const pageContentPairs = []

        for (let i = 0; i < totalPages; i++) {
            const pageId = currentObjId++
            const contentId = currentObjId++
            pageObjectIds.push(pageId)
            pageContentPairs.push({ pageId, contentId, stream: this.pages[i] })
        }

        const objectsMap = new Map()

        objectsMap.set(1, '<< /Type /Catalog /Pages 2 0 R >>')
        objectsMap.set(2, `<< /Type /Pages /Kids [${pageObjectIds.map(id => `${id} 0 R`).join(' ')}] /Count ${totalPages} >>`)
        objectsMap.set(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
        objectsMap.set(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')

        for (const pair of pageContentPairs) {
            objectsMap.set(pair.pageId, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${pair.contentId} 0 R >>`)
            const streamLength = Buffer.byteLength(pair.stream, 'latin1')
            objectsMap.set(pair.contentId, `<< /Length ${streamLength} >>\nstream\n${pair.stream}\nendstream`)
        }

        let pdf = '%PDF-1.4\n%âãÏÓ\n'
        const xrefOffsets = [0] // 0000000000 65535 f

        const totalObjectsCount = objectsMap.size

        for (let i = 1; i <= totalObjectsCount; i++) {
            const offset = Buffer.byteLength(pdf, 'latin1')
            xrefOffsets.push(offset)
            pdf += `${i} 0 obj\n${objectsMap.get(i)}\nendobj\n`
        }

        const startXref = Buffer.byteLength(pdf, 'latin1')
        pdf += `xref\n0 ${totalObjectsCount + 1}\n`
        pdf += '0000000000 65535 f \n'

        for (let i = 1; i <= totalObjectsCount; i++) {
            const offStr = String(xrefOffsets[i]).padStart(10, '0')
            pdf += `${offStr} 00000 n \n`
        }

        pdf += `trailer\n<< /Size ${totalObjectsCount + 1} /Root 1 0 R >>\nstartxref\n${startXref}\n%%EOF\n`
        return Buffer.from(pdf, 'latin1')
    }
}

// Escape special characters in PDF strings
function esc(str) {
    return str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

function buildPage1() {
    let s = ''
    // Background Dark Navy top accent block
    s += '0.04 0.08 0.15 rg 0 740 595.28 102 re f\n'
    // Gold line under header
    s += '0.86 0.79 0.47 RG 2 w 0 740 595.28 0 re S\n'

    // Header Text
    s += 'BT\n/F2 18 Tf 1 1 1 rg 40 795 Td (PT SUNDAWA TEKNOLOGI INDONESIA) Tj ET\n'
    s += 'BT\n/F1 9 Tf 0.86 0.79 0.47 rg 40 778 Td (COMPANY PROFILE & PROCUREMENT SPECIFICATION) Tj ET\n'
    s += 'BT\n/F2 8 Tf 0.9 0.9 0.9 rg 40 758 Td (Professional Precision, Customer Comfort) Tj ET\n'

    let y = 705

    // Section 1: IDENTITAS & LEGALITAS PERUSAHAAN
    s += `BT\n/F2 11 Tf 0.1 0.25 0.45 rg 40 ${y} Td (1. IDENTITAS & LEGALITAS PERUSAHAAN) Tj ET\n`
    y -= 6
    s += `0.86 0.79 0.47 RG 1 w 40 ${y} 515 0 re S\n`
    y -= 16

    const legalItems = [
        ['Nama Legalitas Perusahaan', 'PT Sundawa Teknologi Indonesia'],
        ['Bentuk Badan Usaha', 'Perseroan Terbatas (PT) Terdaftar Resmi di Kemenkumham RI'],
        ['Kantor Operasional / Studio', 'Bandung, Jawa Barat, Indonesia'],
        ['Email Resmi Pengadaan & Bisnis', 'contact@sundawa.net'],
        ['Telepon / Saluran Komunikasi', '+62 823-1808-7980'],
        ['Situs Resmi', 'https://sundawa.net'],
        ['Model Tata Kelola Proyek', 'Senior-Led Core Team (Didampingi langsung Principal CEO/CTO/COO)'],
        ['Kepemilikan Kode Khusus (MSA)', 'Kode khusus proyek & dokumentasi sesuai kontrak MSA (di luar lisensi pihak ketiga/OSS & pustaka prabangun)'],
        ['Kerahasiaan Data (NDA)', 'Mutual NDA standar tersedia sejak tahap Discovery sesuai kontrak proyek'],
    ]

    for (const [k, v] of legalItems) {
        s += `BT\n/F2 8 Tf 0.2 0.2 0.2 rg 45 ${y} Td (${esc(k)}:) Tj ET\n`
        s += `BT\n/F1 8 Tf 0.3 0.3 0.3 rg 210 ${y} Td (${esc(v)}) Tj ET\n`
        y -= 14
    }

    y -= 10

    // Section 2: 6 LAYANAN REKAYASA TEKNOLOGI
    s += `BT\n/F2 11 Tf 0.1 0.25 0.45 rg 40 ${y} Td (2. LAYANAN UTAMA REKAYASA & SOLUSI) Tj ET\n`
    y -= 6
    s += `0.86 0.79 0.47 RG 1 w 40 ${y} 515 0 re S\n`
    y -= 16

    const services = [
        [
            'A. Modernisasi Sistem Lama (Legacy System Modernization)',
            'Membenahi platform usang secara bertahap tanpa mengganggu proses berjalan. Deliverables mencakup: System Dependency Map, Matriks Retensi vs. Refactor, dan rencana rilis bertahap (Strangler Fig Pattern) dengan prosedur rollback terdokumentasi.'
        ],
        [
            'B. Otomatisasi Alur Kerja & AI (Workflow Automation & AI)',
            'Menghubungkan alur kerja tim, mengurangi entri data berulang, serta mengintegrasikan ekstraksi dokumen OCR dan otomatisasi terkendali dengan validasi manusia (human-in-the-loop).'
        ],
        [
            'C. Integrasi Sistem & Data (ERP, Databases & APIs)',
            'Sinkronisasi dua arah lintas sistem ERP, keuangan, aplikasi operasional, dan API eksternal. Dilengkapi spesifikasi kontrak API terstandarisasi, middleware antrean, dan audit trail rekonsiliasi.'
        ],
        [
            'D. Platform Bisnis Khusus (Bespoke Enterprise Systems)',
            'Rancang bangun sistem kustom berbasis web dan mobile sesuai alur kerja perusahaan dengan kontrol akses berbasis peran (RBAC), keandalan operasional, dan dokumentasi pemeliharaan.'
        ],
        [
            'E. Managed Product Engineering & Tim Khusus',
            'Kemitraan rekayasa pasca-peluncuran dengan target SLA tertulis, eskalasi insiden terstruktur, serta opsi penyediaan tim engineering (Frontend, Backend, Mobile, QA, DevOps) secara remote, hybrid, maupun onsite.'
        ],
        [
            'F. Desain Visual & Produksi Kreatif (Unit Pendukung di Bawah Sundawa)',
            'Layanan pendukung desain komunikasi visual, fotografi & video komersial, color grading, serta arahan konten korporat melalui showcase khusus di https://rgustara.my.id.'
        ]
    ]

    for (const [title, desc] of services) {
        s += `BT\n/F2 8.5 Tf 0.1 0.2 0.35 rg 45 ${y} Td (${esc(title)}) Tj ET\n`
        y -= 11
        // Wrap description to 2 lines
        const words = desc.split(' ')
        let l1 = ''
        let l2 = ''
        let isL1 = true
        for (const w of words) {
            if (isL1 && (l1 + w).length < 105) {
                l1 += (l1 ? ' ' : '') + w
            } else {
                isL1 = false
                l2 += (l2 ? ' ' : '') + w
            }
        }
        s += `BT\n/F1 7.5 Tf 0.35 0.35 0.35 rg 55 ${y} Td (${esc(l1)}) Tj ET\n`
        y -= 10
        if (l2) {
            s += `BT\n/F1 7.5 Tf 0.35 0.35 0.35 rg 55 ${y} Td (${esc(l2)}) Tj ET\n`
            y -= 10
        }
        y -= 4
    }

    // Page 1 Footer
    s += 'BT\n/F1 7 Tf 0.5 0.5 0.5 rg 40 30 Td (PT Sundawa Teknologi Indonesia · Dokumen Profil Resmi Perusahaan & Pengadaan · Halaman 1 dari 2) Tj ET\n'
    return s
}

function buildPage2() {
    let s = ''
    // Header minimal
    s += '0.04 0.08 0.15 rg 0 780 595.28 62 re f\n'
    s += '0.86 0.79 0.47 RG 1 w 0 780 595.28 0 re S\n'
    s += 'BT\n/F2 13 Tf 1 1 1 rg 40 805 Td (PT SUNDAWA TEKNOLOGI INDONESIA) Tj ET\n'
    s += 'BT\n/F1 8 Tf 0.86 0.79 0.47 rg 40 790 Td (REKAM JEJAK PROYEK, OPSI DEPLOYMENT & INFORMASI PENGADAAN) Tj ET\n'

    let y = 745

    // Section 3: PROYEK PILIHAN & REKAM JEJAK PUBLIK
    s += `BT\n/F2 11 Tf 0.1 0.25 0.45 rg 40 ${y} Td (3. PROYEK PILIHAN & REKAM JEJAK YANG BOLEH DIPUBLIKASIKAN) Tj ET\n`
    y -= 6
    s += `0.86 0.79 0.47 RG 1 w 40 ${y} 515 0 re S\n`
    y -= 16

    const projects = [
        [
            '1. DACAR by UNDP (United Nations Development Programme)',
            'Proyek Klien · Platform Distribusi Dana Tunai Digital Lintas Platform',
            'Cakupan: Kontribusi pada ekosistem web, mobile, backend, & basis data cloud (PM, analisis sistem, UI/UX, engineering, QA, DevOps) untuk perluasan distribusi dana berbasis kegiatan.'
        ],
        [
            '2. E-Office (Instansi Pemerintahan & Korporasi)',
            'Proyek Klien · Sistem Administrasi Perkantoran & Persuratan Terintegrasi',
            'Hasil: Pengembangan aplikasi web modular untuk pengelolaan surat dinas, disposisi dokumen berjenjang, dan administrasi internal berbasis kontrol akses peran (RBAC).'
        ],
        [
            '3. Oetomo Hospital Website (Layanan Kesehatan Bandung)',
            'Proyek Klien · Kehadiran Digital Resmi & CMS Institusi Rumah Sakit',
            'Hasil: Website institusional responsif berbasis CMS untuk memperkuat komunikasi publik dan pengelolaan pembaruan konten oleh tim internal rumah sakit.'
        ],
        [
            '4. Portal Sumber Daya Kesehatan Terproteksi — SI-GEOMEDIK (Akses Tertutup)',
            'Showcase Arsitektur (Identitas Klien Dilindungi / NDA)',
            'Cakupan: Desain portal geospasial berakses tertutup untuk inventarisasi Faskes, SDM medis, Alkes, dan Matkes dengan kontrol akses RBAC 3 tingkat & pencatatan jejak audit.'
        ],
        [
            '5. LAKUPANDAI by Sundawa (Arsitektur Perbankan Keagenan)',
            'Showcase Demonstrasi Kemampuan Arsitektur Enterprise (Opsi On-Premise)',
            'Cakupan: Referensi arsitektur aplikasi agen Flutter, kontrol Maker-Checker, rekonsiliasi 4-arah, hardware key binding, dan adaptor ISO 8583 / ISO 20022.'
        ]
    ]

    for (const [title, sub, res] of projects) {
        s += `BT\n/F2 8.5 Tf 0.1 0.2 0.35 rg 45 ${y} Td (${esc(title)}) Tj ET\n`
        y -= 11
        s += `BT\n/F2 7.5 Tf 0.4 0.4 0.4 rg 55 ${y} Td (Kategori: ${esc(sub)}) Tj ET\n`
        y -= 10
        s += `BT\n/F1 7.5 Tf 0.3 0.3 0.3 rg 55 ${y} Td (${esc(res)}) Tj ET\n`
        y -= 14
    }

    y -= 6

    // Section 4: MODEL DEPLOYMENT & KEPATUHAN KEAMANAN
    s += `BT\n/F2 11 Tf 0.1 0.25 0.45 rg 40 ${y} Td (4. OPSI DEPLOYMENT & KEPATUHAN KEAMANAN SISTEM) Tj ET\n`
    y -= 6
    s += `0.86 0.79 0.47 RG 1 w 40 ${y} 515 0 re S\n`
    y -= 16

    const deployment = [
        ['On-Premise Private Data Center', 'Mendukung instalasi di infrastruktur DC/DRC internal institusi atau perusahaan (containerized / orchestrator sesuai kebijakan keamanan TI klien).'],
        ['Cloud Infrastructure Regional', 'Kesiapan deployment di lingkungan Private Cloud, VPC, atau sovereign cloud regional sesuai kebutuhan kepatuhan sektor terkait.'],
        ['Praktik Keamanan & SSDLC', 'Enkripsi transport HTTPS/TLS, kontrol akses RBAC/RLS, validasi input sisi server, audit log terstruktur, serta referensi verifikasi OWASP ASVS 5.0.0 (non-sertifikasi).'],
        ['Akses Repositori & Alih Serah (MSA)', 'Akses repositori selama pengembangan mengikuti kesepakatan kontrak proyek; kode sumber khusus proyek, skema DB, dan dokumentasi diserahkan sesuai MSA pada serah terima.'],
    ]

    for (const [t, d] of deployment) {
        s += `BT\n/F2 8 Tf 0.15 0.2 0.3 rg 45 ${y} Td (${esc(t)}:) Tj ET\n`
        y -= 10
        s += `BT\n/F1 7.5 Tf 0.35 0.35 0.35 rg 55 ${y} Td (${esc(d)}) Tj ET\n`
        y -= 13
    }

    y -= 6

    // Section 5: KONTAK PENGADAAN & KEMITRAAN BISNIS
    s += `BT\n/F2 11 Tf 0.1 0.25 0.45 rg 40 ${y} Td (5. KONTAK BISNIS & KONSULTASI PENGADAAN) Tj ET\n`
    y -= 6
    s += `0.86 0.79 0.47 RG 1 w 40 ${y} 515 0 re S\n`
    y -= 16

    s += 'BT\n/F1 8 Tf 0.3 0.3 0.3 rg 45 ' + y + ' Td (Untuk diskusi NDA, permintaan proposal teknis, estimasi anggaran proyek, atau presentasi pimpinan, hubungi:) Tj ET\n'
    y -= 14

    s += '0.95 0.95 0.97 rg 40 ' + (y - 50) + ' 515 55 re f\n'
    s += '0.86 0.79 0.47 RG 1 w 40 ' + (y - 50) + ' 515 55 re S\n'

    s += `BT\n/F2 8.5 Tf 0.1 0.2 0.4 rg 50 ${y - 14} Td (Email Pengadaan: contact@sundawa.net) Tj ET\n`
    s += `BT\n/F2 8.5 Tf 0.1 0.2 0.4 rg 50 ${y - 28} Td (WhatsApp / Telepon Bisnis: +62 823-1808-7980) Tj ET\n`
    s += `BT\n/F2 8.5 Tf 0.1 0.2 0.4 rg 50 ${y - 42} Td (Website Resmi: https://sundawa.net) Tj ET\n`

    s += `BT\n/F1 8 Tf 0.3 0.3 0.3 rg 320 ${y - 14} Td (PT Sundawa Teknologi Indonesia) Tj ET\n`
    s += `BT\n/F1 8 Tf 0.3 0.3 0.3 rg 320 ${y - 28} Td (Bandung, Jawa Barat, Indonesia) Tj ET\n`
    s += `BT\n/F2 8 Tf 0.86 0.6 0.1 rg 320 ${y - 42} Td (Professional Precision, Customer Comfort) Tj ET\n`

    // Page 2 Footer
    s += 'BT\n/F1 7 Tf 0.5 0.5 0.5 rg 40 30 Td (PT Sundawa Teknologi Indonesia · Dokumen Profil Resmi Perusahaan & Pengadaan · Halaman 2 dari 2) Tj ET\n'
    return s
}

const builder = new SimplePDFBuilder()
builder.addPage(buildPage1())
builder.addPage(buildPage2())

const pdfBuffer = builder.build()
const outputPath = path.join(__dirname, '..', 'public', 'company-profile.pdf')
fs.writeFileSync(outputPath, pdfBuffer)
console.log(`Generated Company Profile PDF successfully at ${outputPath} (${pdfBuffer.length} bytes)`)
