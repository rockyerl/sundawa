# A/B Testing & Experimentation Plan — SUNDAWA

Companion specification: [experiment-protocol.md](../growth/experiment-protocol.md) · [experiment-backlog.csv](../growth/experiment-backlog.csv) · [SDG-05](../standards/SDG-05.md)

## Feasibility Gate Before Activation
- **Technical Readiness**: Sticky randomization & kill-switch module lives in `lib/experiments.ts` (`EXP-001` locked `NOT_READY` -> `control` default until `NEXT_PUBLIC_ENABLE_EXPERIMENTS === 'true'` AND registry status `'ACTIVE'`).
- **Low-Traffic Guardrail**: Do NOT turn on live A/B tests before measuring baseline conversion rate and verifying sample-size feasibility (`~3,826` eligible users per arm for a `2% -> 3%` MDE at `alpha=0.05`, `power=0.80`). Prioritize buyer interviews, usability observation, and inquiry form log reviews while traffic matures.
- **Primary KPI**: Qualified lead rate, discovery calls, proposals, and closed contracts — never raw CTA click volume alone.
