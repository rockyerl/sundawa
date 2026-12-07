# SUNDAWA Website Improvement Backlog (v1.0 Tracker)

- **Aligned Standard:** `AGENTS.md` · `docs/standard.md` · `docs/quality/WEBSITE_QUALITY_GATE.md`
- **Status Legend (Strictly Enforced):**
  - `Verified`: Implemented in codebase and verified via automated checks / source inspection.
  - `In Progress`: Implemented in code or documentation, awaiting external runtime verification or sign-off.
  - `Open`: Identified improvement not yet implemented or requiring operational setup.
  - `Blocked`: Cannot be certified or completed without external owner evidence, security patch approval, legal counsel, or third-party access.
  - `Not Applicable`: Does not apply to current repository scope.

---

## Domain Summary (23 Backlog Domains · 261 Tracked Items)

### 1. Content & Anti-Slop (`CNT-01` – `CNT-12`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `CNT-01` | Eliminate English AI-slop clichés (`seamless`, `cutting-edge`, `world-class`, `not just`, etc.) | `Verified` | `messages/en.json`, `src/features/growth/growthGates.test.tsx` |
| `CNT-02` | Eliminate Indonesian AI-slop clichés (`bukan sekadar`, `bukan hanya`, `revolusioner`, `gimmick`, etc.) | `Verified` | `messages/id.json`, `src/features/blog/pinnedPosts.ts`, `growthGates.test.tsx` |
| `CNT-03` | Replace dramatic slogan endings with informative B2B statements | `Verified` | `messages/id.json`, `messages/en.json`, `docs/content/ANTI_SLOP_RULES.md` |
| `CNT-04` | Enforce EYD V natural Indonesian business register across public pages | `Verified` | `messages/id.json`, `docs/content/LOCALIZATION_GUIDELINES.md` |
| `CNT-05` | Align English copy to concise, direct B2B technical register | `Verified` | `messages/en.json`, `docs/brand/TONE_OF_VOICE.md` |
| `CNT-06` | Remove unverified `zero tolerance` / absolute risk guarantees | `Verified` | `messages/id.json`, `messages/en.json` (`featuredProjects`, `servicesPage`, `industriesPage`) |
| `CNT-07` | Remove competitor/agency-disparaging wording (`convoluted agency`, `disappearing after launch`) | `Verified` | `aboutPage.aboutP2`, `about.missions[3]`, `servicesPage.detail.managed`, `growthGates.test.tsx` |
| `CNT-08` | Maintain anti-slop style guide & automated CI gate tests | `Verified` | `docs/content/ANTI_SLOP_RULES.md`, `src/features/growth/growthGates.test.tsx` |
| `CNT-09` | Standardize microcopy across navigation, forms, and subpage breadcrumbs | `Verified` | `messages/*.json`, `src/shared/ui/SubpageNav.tsx` |
| `CNT-10` | Audit any Supabase CMS dynamic posts before publication | `Open` | Editorial review process defined in `docs/content/CONTENT_GUIDELINES.md`; live Supabase DB rows live outside Git |
| `CNT-11` | Avoid excessive generic `"enterprise"` repetition on homepage Hero | `Verified` | `messages/id.json` (`hero`), `messages/en.json` (`hero`) |
| `CNT-12` | Document reusable copywriting patterns for writers and AI agents | `Verified` | `docs/content/CONTENT_GUIDELINES.md`, `AGENTS.md` |

### 2. Brand Architecture & Positioning (`BRD-01` – `BRD-08`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `BRD-01` | Preserve PT Sundawa Teknologi Indonesia legal identity, cosmos motif & palette (`#0A192F`, `#00F0FF`, `#DBC977`) | `Verified` | `app/globals.css`, `DESIGN.md`, `Footer.tsx` |
| `BRD-02` | Enforce 4-tier Brand Hierarchy (Master -> Core Engineering -> Products -> Supporting Creative) | `Verified` | `lib/companyStats.ts` (`SUNDAWA_BRAND_ARCHITECTURE`), `docs/brand/BRAND_GUIDELINES.md` |
| `BRD-03` | Frame Creative / Visual Design (`rgustara.my.id`) as standalone service `06` under Sundawa (not Modernization) | `Verified` | `messages/*.json` (`services.items[5]`, `servicesPage.detail.visualDesign`), `growthGates.test.tsx` |
| `BRD-04` | Separate `5` Core Engineering services from `1` Supporting Creative service in stats | `Verified` | `lib/companyStats.ts`, `ServicesSection.tsx`, `growthGates.test.tsx` |
| `BRD-05` | Align official tagline `Professional Precision, Customer Comfort` across About & Footer | `Verified` | `messages/*.json`, `Footer.tsx`, `AboutPage.tsx` |
| `BRD-06` | Establish consistent Brand & Tone of Voice specifications | `Verified` | `docs/brand/BRAND_GUIDELINES.md`, `docs/brand/TONE_OF_VOICE.md` |
| `BRD-07` | Align SUNDAWA People tagline identically across ID & EN | `Verified` | `messages/*.json` (`products.items.sundawa-people`), `growthGates.test.tsx` |
| `BRD-08` | Maintain clear separation between bespoke client work, proprietary products, and partner programs | `Verified` | `messages/*.json`, `src/features/products/`, `src/features/portfolio/` |

### 3. Evidence & Claims Governance (`EVD-01` – `EVD-09`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `EVD-01` | Create Single Source of Truth for corporate metrics (`lib/companyStats.ts`) | `Verified` | `lib/companyStats.ts`, `ClientsStats.tsx`, `AboutPage.tsx` |
| `EVD-02` | Establish programmatic & Markdown Evidence Registry | `Verified` | `lib/evidenceRegistry.ts`, `docs/content/CONTENT_EVIDENCE_REGISTRY.md` |
| `EVD-03` | Remove unverified exact percentages, latencies, and multipliers (`99.98%`, `< 1 Sec`, `10x`, `0`, `100%`, `65%`) | `Verified` | `messages/*.json`, `src/features/blog/pinnedPosts.ts`, `growthGates.test.tsx` |
| `EVD-04` | Label modeled product benchmarks (`nawasanga`) cleanly as `[Simulation]` with generic scenarios | `Verified` | `messages/*.json` (`products.items.nawasanga`) |
| `EVD-05` | Maintain public claim register CSV & verification metadata | `Verified` | `docs/growth/templates/claim-register.csv`, `lib/evidenceRegistry.ts` |
| `EVD-06` | Archive signed primary handover/roster records for `30+`, `15+`, `5+`, `10+` (`EVD-001..004`) | `Blocked` | Flagged `REQUIRES_OWNER_EVIDENCE`; requires internal handover/MSA/establishment log from management |
| `EVD-07` | Archive operator booking export for Abo Rent Car `1,200+` bookings (`EVD-008`) | `Blocked` | Flagged `REQUIRES_OWNER_EVIDENCE`; awaits export from product operator |
| `EVD-08` | Archive signed client publication permission records for named logos/projects | `Blocked` | External legal/client approval workflow (`docs/growth/templates/claim-register.csv`) |
| `EVD-09` | Ensure ISO/IEC 27001 wording states alignment/support rather than certification | `Verified` | `messages/*.json` (`trustCenter`, `sundawa-people.complianceNote`) |

