# Localization Guidelines (`id` Default & `en`)

1. **Structural & Test-Enforced Parity**: Every key path in `messages/id.json` must match `messages/en.json` recursively (enforced in Vitest).
2. **Feature Visibility Parity**: Never ship services (including Creative support service `06`), interactive diagnostic/calculator assumptions, legal pages, or executive role-routing pathways in one language only.
3. **Cultural & Regulatory Nuance**:
   - Indonesia (`id`): Refer to UU PDP No. 27/2022, PT entity details, and IDR default benchmarks where localized.
   - International (`en`): Use clear B2B terminology, multi-currency model transparency (`USD`/`GBP`/`EUR`), and GDPR/UK GDPR transparency notices alongside Indonesia compliance.
4. **Consistent Partner & Navigation Hierarchy**: Mirror navigation group structures and footer column link pairs identically across `/id/*` and `/en/*`.

---

## Official Bilingual Terminology & CTA Glossary (EN ↔ ID)

Use these canonical pairs across UI labels, headings, metadata, blog summaries, downloadable briefs, and legal/trust disclosures to eliminate English-Indonesian hybrid slips and inconsistent positioning.

### 1. Brand Hierarchy & Classification

| Concept / Role | English (`en`) | Indonesian (`id` — EYD V) | Governance Rule |
|---|---|---|---|
| Master Brand Positioning | Enterprise IT Services & Software Engineering | Layanan TI Enterprise & Rekayasa Perangkat Lunak | Preserve `PT Sundawa Teknologi Indonesia` as legal entity |
| Core Engineering Services | Core Engineering Services (5 Pillars) | Layanan Inti Rekayasa Perangkat Lunak (5 Pilar) | Never lump Creative (`06`) into Engineering count |
| Supporting Creative Service | Supporting Business: Visual Design & Creative Production | Layanan Pendukung Kreatif: Desain Visual & Produksi Kreatif | Managed at `rgustara.my.id` under the Sundawa ecosystem |
| Client Delivery Archive | Project Portfolio | Portofolio Proyek | Never use English `"Portfolio"` in Indonesian copy |
| Deep Project Breakdown | Case Study | Studi Kasus | Never use `"Case Study"` in Indonesian headings/buttons |
| Proprietary Software Catalog | Sundawa Products & Platforms | Produk & Platform Sundawa | Separate cleanly from delivered client portfolio |
| Non-Client Product Showcase | Architecture Showcase / Public Prototype | Demonstrasi Arsitektur / Prototipe Publik | Never label as client delivery or external audit proof |
| Access-Gated Operational Portal | Access-Gated Operational Portal | Portal Operasional Berakses Tertutup | Never disclose restricted institutional owners publicly |

### 2. Core & Supporting Services (`01–06`)

| Code | English (`en`) | Indonesian (`id`) | Canonical Route Pair |
|---|---|---|---|
| `01` | Legacy System Modernization | Modernisasi Sistem Lama | `/en/services/system-modernization` ↔ `/id/services/modernisasi-sistem` |
| `02` | Automation & Data Integration | Otomatisasi & Integrasi Data | `/en/services/system-integration` ↔ `/id/services/integrasi-sistem` |
| `03` | Custom Business Software | Pengembangan Aplikasi Bisnis Khusus | `/en/services/custom-platform` ↔ `/id/services/platform-khusus` |
| `04` | Applied AI & Intelligent Systems | AI Terapan & Sistem Cerdas | `/en/services/ai-automation` ↔ `/id/services/ai-otomatisasi` |
| `05` | Managed Engineering & IT Support | Managed Engineering & Dukungan TI | `/en/services/managed-engineering` ↔ `/id/services/managed-engineering` |
| `06` | Visual Design & Creative Production | Desain Visual & Produksi Kreatif | `/en/services/visual-design` ↔ `/id/services/desain-visual` |
| `Add-on` | Dedicated Engineering Teams / IT Outsourcing | Tim Engineering Khusus / Alih Daya TI | `/en/outsource` ↔ `/id/outsource` |

### 3. Standardized Call-to-Action (CTA) Labels

| Intent | English (`en`) | Indonesian (`id`) | Usage Scope |
|---|---|---|---|
| Primary Consultation CTA | Schedule Consultation | Jadwalkan Konsultasi | Hero, Services, About, Outsource CTA, Role/Decision sections |
| Form Submit CTA | Submit Consultation Request | Kirim Permintaan Konsultasi | Direct lead capture form (`/contact`) |
| Product Demo CTA | Request Product Demo | Ajukan Demo Produk | Products archive, Product detail & Case study modal |
| Portfolio Drill-down | View Full Case Study / View Details | Lihat Studi Kasus Lengkap / Lihat Detail | Portfolio cards, Featured work, Service subpages |
| Security Review CTA | Request Security Review | Ajukan Tinjauan Keamanan | Enterprise Trust Center |
| Partnership CTA | Initiate Partnership Discussion | Inisiasi Diskusi Kemitraan | International Co-Delivery / SI Partners |
| Business Partner Apply CTA | Apply for Partnership | Daftar Kemitraan | Business Partner Program & Application |
| Role-Based Section Heading | Navigate by Role | Navigasi Berdasarkan Peran | Homepage & decision routing pathways |

