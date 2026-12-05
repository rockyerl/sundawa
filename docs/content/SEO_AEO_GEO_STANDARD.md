# SEO, AEO & GEO Standard — SUNDAWA

Companion specification: [seo-strategy.md](../growth/seo-strategy.md) · [SDG-01](../standards/SDG-01.md) · [SDG-06](../standards/SDG-06.md) · [SDG-08](../standards/SDG-08.md)

## Rules
1. **Technical & International SEO**: Every commercial route must provide canonical URLs, valid `hreflang` (`id`, `en`, `x-default`), `200` HTTP status, and appear inside `app/sitemap.ts` (excluding gated/private routes such as `/admin`, `/offline`, `/partners/apply`).
2. **Search Intent Mapping**: Target commercial and operational intent (`Legacy System Modernization`, `ERP Integration`, `Custom Business Software`, `Dedicated Engineering Teams`) without keyword cannibalization or thin doorway pages.
3. **GEO & AEO**: Maintain consistent `Organization` (`PT Sundawa Teknologi Indonesia`), `Service`, `FAQPage`, `SoftwareApplication`, `BlogPosting`, and `BreadcrumbList` structured data matching visible SSR HTML content.
4. **Index Hygiene**: Ensure interactive forms (`/contact`, `/partners/apply`) render full `<form>` controls directly in SSR HTML without `Suspense` empty fallbacks.