### 4. Homepage (`HOM-01` – `HOM-11`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `HOM-01` | Clarify Hero commercial positioning for Enterprise IT & Modernization | `Verified` | `messages/*.json` (`hero`), `HeroSection.tsx` |
| `HOM-02` | Keep visual showcase clean without splitting CTA decision focus | `Verified` | `HeroSection.tsx`, `ServicesSection.tsx`, `ProductsSection.tsx` |
| `HOM-03` | Ensure Role-Based Entry Pathways appear symmetrically in EN & ID | `Verified` | `messages/*.json`, `Home` sections |
| `HOM-04` | Limit `30+` projects repetition to dedicated credibility blocks (`Clients`, `About`) | `Verified` | `ClientsStats.tsx`, `AboutPage.tsx`, `lib/companyStats.ts` |
| `HOM-05` | Keep Clients section Supabase fetch stable with graceful fallback | `Verified` | `ClientsSection.tsx` |
| `HOM-06` | Upgrade `ObjectionsSection` from 3 defensive lines into 5-item B2B procurement FAQ + `FAQPage` JSON-LD | `Verified` | `messages/*.json` (`objections`), `ObjectionsSection.tsx`, `growthGates.test.tsx` |
| `HOM-07` | Ensure Contact section displays verified SSOT email/phone/WhatsApp links | `Verified` | `ContactSection.tsx`, `lib/contact.ts`, `lib/contact.test.ts` |
| `HOM-08` | Maintain Tech Grid (`TechSection` & `techCatalog.ts`) coverage and unit tests | `Verified` | `src/features/home/techCatalog.ts`, `techCatalog.test.ts` |
| `HOM-09` | Verify ParticleField animation respects performance & reduced-motion practices | `In Progress` | Code structured; live FPS & `prefers-reduced-motion` manual browser check pending (`QA-10`) |
| `HOM-10` | Align Blog homepage preview cards with shared `BlogCard` component | `Verified` | `Blogsection.tsx`, `BlogCard.tsx` |
| `HOM-11` | Verify Clutch widget (`widget.clutch.co`) renders cleanly under updated CSP | `In Progress` | CSP updated in `next.config.ts`; live browser render check pending on preview |

### 5. Services (`SRV-01` – `SRV-08`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `SRV-01` | Replace generic `What We Offer` with commercial SEO service titles & H1s | `Verified` | `messages/*.json` (`servicesPage`, `meta.services`), `growthGates.test.tsx` |
| `SRV-02` | Sync 6 service categories symmetrically across EN & ID (`5` Engineering + `1` Creative) | `Verified` | `messages/*.json`, `ServicesPage.tsx` |
| `SRV-03` | Configure permanent SEO redirects for bilingual service slugs in `next.config.ts` | `Verified` | `next.config.ts` (`redirects()`) |
| `SRV-04` | Remove unverified benchmark numbers (`0`, `100%`, `10x`, `< 1 Sec`, `99.98%`, `99.99%`) from service case studies | `Verified` | `messages/*.json` (`servicesPage.detail`) |
| `SRV-05` | Document 30-Minute ERP Integration Discovery Session agenda & direct CTA | `Verified` | `messages/*.json` (`servicesPage.detail.integration.discoverySession`), `ServiceDetail.tsx` |
| `SRV-06` | Isolate Visual Design & Creative Production (`rgustara.my.id`) as standalone service `06` | `Verified` | `messages/*.json` (`servicesPage.detail.visualDesign`), `growthGates.test.tsx` |
| `SRV-07` | Define clear deliverables list per engineering service (`3` deliverables each) | `Verified` | `messages/*.json` (`servicesPage.detail.*.deliverables`) |
| `SRV-08` | Audit `ServicesSection` and `ServiceDetail` responsive grids across mobile/desktop viewports | `Verified` | Verified live in Chrome (`1440×900` & `390×844`) across `/id` & `/en/services/system-modernization` |

### 6. Portfolio & Case Studies (`PRT-01` – `PRT-08`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `PRT-01` | Align `DACAR by UNDP` claims accurately with `clients.items[3]` scope | `Verified` | `messages/*.json` (`featuredProjects[0]`, `clients.items[3]`, `servicesPage.detail.modernization`, `industriesPage`) |
| `PRT-02` | Distinguish Portfolio (`Client Engineering`), Products (`Sundawa Proprietary`), and Demos clearly | `Verified` | `docs/brand/BRAND_GUIDELINES.md`, `messages/*.json` |
| `PRT-03` | Validate Supabase portfolio queries (`getPortfolioProjects`, `getPortfolioProjectBySlug`) with strict type guards | `Verified` | `src/features/portfolio/data.ts`, `lib/types.ts`, `portfolio.test.ts` |
| `PRT-04` | Preserve confidential project anonymization flags (`confidential: true`) on public cards | `Verified` | `messages/*.json` (`clients`), `ClientProjectDialog.tsx` |
| `PRT-05` | Include portfolio dynamic routes in XML sitemap safely | `Verified` | `app/sitemap.ts`, `lib/Sitemap.ts`, `lib/Sitemap.test.ts` |
| `PRT-06` | Remove unverified `0 Duplicate` & `100% Paperless` claims from UNDP narrative | `Verified` | `messages/id.json`, `messages/en.json` |
| `PRT-07` | Add cover image fallback handling on `PortfolioArchive` and `PortfolioDetail` | `Verified` | `PortfolioArchive.tsx`, `PortfolioDetail.tsx` |
| `PRT-08` | Obtain written publication sign-off archive for live portfolio logos & descriptions | `Blocked` | External client sign-off process tracked in `claim-register.csv` |

### 7. Products Ecosystem (`PRD-01` – `PRD-07`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `PRD-01` | Maintain canonical 7-product catalog (`sewaka`..`sundawa-people`) in `src/features/products/data.ts` | `Verified` | `src/features/products/data.ts`, `products/domain.test.ts` |
| `PRD-02` | Replace `"Enterprise Autonomous HR & Payroll"` with factual `"Enterprise HRIS & Payroll Operations"` | `Verified` | `messages/*.json` (`products.items.sundawa-people`), `growthGates.test.tsx` |
| `PRD-03` | Eliminate unverified latency/accuracy guarantees (`< 1 second`, `99.98%`, `TLS 1.3 & AES-256` blanket statements) | `Verified` | `messages/*.json` (`products.items.sundawa-people`), `growthGates.test.tsx` |
| `PRD-04` | Clean `Nawasanga` fleet scenario claims & add explicit `[Workflow Simulation]` labels | `Verified` | `messages/*.json` (`products.items.nawasanga`) |
| `PRD-05` | Keep category filters (`all`, `enterprise`, `saas`), spotlight switcher & accessible case-study dialog working | `Verified` | `src/features/products/`, `products/domain.test.ts` |
| `PRD-06` | Preserve `accessNote` clarity for private operational portals (`sundawa-people`) | `Verified` | `messages/*.json`, `ProductCard.tsx`, `ProductDetail.tsx` |
| `PRD-07` | Attach external runtime telemetry if product latency/accuracy metrics are desired later | `Open` | Requires staging load/accuracy benchmark artifact approved by QA Lead |

