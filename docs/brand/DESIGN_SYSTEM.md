# Design System & Visual Governance Reference

Canonical technical direction lives in [DESIGN.md](../../DESIGN.md) and CSS variables inside [app/globals.css](../../app/globals.css).  
Companion specification: [design-system.md](./design-system.md).

## Enforcement Checklist
- Use semantic Tailwind tokens (`bg-navy`, `bg-dark-slate`, `text-gold`, `text-cream`, `text-sky`) over ad-hoc hex colors in new components.
- Preserve Sundawa architectural surfaces, subtle cosmic grid/orbit branding without obscuring readable business information or blocking mobile LCP.
- Maintain heading hierarchy (`h1` -> `h2` -> `h3`) without skipping levels.
- Target WCAG 2.2 Level AA contrast (`>= 4.5:1` body text) and target sizes (`>= 24×24 CSS px` minimum AA; `>= 44×44 CSS px` internal standard for primary controls).
