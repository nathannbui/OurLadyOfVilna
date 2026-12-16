# ADR-005: React components inside Astro

**Status:** Accepted, 2026-12-15 (D-27) · **Decided by:** Nathan

## Context
The site was plain Astro components. Nathan wants the interface in React: it is the library other volunteer
developers are most likely to know, it is easier for him to maintain, and it shows on his portfolio. The site
still has to meet NFR-04 (LCP 2.5 s on a mid-range phone), work without JavaScript, keep the strict Content
Security Policy, and stay one Worker on the free tier (ADR-001).

## Decision
- **React 19 through `@astrojs/react`, inside Astro.** Astro keeps routing, data loading, the middleware
  (language, security headers, Cloudflare Access), the dashboard's form handlers and the Worker build.
- **Every component is React** (`src/components/**/*.tsx`), and every public page body is a React view
  (`src/views/*Page.tsx`). An `.astro` page only loads data, returns 404 when needed and renders
  `<Base><SomethingPage … /></Base>`.
- **Server-rendered by default.** A component ships JavaScript only when a page marks it as an island:
  `PrayerFan` and `Lightbox` (both `client:visible`). The header is server-rendered React; its menus are
  `<details>` with a few hundred bytes of plain script (`src/scripts/menus.ts`), so React's browser runtime is
  never loaded just for the menu. An island
  inside a view is passed in as a named slot (`<PrayerFan slot="fan" … />`), which Astro hands to React as a prop.
- **Styles:** CSS Modules next to each component; shared classes (`.button`, `.entries`, `.notice`, `.split`…)
  stay in `src/styles/global.css`. No `style` props: the CSP blocks inline styles, so per-item values are
  classes and the fan's spread is set through the DOM (`element.style.setProperty`).
- **Forms keep working without JavaScript.** Dashboard forms are server-rendered React with `defaultValue`,
  posted to the same Astro handlers as before.
- Lint includes `eslint-plugin-react-hooks`.

## Consequences
- Pages without an island (all but the homepage, Prayer cards and photo albums) ship no framework code: only
  the menu script. The islands bring React's browser runtime (about 75 KB gzipped, cached across pages); it
  loads when the island scrolls into view, after the first paint, so LCP is unaffected.
- Every public page now renders on request (it also needs this for D-26), so the BR-01 check in CI fetches the
  built site page by page (`scripts/check-live-build.sh`) instead of searching prerendered files.
- A developer who knows React can change any page without learning Astro's template syntax; Astro knowledge is
  only needed for routing and data loading.