### 8. About & Leadership (`ABT-01` – `ABT-06`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `ABT-01` | Remove agency/subcontractor disparagement in `aboutPage.aboutP2` | `Verified` | `messages/*.json` (`aboutPage.aboutP2`), `growthGates.test.tsx` |
| `ABT-02` | Verify leadership avatars (`CEO`, `CTO`, `COO`) and studio assets exist in `public/` | `Verified` | `src/features/about/team.ts`, `team.test.ts` |
| `ABT-03` | Ensure `AboutPage` pulls company track-record metrics from `lib/companyStats.ts` | `Verified` | `AboutPage.tsx`, `lib/companyStats.ts` |
| `ABT-04` | Maintain CEO Greeting spread with Stoic epigraph (Marcus Aurelius) in ID & EN | `Verified` | `CeoGreetingSpread.tsx`, `team.test.ts` |
| `ABT-05` | Synchronize 4 Governance & Project Leadership pillars in ID & EN | `Verified` | `messages/*.json` (`aboutPage.governance`), `team.test.ts` |
| `ABT-06` | Replace placeholder team avatars with approved studio photography when available | `Open` | Design/HR media asset milestone outside code scope |

### 9. Internationalization & Localization (`I18N-01` – `I18N-08`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `I18N-01` | Enforce 100% recursive JSON key parity between `messages/id.json` & `messages/en.json` | `Verified` | `src/features/growth/growthGates.test.tsx` |
| `I18N-02` | Fix blog post language badge & date formatting (`English` / `en-US` vs hardcoded `Bahasa Indonesia` / `id-ID`) | `Verified` | `src/features/blog/components/BlogPostDetail.tsx`, `growthGates.test.tsx` |
| `I18N-03` | Align Technology Partnership & Business Partner navigation/footer parity across locales | `Verified` | `Footer.tsx`, `messages/*.json` |
| `I18N-04` | Guard against malformed ICU `{{mustache}}` or single-quoted `{var}` tokens | `Verified` | `src/features/products/domain.test.ts` |
| `I18N-05` | Generate `hreflang` (`id`, `en`, `x-default`) alternates on canonical URLs | `Verified` | `lib/Seo.ts`, `lib/Seo.test.ts` |
| `I18N-06` | Document bilingual parity & register rules | `Verified` | `docs/content/LOCALIZATION_GUIDELINES.md` |
| `I18N-07` | Maintain localized English blog collection (`PINNED_POSTS_EN`) paired to Indonesian posts | `Verified` | `src/features/blog/pinnedPosts.ts` |
| `I18N-08` | Support translated dynamic Supabase CMS posts when EN posts exist in DB | `Open` | DB schema uses single `slug` table; multilingual CMS field migration not scheduled |

### 10. Trust, Legal & Governance Disclosures (`TRS-01` – `TRS-10`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `TRS-01` | State accurately that Trust Center references ISO/OWASP/COBIT/WCAG as engineering alignment, not certification | `Verified` | `messages/*.json` (`trustCenter`), `TrustCenterPage.tsx` |
| `TRS-02` | Distinguish WCAG 2.2 Level AA `24×24 CSS px` minimum vs `44×44 CSS px` internal target | `Verified` | `messages/*.json` (`trustCenter.qualityGates`), `growthGates.test.tsx` |
| `TRS-03` | Implement dedicated Legal pages (`privacy-policy`, `terms-of-use`, `cookie-policy`, `dpa`, `responsible-disclosure`) | `Verified` | `app/[locale]/`, `messages/*.json` (`legalDocs`) |
| `TRS-04` | Enforce opt-in Cookie Consent banner with granular category controls | `Verified` | `src/features/legal/consent.ts`, `consent.test.ts` |
| `TRS-05` | Maintain Responsible Disclosure policy page and security contact disclosure | `Verified` | `app/[locale]/responsible-disclosure/`, `lib/contact.ts` |
| `TRS-06` | Archive Supabase retention & DSR SQL procedures | `Verified` | `docs/legal-privacy-framework/06-supabase-retention-and-dsr-sql.md` |
| `TRS-07` | Complete UU PDP / GDPR formal legal counsel sign-off on legal notices & DPA template | `Blocked` | Requires external legal counsel review outside repository |
| `TRS-08` | Configure live DPO / `security@sundawa.net` alias routing & SLA inbox monitoring | `Open` | Mail server / DNS routing configuration external to repo |
| `TRS-09` | Keep PT corporate registration identity accurate in footer & Trust Center | `Verified` | `Footer.tsx`, `messages/*.json` |
| `TRS-10` | Align Trust Center controls with `config/quality-gates.json` profiles (`web`, `enterprise`) | `Verified` | `config/quality-gates.json`, `TrustCenterPage.tsx` |

### 11. UX & Accessibility (`UX-01` – `UX-14`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `UX-01` | Provide Skip-to-Content navigation link and keyboard-accessible focus states | `Verified` | `src/shared/ui/SkipLink.tsx`, `app/[locale]/layout.tsx` |
| `UX-02` | Preserve accessible modal dialogs (`ClientProjectDialog`, `ProductCaseStudyDialog`) | `Verified` | `src/features/home/`, `src/features/products/` |
| `UX-03` | Execute full manual keyboard & screen-reader (NVDA/VoiceOver) audit across all routes | `Open` | Requires live browser + assistive technology test execution |
| `UX-04` | Add role-based entry guidance and consultative clarity on Services/Industries/Tools | `Verified` | `messages/*.json`, `ServicesPage.tsx`, `IndustriesPage.tsx` |
| `UX-05` | Show live calculator input ranges (`efficiencyGainPct` slider `20%–70%`) and explicit print-PDF formula breakdown | `Verified` | `src/features/calculator/CalculatorPage.tsx`, `domain.ts` |
| `UX-06` | Display clear currency conversion disclaimer on multi-currency Calculator outputs | `Verified` | `src/features/calculator/` (`id/en` copy + UI) |
| `UX-07` | Add answer-tailored priority actions (`weakQuestionIds`) and zero-gate methodology note on Readiness Assessment | `Verified` | `src/features/assessment/domain.ts`, `AssessmentPage.tsx`, `domain.test.ts` |
| `UX-08` | Maintain readable typography contrast (`#DBC977` / `#F8F8F8` on `#0A192F` / `#020C1B`) | `Verified` | `/id` Lighthouse A11y `100` (`53/53`); `/id/outsource` Lighthouse A11y `100` (`55/55` empty, `35/35` active cart) after `Outsource`, `TalentSelector`, `EstimateCart`, and Footer `<h2>` fixes |
| `UX-09` | Ensure touch targets meet minimum `24×24` AA and `44×44` primary CTA sizes | `In Progress` | Styled via utility classes; DOM bounding-box verification pending in browser |
| `UX-10` | Support accessible error, loading, and 404 boundaries cleanly | `Verified` | `app/[locale]/{error,loading,not-found}.tsx`, `app/offline/page.tsx` |
| `UX-11` | Preserve working PWA manifest, service worker registration, and install prompt | `Verified` | `public/manifest.json`, `public/sw.js`, `PWARegister.tsx` |
| `UX-12` | Ensure `Print / Save PDF` layout hides chrome cleanly without clipping calculation formulas | `Verified` | `CalculatorPage.tsx` (`hidden print:block`) |
| `UX-13` | Standardize subpage back-navigation header (`SubpageNav`) across inner pages | `Verified` | `src/shared/ui/SubpageNav.tsx` |
| `UX-14` | Conduct moderated B2B usability walkthroughs with 3–5 enterprise prospects | `Open` | Post-launch qualitative UX research activity |

