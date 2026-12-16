# Architecture decision records

One file per decision, numbered `ADR-NNN-short-title.md`, using: Context, Decision, Consequences, Status.

| ADR | Decision | Status |
| --- | --- | --- |
| [ADR-001](ADR-001-technology-stack.md) | Astro + TypeScript on one Cloudflare Worker with D1 and R2 (closes D-18) | Accepted 2026-12-15 |
| [ADR-002](ADR-002-staff-authentication.md) | Cloudflare Access plus a staff allowlist checked on every request | Accepted 2026-12-15 |
| [ADR-003](ADR-003-media-and-uploads.md) | Content-checked uploads, random keys, browser-side photo resizing | Accepted 2026-12-15 |
| [ADR-004](ADR-004-live-translation.md) | Staff write one language; Workers AI fills in the other on save, marked as automatic (D-24) | Accepted 2026-12-15 |
| [ADR-005](ADR-005-react-components.md) | React components and page views inside Astro; islands only where something moves (D-27) | Accepted 2026-12-15 |