### 4. Contractual, Security & Compliance Terms

| Concept | English (`en`) | Indonesian (`id`) | Mandatory Constraint |
|---|---|---|---|
| Source Code & IP Ownership | Bespoke deliverables IP governed by Master Services Agreement (MSA) | Kepemilikan kekayaan intelektual (IP) hasil khusus sesuai Master Services Agreement (MSA) | Never claim unconditional "100% full code transfer" (excludes third-party OSS/vendor SDKs) |
| Git Repository Access | Contractual Git repository visibility & handover per MSA/SOW | Visibilitas dan serah terima repositori Git sesuai ketentuan MSA/SOW | Never promise blanket Sprint-1 full repo admin access |
| Non-Disclosure Agreement | Mutual NDA | Perjanjian Kerahasiaan (Mutual NDA) | Standard prerequisite prior to sensitive technical discovery |
| Web Security Verification | OWASP ASVS 5.0.0 (`V1–V17`, Level 1/2/3 by risk) & OWASP WSTG | Referensi verifikasi OWASP ASVS 5.0.0 (`V1–V17`, Level 1/2/3 berbasis risiko) & OWASP WSTG | Operational baseline reference; never claim third-party certification |
| Quality & Governance Frameworks | ISO/IEC 27001, ISO/IEC 25010, COBIT 2019/7 (operational alignment) | Keselarasan operasional ISO/IEC 27001, ISO/IEC 25010, COBIT 2019/7 | Explicitly label as internal alignment/practice, not external certification |
| Simulated Calculator Outputs | Illustrative modeled estimate (not a guaranteed outcome) | Estimasi simulasi ilustratif (bukan jaminan hasil) | Must stay visibly labeled across Calculator & Diagnostic tools |

### 5. Indonesian UI Microcopy & EYD V Standards

| Avoid (Hybrid / AI-Slop / Awkward) | Use Instead (Standard Sundawa ID) | Rationale |
|---|---|---|
| Portfolio | Portofolio | Standardized KBBI / EYD V spelling (`Portofolio Proyek`) |
| Case Study | Studi Kasus | Avoid untranslated English headings/buttons on `/id/*` |
| Lihat detail *(lowercase)* | Lihat Detail | Consistent Title Case on interactive buttons/links |
| Scroll | Gulir | Native Indonesian navigation affordance (`hero.scroll`) |
| secara waktu nyata | secara langsung *(or scoped `secara real-time` in technical API contexts)* | Natural Indonesian flow without stiff literal translation |
| Brief Proyek *(in form CTA)* | Permintaan Konsultasi | Standardizes lead-capture intent across funnel pages |
| Enterprise & Gov | Enterprise & Institusi | Clear formal bilingual equivalent for corporate + public buyers |
| 100% / Zero downtime / 24/7 SLA | Terverifikasi / Meminimalkan gangguan operasional / Dukungan sesuai SLA kontrak | Prohibits unverified absolutes (`SDG-02`) |
| Bangun Khusus / Operasi Terkelola | Pengembangan Aplikasi / Pengelolaan Sistem | Natural B2B Indonesian service tags |
| Proyek Klien Terdeliver | Pengalaman Proyek Klien | Natural EYD V framing for delivered projects |
| Legal & Kepercayaan | Hukum dan Tata Kelola | Formal footer & legal group title |
| Layanan Inti Engineering | Layanan Utama Rekayasa Sistem | Natural formal Indonesian capability heading |
| Dossier Audit Terstruktur / Business Case *(ID)* | Dokumen Audit Terstruktur / Kajian Investasi | Avoids unnecessary foreign corporate jargon in Indonesian UI |
| Olah warna presisi / Kebersihan rantai pasok | Pengolahan warna / Keamanan rantai pasok CI/CD | Direct factual terminology |
| Showcase Kapabilitas Teknis | Demonstrasi Kemampuan Teknis | Natural Indonesian showcase heading |
| Hierarki kebenaran tertulis / Referensi Tata Kelola Provisonal | Urutan Prioritas Acuan Proyek / Referensi Tata Kelola Sementara | Clear formal governance wording without typos |
| Executive alignment briefing *(EN)* | Initial consultation | Concise B2B scheduling copy |
| Phone *(ID UI)* | Telepon | Full Indonesian localization (`ContactSection`) |
| Klien Aktif *(stats)* | Klien Terlayani (`Clients Served`) | Accurate cumulative client definition (`EVD-002`) |
| Respons dalam 24 jam | Respons dalam 1 hari kerja (Sen–Jum) | Clarifies business-day response SLA |

