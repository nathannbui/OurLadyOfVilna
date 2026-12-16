# ADR-001: Technology stack

**Status:** Accepted, 2026-12-15 (closes D-18) · **Decided by:** Nathan

## Context
One developer, 8–10 hours a week, under $100 a year (NFR-11), a public site that must never sleep (NFR-09),
LCP ≤ 2.5 s on a mid-range phone (NFR-04), and a small staff dashboard (FR-100 to FR-106). One repository,
one application, one deployment (NFR-12).

## Decision
- **Astro 7 + TypeScript (strictest)** in `output: 'server'` mode. Pages render on demand (one address per
  page in both languages, D-26). Public pages ship almost no JavaScript. Since D-27 the components and page
  views are React inside Astro ([ADR-005](ADR-005-react-components.md)).
- **One Cloudflare Worker** via `@astrojs/cloudflare` 15, configured in `cloudflare.config.ts` and deployed
  with the `cf` CLI (Wrangler is no longer used by this adapter version).
- **D1** for announcements, events, albums, livestream links, bulletin metadata, staff and the audit log.
- **R2** for bulletin PDFs and photos, under random keys.
- **Cloudflare Access** in front of `/admin` (see ADR-002).
- Photos are resized in the browser before upload, so no paid image service is used (`imageService: 'passthrough'`).
- Deferred to Release 2: Turnstile (spam protection for the first public form) and Resend (email).

## Consequences
- Workers, D1, R2 and Access are within the free tiers at this parish's size; the recurring cost is the domain.
- Local development runs the real `workerd` runtime (`npm run dev`); D1 migrations apply automatically in dev.
- Data is exportable as SQL from D1 and as plain files from R2 (NFR-13).
- Lock-in is moderate: the Worker-specific code is confined to `src/lib/db.ts`, `src/lib/storage.ts` and
  `src/lib/auth.ts`; pages and domain rules are plain TypeScript.