### 12. SEO, AEO & GEO Search Intelligence (`SEO-01` – `SEO-15`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `SEO-01` | Enforce unique commercial SEO `<title>` (`15–72` chars) & `<meta description>` (`70–160` chars) across 10+ key pages | `Verified` | `messages/*.json` (`meta.*`), `growthGates.test.tsx` |
| `SEO-02` | Map search intent keywords (`Transactional`, `Commercial Investigation`, `Informational`) | `Verified` | `docs/growth/keyword-mapping.csv`, `docs/content/SEO_AEO_GEO_STANDARD.md` |
| `SEO-03` | Render consultation & partner lead forms directly in SSR HTML (remove `Suspense fallback={null}`) | `Verified` | `app/[locale]/contact/page.tsx`, `app/[locale]/partners/apply/page.tsx`, `growthGates.test.tsx` |
| `SEO-04` | Output `Organization`, `FAQPage`, `Article` / `TechArticle` JSON-LD schemas without `<` injection risk | `Verified` | `ObjectionsSection.tsx`, `BlogPostDetail.tsx`, `lib/Seo.ts` |
| `SEO-05` | Build dynamic `sitemap.xml` combining localized static routes, products, services, industries, blog, and portfolio slugs | `Verified` | `app/sitemap.ts`, `lib/Sitemap.ts`, `lib/Sitemap.test.ts` |
| `SEO-06` | Maintain `robots.txt` excluding `/admin` and `/api` cleanly | `Verified` | `app/Robots.ts` |
| `SEO-07` | Add canonical & `hreflang` links on all localized routes | `Verified` | `lib/Seo.ts`, `lib/Seo.test.ts` |
| `SEO-08` | Maintain 4 structured enterprise topic clusters on Blog archive | `Verified` | `BlogArchive.tsx`, `pinnedPosts.ts` |
| `SEO-09` | Configure internal linking pathways between Services <-> Industries <-> Tools <-> Contact | `Verified` | `ServiceDetail.tsx`, `IndustriesPage.tsx`, `CalculatorPage.tsx`, `AssessmentPage.tsx` |
| `SEO-10` | Provide clear entity identity signals (`PT Sundawa Teknologi Indonesia`, Bandung, contacts) for AI search (GEO/AEO) | `Verified` | `lib/contact.ts`, `Footer.tsx`, `ObjectionsSection.tsx` |
| `SEO-11` | Submit updated sitemap and verify live indexing in Google Search Console | `Open` | External Search Console operation after deployment |
| `SEO-12` | Monitor rich-result validation for `FAQPage` & `Article` schemas via live URL inspector | `Open` | External Rich Results Test post-deployment |
| `SEO-13` | Track commercial ranking movements for Indonesian & English B2B enterprise queries | `Open` | Ongoing SEO ops in Search Console |
| `SEO-14` | Avoid thin/duplicate meta across dynamic Supabase blog posts without excerpt | `Verified` | `BlogPostDetail.tsx`, `app/[locale]/blog/[slug]/page.tsx` |
| `SEO-15` | Preserve OpenGraph social sharing asset (`public/og-image.png`) and metadata | `Verified` | `public/og-image.png`, `lib/Seo.ts` |

### 13. Blog & Editorial E-E-A-T (`BLG-01` – `BLG-09`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `BLG-01` | Remove unsourced `65%` industry statistic across pinned posts | `Verified` | `src/features/blog/pinnedPosts.ts`, `growthGates.test.tsx` |
| `BLG-02` | Display visible Technical Reviewer, Last Reviewed date, decision trade-offs & primary references | `Verified` | `BlogPostDetail.tsx`, `pinnedPosts.ts`, `growthGates.test.tsx` |
| `BLG-03` | Fix locale badge & date formatter in `BlogPostDetail` (`en-US` vs `id-ID`) | `Verified` | `BlogPostDetail.tsx`, `growthGates.test.tsx` |
| `BLG-04` | Implement 4 enterprise cluster filters on `BlogArchive` | `Verified` | `BlogArchive.tsx`, `lib/types.ts` |
| `BLG-05` | Require server-side field validation (`title`, `slug`, `body_html`) in `/api/blog/posts` | `Verified` | `app/api/blog/posts/route.ts`, `app/api/blog/posts/route.test.ts` |
| `BLG-06` | Sanitize / review uploaded admin post assets by blocking `image/svg+xml` | `Verified` | `app/api/blog/upload/route.ts`, `app/api/blog/upload/route.test.ts` |
| `BLG-07` | Add architecture & editorial quality checklist for new CMS articles | `Verified` | `docs/content/CONTENT_GUIDELINES.md`, `docs/content/ANTI_SLOP_RULES.md` |
| `BLG-08` | Maintain TipTap editor rich-text workflow in custom `/admin` dashboard | `Verified` | `app/admin/components/TipTapEditor.tsx`, `PostForm.tsx` |
| `BLG-09` | Expand cluster articles covering Security Architecture & Legacy Data Migration benchmarks | `Open` | Editorial pipeline item tracked beyond initial v1.0 set |

### 14. Interactive Tools (`TLS-01` – `TLS-09`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `TLS-01` | Expose user-adjustable `efficiencyGainPct` slider (`20%–70%`) in ROI/Legacy Calculator | `Verified` | `src/features/calculator/domain.ts`, `CalculatorPage.tsx`, `calculator/domain.test.ts` |
| `TLS-02` | Include explicit formula breakdown block inside printable PDF summary (`hidden print:block`) | `Verified` | `CalculatorPage.tsx` |
| `TLS-03` | Display static illustration currency note on `IDR`/`USD`/`SGD` toggle | `Verified` | `src/features/calculator/` (`messages/*.json`) |
| `TLS-04` | Generate dynamic answer-tailored priority actions (`weakQuestionIds`) in Readiness Assessment | `Verified` | `src/features/assessment/domain.ts`, `AssessmentPage.tsx`, `assessment/domain.test.ts` |
| `TLS-05` | Deliver complete un-gated Assessment results with transparent scoring methodology note | `Verified` | `AssessmentPage.tsx`, `messages/*.json` |
| `TLS-06` | Pre-fill `/contact` context cleanly when clicking CTA from Calculator or Assessment | `Verified` | `CalculatorPage.tsx`, `AssessmentPage.tsx`, `ContactPage.tsx` |
| `TLS-07` | Maintain pure domain logic & unit tests for Outsource Estimator (`PRICING`, WA builder) | `Verified` | `src/features/outsource/{domain.ts,domain.test.ts}` |
| `TLS-08` | Fire analytics events cleanly on calculator/assessment completion only after consent | `Verified` | `lib/analytics.ts`, `CalculatorPage.tsx`, `AssessmentPage.tsx` |
| `TLS-09` | Calibrate calculator baseline assumptions annually against anonymized historical projects | `Open` | Annual product calibration review |

### 15. Conversion Rate Optimization (`CRO-01` – `CRO-10`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `CRO-01` | Capture qualifying B2B fields cleanly (`company`, optional `role`, `timeline`, `budgetRange`) | `Verified` | `ContactPage.tsx`, `PartnerApplyPage.tsx`, `messages/*.json` |
| `CRO-02` | Persist leads durably via `/api/inquiries` (Supabase + optional Resend notification) before `generate_lead` | `Verified` | `app/api/inquiries/route.ts`, `ContactPage.tsx` |
| `CRO-03` | Add double-submission protection (`idempotencyKey`) & IP rate limiting on `/api/inquiries` | `Verified` | `app/api/inquiries/route.ts`, `app/api/inquiries/route.test.ts` |
| `CRO-04` | Preserve direct WhatsApp & Email secondary channels (`lib/contact.ts`) with contextual prefill | `Verified` | `lib/contact.ts`, `ContactSection.tsx`, `ContactPage.tsx` |
| `CRO-05` | Align stage-appropriate primary CTAs across Hero, Services, Products, Tools, and Final CTA | `Verified` | `docs/marketing/CONVERSION_STRATEGY.md`, `messages/*.json` |
| `CRO-06` | Keep hero/service discovery sessions (`30-Minute ERP Discovery`) scannable with transparent agendas | `Verified` | `ServiceDetail.tsx`, `messages/*.json` |
| `CRO-07` | Lock live A/B test (`EXP-001`) behind sample feasibility & owner governance (`NOT_READY`) | `Verified` | `lib/experiments.ts`, `lib/experiments.test.ts`, `docs/marketing/AB_TESTING_PLAN.md` |
| `CRO-08` | Validate end-to-end form submission against live production Supabase & Resend credentials | `Blocked` | Requires production env verification & staging smoke submission |
| `CRO-09` | Review qualified lead conversion rate (`MQL -> SQL`) after 30 days of attribution collection | `Open` | Post-launch CRM funnel review (`SDG-10`) |
| `CRO-10` | Provide clear B2B Business Partner application route with LinkedIn & focus-area capture | `Verified` | `PartnerApplyPage.tsx`, `messages/*.json` |

### 16. Analytics, Attribution & Privacy (`ANA-01` – `ANA-10`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `ANA-01` | Enforce opt-in analytics guard (`isAnalyticsPermitted()`) withholding GA4/GTM until explicit consent | `Verified` | `GoogleAnalytics.tsx`, `lib/analytics.ts`, `lib/analytics.test.ts` |
| `ANA-02` | Verify live GA4 DebugView events & Tag Manager trigger integrity in production/staging | `Open` | Requires deployed site + browser GA4 DebugView verification |
| `ANA-03` | Guarantee zero PII (`name`, `email`, `phone`, free-text message) sent in GA4 event parameters | `Verified` | `lib/analytics.ts`, `lib/analytics.test.ts` |
| `ANA-04` | Redact sensitive PII from production server logs on `/api/inquiries` | `Verified` | `app/api/inquiries/route.ts`, `route.test.ts` |
| `ANA-05` | Capture first-touch & last-touch UTM parameters + landing path via `lib/attribution.ts` | `Verified` | `lib/attribution.ts`, `lib/attribution.test.ts` |
| `ANA-06` | Apply Supabase attribution column migration (`01-inquiries-growth-attribution.sql`) on production DB | `Blocked` | SQL migration authored in `docs/growth/sql/`; DBA/owner execution in live Supabase required |
| `ANA-07` | Maintain structured event dictionary (`analytics-tracking-plan.csv`) | `Verified` | `docs/growth/analytics-tracking-plan.csv` |
| `ANA-08` | Support WhatsApp click event tracking with context source attribution | `Verified` | `lib/analytics.ts`, `ContactSection.tsx` |
| `ANA-09` | Configure server-side/CRM lead status synchronization (`new -> qualified -> proposal -> won`) | `Open` | Operational CRM workflow (`SDG-10`, `revenue-attribution`) |
| `ANA-10` | Verify Google Consent Mode v2 default-denied behavior if enabled in GTM | `Open` | External GTM workspace configuration check |

### 17. Performance & Build Health (`PER-01` – `PER-11`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `PER-01` | Produce clean Next.js production build across all localized SSR/SSG routes | `Verified` | `next build` output recorded in `docs/quality/TEST_REPORT.md` |
| `PER-02` | Keep self-hosted `@fontsource/montserrat` fonts bundled locally without external font-blocking CSS | `Verified` | `app/[locale]/layout.tsx`, `package.json` |
| `PER-03` | Apply long-lived immutable cache headers on static `/assets/:path*` and `must-revalidate` on `/sw.js` | `Verified` | `next.config.ts` |
| `PER-04` | Keep server/client component boundaries clean (`use client` only where browser state/motion required) | `Verified` | `src/features/*`, SSR page adapters in `app/[locale]/` |
| `PER-05` | Lazy-load non-critical Clutch script safely via client `useEffect` without blocking initial SSR | `Verified` | `ContactSection.tsx` |
| `PER-06` | Use explicit `unoptimized` prop intentionally on SVG brand icons (`TechIcon.tsx`) with CSP sandbox | `Verified` | `TechIcon.tsx`, `next.config.ts` |
| `PER-07` | Audit `next-mdx-remote` unused dependency removal candidate in `package.json` | `Open` | Low-priority cleanup pending dependency lockfile approval |
| `PER-08` | Run Lighthouse CI / Core Web Vitals (`LCP`, `INP`, `CLS`) on production preview URL | `In Progress` | Local Chromium verified (`TTFB 21ms`, `LCP 918ms` after `PageTransition initial={false}`, `CLS 0.00`, Lighthouse `100/100/100`); external `sundawa.net` origin PSI pending deploy |
| `PER-09` | Optimize image dimensions & WebP/AVIF formats across portfolio & editorial media | `In Progress` | Upload API enforces raster types; media sizes depend on CMS uploads |
| `PER-10` | Verify TypeScript compiler (`tsc --noEmit`) with zero errors | `Verified` | Verified in `docs/quality/TEST_REPORT.md` |
| `PER-11` | Maintain ESLint 9 cleanly with zero errors/warnings | `Verified` | Verified in `docs/quality/TEST_REPORT.md` |

### 18. Application Security & Admin Hardening (`SEC-01` – `SEC-10`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `SEC-01` | Configure full HTTP security header suite (`CSP`, `HSTS`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`, `X-Content-Type-Options`) | `Verified` | `next.config.ts`, `growthGates.test.tsx` |
| `SEC-02` | Protect `/admin` & admin APIs via HMAC-signed HTTP-only session cookie (`lib/adminAuth.ts`) | `Verified` | `lib/adminAuth.ts`, `lib/adminAuth.test.ts` |
| `SEC-03` | Patch `next` `16.2.7` advisories (`GHSA-6gpp-xcg3-4w24`, `GHSA-m99w-x7hq-7vfj`, etc.) to `>= 16.5.0` | `Verified` | Upgraded `next` & `eslint-config-next` to `16.5.0`; `npm audit --omit=dev --json` returns `0 vulnerabilities` (`PROD_AUDIT_EXIT=0`); `vitest` dev-only audit remains separate |
| `SEC-04` | Enforce input validation on `/api/blog/posts` (`POST`/`PUT`) and block `image/svg+xml` in `/api/blog/upload` | `Verified` | `app/api/blog/posts/route.ts`, `app/api/blog/upload/route.ts`, route tests |
| `SEC-05` | Maintain rate limiting and honeypot/validation guards on public `/api/inquiries` | `Verified` | `app/api/inquiries/route.ts`, `app/api/inquiries/route.test.ts` |
| `SEC-06` | Validate required env vars fail-fast (`lib/env.ts`) without committing `.env.local` secrets | `Verified` | `lib/env.ts`, `.gitignore` |
| `SEC-07` | Escape `<` as `\u003c` in inline `<script type="application/ld+json">` blocks | `Verified` | `ObjectionsSection.tsx`, `BlogPostDetail.tsx` |
| `SEC-08` | Audit Supabase RLS policies on live `posts`, `portfolio`, `inquiries`, and `blog-images` bucket | `Blocked` | Live Supabase dashboard/SQL audit external to repository |
| `SEC-09` | Execute dynamic penetration test / OWASP ZAP scan against staging preview | `Open` | Pre-production external security test |
| `SEC-10` | Enforce CI secret scanning and dependency audit gate on PRs | `In Progress` | `.github/workflows/ci.yml` runs quality checks; live `npm audit` enforcement optional escalation |

### 19. Quality Assurance & Test Coverage (`QA-01` – `QA-12`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `QA-01` | Execute full Vitest test suite cleanly after all edits | `Verified` | `docs/quality/TEST_REPORT.md` |
| `QA-02` | Maintain unit tests for SEO, Sitemap, Contact SSOT, Analytics, Attribution & Experiments | `Verified` | `lib/*.test.ts` |
| `QA-03` | Maintain domain logic tests for Calculator, Assessment, Outsource & Products | `Verified` | `src/features/*/*.test.ts` |
| `QA-04` | Maintain automated Growth & Anti-Slop Quality Gate tests (`growthGates.test.tsx`) | `Verified` | `src/features/growth/growthGates.test.tsx` |
| `QA-05` | Add isolated unit tests for admin blog mutation & upload sanitization routes | `Verified` | `app/api/blog/posts/route.test.ts`, `app/api/blog/upload/route.test.ts` |
| `QA-06` | Verify `inquiries` API validation, idempotency & PII-free logs | `Verified` | `app/api/inquiries/route.test.ts` |
| `QA-07` | Verify consent state transitions & opt-in defaults | `Verified` | `src/features/legal/consent.test.ts` |
| `QA-08` | Verify portfolio & client contract guards | `Verified` | `portfolio.test.ts`, `clients.test.ts` |
| `QA-09` | Produce reproducible, non-fabricated Test Report matching exact CLI outputs | `Verified` | `docs/quality/TEST_REPORT.md` |
| `QA-10` | Run live Playwright E2E smoke tests across `/id/*`, `/en/*`, forms & calculators in browser | `In Progress` | Interactive Chrome DevTools checks run on `/id`, Calculator, Assessment, Contact, EN blog & services; automated Playwright CI suite not configured in `package.json` |
| `QA-11` | Verify production GitHub Actions CI run after pushing branch | `Open` | Remote CI run executes post-push |
| `QA-12` | Verify zero regressions across dark theme typography and mobile drawers | `Verified` | Verified live in Chrome (`1440×900` & `390×844`): hamburger opens & `X` closes drawer (`z-[70]`), `0` console/image errors |

### 20. Governance & Engineering Documentation (`GOV-01` – `GOV-11`)

| ID | Improvement Item | Status | Evidence / Blocker Notes |
|---|---|---|---|
| `GOV-01` | Maintain `AGENTS.md` as authoritative governance & tech-stack guide | `Verified` | `AGENTS.md` |
| `GOV-02` | Document permanent Brand, Tone of Voice & Design System standards | `Verified` | `docs/brand/{BRAND_GUIDELINES,TONE_OF_VOICE,DESIGN_SYSTEM}.md` |
| `GOV-03` | Document permanent Content, Anti-Slop, Evidence & Localization standards | `Verified` | `docs/content/*.md` |
| `GOV-04` | Document permanent Conversion & A/B Experimentation governance | `Verified` | `docs/marketing/{CONVERSION_STRATEGY,AB_TESTING_PLAN}.md` |
| `GOV-05` | Maintain Digital Growth Standard `SDG-01..12` specs | `Verified` | `docs/standards/SDG-01..12.md`, `docs/standard.md` |
| `GOV-06` | Deliver Audit Report (`WEBSITE_AUDIT_REPORT.md`) separating Observed vs Blocked facts | `Verified` | `docs/quality/WEBSITE_AUDIT_REPORT.md` |
| `GOV-07` | Deliver full 20-domain Backlog (`WEBSITE_IMPROVEMENT_BACKLOG.md`) | `Verified` | `docs/quality/WEBSITE_IMPROVEMENT_BACKLOG.md` |
| `GOV-08` | Deliver `TEST_REPORT.md` and release gates (`WEBSITE_QUALITY_GATE.md`, `RELEASE_CHECKLIST.md`) | `Verified` | `docs/quality/{TEST_REPORT,WEBSITE_QUALITY_GATE,RELEASE_CHECKLIST}.md` |
| `GOV-09` | Maintain root `CHANGELOG.md` tracking quality, security, and growth updates | `Verified` | `CHANGELOG.md` |
| `GOV-10` | Separate Human Risk Acceptance from automated checks (no self-certification of ISO/WCAG/deployment) | `Verified` | `.agents/AGENTS.md`, `docs/quality/WEBSITE_AUDIT_REPORT.md` |
| `GOV-11` | Obtain formal human QA/Security sign-off on preview deployment & release checklist prior to production cutover | `Blocked` | Mandatory pre-production human gate (`RELEASE_CHECKLIST.md`) |

### 21. Remaining Backlog v1.1 Remediation (`REM-01` – `REM-23`)

| ID | Priority | Backlog v1.1 Item | Status | Evidence / Blocker Notes |
|---|---|---|---|---|
| `REM-01` | P0 | Sync Indonesian DACAR narrative with latest English scope | `Verified` | `messages/id.json` & `messages/en.json` aligned (`hero`, `featuredProjects`, `clients`, `servicesPage`, `industriesPage`); external client clearance tracked in `PRT-08` |
| `REM-02` | P0 | Verify SI-GEOMEDIK production status and publication permission | `Blocked` | Unverified defense attribution, `HS256`/`SEC-07`, and status strings removed (`messages/*.json`, `products/data.ts`); owner evidence tracked via `EVD-011` (`REQUIRES_OWNER_EVIDENCE`) |
| `REM-03` | P0 | Verify production status of all 7 ecosystem products | `Blocked` | All 7 status badges updated cleanly & simulations labeled (`messages/*.json`); live runtime confirmation tracked via `EVD-012` (`REQUIRES_OWNER_EVIDENCE`) |
| `REM-04` | P0 | Verify security, encryption, performance, and statistical claims | `Blocked` | Unverified `HS256`, blanket `TLS 1.3`/`AES-256`, `high-speed`, `< 1s`, `99.98%`, `99.99%`, `10x` removed; numeric track-record counts await signed owner log (`EVD-001..004`, `EVD-008`) |
| `REM-05` | P0 | Align all source code ownership statements with bespoke MSA terms | `Verified` | All IP ownership clauses updated in `messages/*.json` (excludes third-party/OSS & pre-existing Sundawa reusable libraries); formal legal review tracked in `TRS-07` |
| `REM-06` | P1 | Simplify Hero headline in EN & ID | `Verified` | `hero.line1` tightened (`"Bangun & modernisasi"` / `"Build & modernize"`); clean 2-line wrap verified at `1440×900` |
| `REM-07` | P1 | Fix Indonesian localization of SUNDAWA People | `Verified` | `products.items.sundawa-people` rewritten in natural Indonesian & checked live on `/id/products/sundawa-people` |
| `REM-08` | P1 | Condense LAKUPANDAI and Nawasanga descriptions | `Verified` | Concise summaries & explicit scenario simulation tags verified across ID & EN |
| `REM-09` | P1 | Simplify E-Office and Oetomo Hospital narratives | `Verified` | Unified across `featuredProjects`, `clients.items`, `servicesPage.detail`, `aboutPage.criticalSectors` |
| `REM-10` | P1 | Standardize footer and Indonesian navigation terminology | `Verified` | `Footer.tsx`, `Navbar.tsx`, `messages/id.json` |
| `REM-11` | P1 | Remove overly dramatic headings | `Verified` | Rewritten across homepage/about/process/discovery and guarded by `growthGates.test.tsx` |
| `REM-12` | P1 | Standardize consultation CTAs | `Verified` | Unified `"Jadwalkan Konsultasi"` / `"Schedule Consultation"` across homepage and subpages |
| `REM-13` | P1 | Consolidate redundant homepage sections | `Verified` | `ProblemSection` -> `ValuesSection` (`#problem`) & `FinalCtaSection` -> `ContactSection` (`#final-cta`) merged cleanly in `app/[locale]/page.tsx` |
| `REM-14` | P1 | Synchronize FAQ and full EN/ID content parity | `Verified` | `100%` EN/ID recursive key parity in Vitest; `ServiceDetail` & `BlogPostDetail` localized strings/CTAs fixed and live-verified |
| `REM-15` | P1 | Make Trust Center QA standards stack-agnostic | `Verified` | Removed `Vitest`/`ESLint`/`TypeScript` hardcoding in `trustCenter` (`messages/*.json`); `0` matches verified live on `/id/trust-center` |
| `REM-16` | P2 | Audit stale cache, Service Worker, CDN, and crawl risk | `In Progress` | `public/sw.js` updated to `sundawa-pwa-v3` (network-only `/api/` & navigation); live `sundawa.net` CDN purge & Google recrawl pending deploy |
| `REM-17` | P2 | Audit SEO metadata, canonical, sitemap, robots, and hreflang | `Verified` | `app/robots.ts` (`/api` disallowed), `portfolio/[slug]` deduped title, `products/[slug]` OG locale, `routing.ts` `alternateLinks: false` verified live; post-deploy GSC indexing tracked in `SEO-11` |
| `REM-18` | P2 | Test all routes, links, CTAs, and forms | `Verified` | `115/115` static/SSG routes built cleanly; static audit confirmed `0` broken paths (`public/company-profile.pdf` present); key Chrome flows & form validation verified |
| `REM-19` | P2 | Test responsive layout and visual consistency | `Verified` | Verified desktop `1440×900` & mobile `390×844` in Chrome; inline SVGs (`techCatalog.ts`) eliminated external `cdn.simpleicons.org` load failures |
| `REM-20` | P2 | Test Core Web Vitals and accessibility | `Verified` | Scrolled `/id#final-cta` Lighthouse: A11y `100`, BP `100`, SEO `100`, Agentic `100` (`53` passed, `0` failed); `TTFB 12–18ms`, `LCP 706–776ms`, `CLS 0.00`; manual NVDA/VoiceOver AT & live origin PSI remain `Open` |
| `REM-21` | P2 | Validate analytics, conversion tracking, and lead capture | `In Progress` | Unit tests + Chrome pre-consent `0`-tracker guard verified; live GA4 DebugView & live Supabase DB migration (`ANA-02`, `ANA-06`, `CRO-08`) pending production env |
| `REM-22` | P2 | Run security review and regression testing | `Verified` | Upgraded `next` & `eslint-config-next` to `16.5.0` (`npm audit --omit=dev`: `0` CVEs, `PROD_AUDIT_EXIT=0`), `/admin` fixed, `77/77` tests & `115/115` build verified; external `OWASP ZAP`/`RLS` tracked in `SEC-08`/`SEC-09` |
| `REM-23` | P2 | Verify CI/CD quality gates | `In Progress` | `.github/workflows/ci.yml` (`lint && typecheck && test` + `build`) passes locally (`exit 0`); remote GitHub Actions execution triggers on push |

### 22. Remaining Backlog v1.2 Remediation (`V12-01` – `V12-23`)

| ID | Priority | Backlog v1.2 Item (`7 Desember 2026`) | Status | Evidence / Blocker Notes |
|---|---|---|---|---|
| `V12-01` | P0 | Move internal verification notes off public pages into internal registries | `Verified` | Removed public verification status tags across `messages/*.json`; tracked in `lib/evidenceRegistry.ts` & `CONTENT_EVIDENCE_REGISTRY.md` |
| `V12-02` | P0 | Finalize `SI-GEOMEDIK` publication clearance and public status framing | `Blocked` | Unverified defense attribution & bracket/pending notes removed across web + PDF; external signed clearance remains `REQUIRES_OWNER_EVIDENCE` (`EVD-011`) |
| `V12-03` | P0 | Separate delivered client projects from architecture showcases on About Us | `Verified` | `AboutPage.tsx` splits `5` delivered client sector cards (`criticalSectors`) from `4` showcase platforms (`architectureShowcases`); verified live |
| `V12-04` | P0 | Align IP/source-code ownership claims with bespoke MSA terms across web & PDF | `Verified` | Updated `messages/*.json`, `pinnedPosts.ts`, `scripts/generate-company-profile.js`, and `public/company-profile.pdf` (`growthGates.test.tsx`) |
| `V12-05` | P0 | Verify integration, security, statistical, and product capability claims | `Blocked` | Blanket TLS/downtime/`100%`/`Zero` hyperbole removed; numeric evidence (`EVD-001..013`) synced in `claim-register.csv` pending owner proof |
| `V12-06` | P1 | Complete standardized bilingual EN/ID terminology & CTA glossary | `Verified` | Added 5-table glossary to `docs/content/LOCALIZATION_GUIDELINES.md` & aligned `CONVERSION_STRATEGY.md` |
| `V12-07` | P1 | Condense homepage product descriptions | `Verified` | Tightened `products.homeSub` and 7 `products.items.*.summary` entries symmetrically across `id.json` & `en.json` |
| `V12-08` | P1 | Eliminate narrative repetition around modernization & integration | `Verified` | Deduplicated `problem`/`about`/`objections`/`values` & client/blog prose across `messages/*.json` and `pinnedPosts.ts` |
| `V12-09` | P1 | Simplify role-based navigation headings and microcopy (`RoleRoutingSection`) | `Verified` | Updated `"Navigasi Berdasarkan Peran"` / `"Navigate by Role"` cleanly across homepage and glossary |
| `V12-10` | P1 | Fix all Indonesian UI microcopy (EYD V consistency) | `Verified` | Standardized `"Portofolio"`, `"Studi Kasus"`, `"Lihat Detail"`, `"Gulir"`, `"Enterprise & Institusi"`, `"Bebas galat"` (`growthGates.test.tsx`) |
| `V12-11` | P1 | Standardize CTA labels for consultation and product demos | `Verified` | Unified `"Jadwalkan Konsultasi"` / `"Schedule Consultation"`, `"Kirim Permintaan Konsultasi"` / `"Submit Consultation Request"`, & added hero Demo CTA on `ProductDetail.tsx` |
| `V12-12` | P1 | Review tightened project descriptions for technical clarity & accuracy | `Verified` | Inspected `featuredProjects`, `clients.items` (`AHU Rebuild`), and `pinnedPosts.ts` cleanly |
| `V12-13` | P1 | Migrate security baseline to OWASP ASVS `5.0.0` | `Verified` | Migrated `trustCenter`, `demandTools`, `standards/registry.json`, `.agents/standards/registry.json`, `company-profile.pdf` to `OWASP ASVS 5.0.0` (`V1–V17`) |
| `V12-14` | P1 | Update security checklists & Engineering Skills Pack (`1.2.0`) | `Verified` | Updated `security-auditor` & `cicd-security-auditor` checklists (`v1.2.0`), `skills/index.json` (`+ .agents/`), `SKILLS-PACK-CHANGELOG.md` |
| `V12-15` | P1 | Align Git repository visibility & collaborator access with project contracts (`MSA`/`SOW`) | `Verified` | Scoped repository access copy (`messages/*.json`), `PROJECT-INTAKE.md` (`repository_access_contract`), & CI/security checklists to `MSA`/`SOW`/`NDA` |
| `V12-16` | P1 | Verify quality gate evidence and reconcile due diligence documents | `Verified` | Reconciled `FEATURE-STANDARDS-AUDIT-REPORT.md`, `RELEASE_CHECKLIST.md`, `WEBSITE_QUALITY_GATE.md`, and `QUALITY_PROGRAM_CHECKLIST.md` |
| `V12-17` | P2 | Validate EN/ID deployment consistency and SW/cache handling | `In Progress` | EN/ID parity + `sundawa-pwa-v3` verified on `localhost:3100`; live `sundawa.net` CDN purge/recrawl pending deploy |
| `V12-18` | P2 | Audit canonical, `hreflang`, sitemap, robots, and SEO metadata | `Verified` | Verified `/robots.txt` (`200`), `/sitemap.xml` (`140` URLs), canonical/`hreflang` & JSON-LD live on `localhost:3100`; post-deploy Search Console open (`SEO-11`) |
| `V12-19` | P2 | Test navigation, CTAs, forms, and interactive calculators | `Verified` | Verified `/id/outsource` (`0` label/ID warnings), `/calculator`, `/assessment`, `/contact`, `/products/si-geomedik` demo CTA flow, `/en/services/visual-design` live in Chrome |
| `V12-20` | P2 | Test responsive layout and visual consistency (`1440×900` & `390×844`) | `In Progress` | Desktop overflow & mobile `390×844` drawer open/`X` close + layout screenshots verified; secondary mobile DOM integer check timed out on `evaluate_script` prompt |
| `V12-21` | P2 | Test Core Web Vitals and WCAG 2.2 AA compliance | `In Progress` | `/id` (`TTFB 21ms`, `LCP 918ms`, `CLS 0.00`, Lighthouse `100/100/100/100`) & `/id/outsource` (`100/100/100/100`, `55/55` & `35/35`) verified after fixes; `NVDA`/`VoiceOver` & live origin PSI remain `Open` |
| `V12-22` | P2 | Validate analytics pre-consent gate and conversion tracking | `In Progress` | Verified `0` pre-consent GA4/GTM network calls on `/id` & `/en` + `analytics.test.ts`; live production GA4 DebugView & Supabase attribution `NOT_RUN` |
| `V12-23` | P2 | Execute security review and final regression testing | `Verified` | Upgraded `next` & `eslint-config-next` to `16.5.0` (`npm audit --omit=dev`: `0` CVEs), `eslint` (`0` warnings), `tsc`, `77/77` Vitest, `115/115` routes, & `/admin` (`0` errors) verified; external `SEC-08`/`EVD` tracked separately |

### 23. Final Backlog v1.3 Remediation (`V13-01` – `V13-17`)

| ID | Priority | Final Backlog v1.3 Item (`7 Desember 2026`) | Status | Evidence / Blocker Notes |
|---|---|---|---|---|
| `V13-01` | P0 | Verify publication clearances for `SI-GEOMEDIK` and client portfolio | `Blocked` | External signed client/owner permissions tracked in `EVD-011` & `PRT-08` (`REQUIRES_OWNER_EVIDENCE`) |
| `V13-02` | P0 | Validate all company statistics (`30+`, `15+`, `5+`, `10+`) | `Blocked` | Refined `15+ Klien Aktif` -> `15+ Klien Terlayani` (`Clients Served`) in UI & `EVD-002`; signed handover/roster records remain external |
| `V13-03` | P0 | Verify evidence of engineering standards and security control application | `In Progress` | Repo CI (`eslint`, `tsc`, `78/78` Vitest, `115/115` build, `npm audit --omit=dev = 0`) verified; external ZAP scan, live RLS & owner logs pending |
| `V13-04` | P0 | Fix absolute claims on migration downtime, security, and SLA | `Verified` | Scoped migration downtime (`objections[0]`), `1 hari kerja` response SLA, RLS & static typing by project architecture/stack, and quality gates per contract |
| `V13-05` | P1 | Resolve remaining awkward EN/ID terminology | `Verified` | Applied all 14 terms across `messages/*.json`, `ContactSection.tsx` (`Telepon`), `LOCALIZATION_GUIDELINES.md`, and `company-profile.pdf` (`10,464` bytes) |
| `V13-06` | P1 | Balance greenfield custom system development and modernization narrative | `Verified` | Hero balanced to `"Bangun, integrasikan, dan modernisasi sistem bisnis Anda"` / `"Build, integrate, and modernize your business systems"` + balanced `finalCta`, `aboutPage.cta`, `services.items[3]` |
| `V13-07` | P1 | Reduce message repetition on homepage | `Verified` | Deduplicated `hero`, `finalCta`, `problem`, `about`, and `values` + verified live in Chrome |
| `V13-08` | P1 | Fix spelling and capitalization typos | `Verified` | Fixed `Provisonal` -> `Sementara`/`Provisional`, `"Phone"` -> `"Telepon"`, `"Kepemilikan penuh"` -> `"Kepemilikan"`, plus `growthGates.test.tsx` regression checks |
| `V13-09` | P1 | Validate OWASP ASVS `5.0.0` official chapter nomenclature (`V1–V17`) | `Verified` | Synced official `V1–V17` chapter titles (`V13 Configuration`, `V14 Data Protection`, `V15 Secure Coding and Architecture`, `V16 Security Logging and Error Handling`, `V17 WebRTC`) in Trust Center & Skills Pack |
| `V13-10` | P1 | Standardize NDA, source code ownership, and Git repo access clauses | `Verified` | Aligned NDA availability, MSA bespoke IP ownership, and contractual Git visibility consistently across web, PDF, and governance checklists |
| `V13-11` | P2 | Ensure deployment serves latest consistent EN/ID content | `In Progress` | Verified clean on local rebuilt preview `localhost:3100`; production push + CDN purge required so `sundawa.net` stops serving stale cached layers |
| `V13-12` | P2 | Validate SEO metadata, canonical, `hreflang`, sitemap, and robots | `Verified` | Verified `/robots.txt` (`200`), `/sitemap.xml` (`140` URLs), canonical/`hreflang`, & JSON-LD live on `localhost:3100` |
| `V13-13` | P2 | Test forms, navigation, calculators, and CTAs | `Verified` | Verified `/contact`, `/outsource`, `/calculator`, `/assessment`, `/products/si-geomedik` demo CTA, & `/admin` -> `/id` cleanly |
| `V13-14` | P2 | Execute visual regression, responsive, and accessibility testing | `Verified` | `/id` & `/id/outsource` Lighthouse **`100/100/100/100`**, `/admin` `0` errors, mobile `390×844` drawer verified; `NVDA`/`VoiceOver` tracked in `UX-03` |
| `V13-15` | P2 | Measure Core Web Vitals | `Verified` | `/id` trace verified **`TTFB = 29 ms`, `LCP = 831 ms`, `CLS = 0.00`**; post-deploy external origin PSI tracked in `PER-08` |
| `V13-16` | P2 | Validate analytics and conversion tracking | `In Progress` | `0` pre-consent GA4/GTM network calls + `analytics.test.ts` verified; live GA4 DebugView + production Supabase attribution pending deploy |
| `V13-17` | P2 | Execute final security review and regression testing | `Verified` | `npm audit --omit=dev` `0` CVEs (`next@16.5.0`), `eslint` `0` warnings, `tsc` `0` errors, `78/78` Vitest tests, `115/115` static routes |
