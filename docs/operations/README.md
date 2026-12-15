# Operations guide

For the developer. Staff never need any of this.

## Local development

```sh
npm install
cp .env.example .env.development.local   # sets DEV_STAFF_EMAIL; you are signed in as this owner at /admin
npm run dev                              # http://localhost:4321, real workerd runtime, local D1 and R2
npm run check                            # types, lint, unit tests
```

Migrations in `migrations/` are applied to the local database automatically on the first request.
Local dev does not reach Workers AI, so saving in the dashboard says the translation did not work. Add
`DEV_FAKE_TRANSLATE=1` to `.env.development.local` to see the flow with marked `[VI] …` text instead (ADR-004).
Unverified content (`verified: false` in `src/content/parish.ts`) is shown with a warning banner in dev only.
To preview it on a staging deploy, build with `PUBLIC_SHOW_UNVERIFIED=true`. Never set it for production.

## First deployment

1. Create a Cloudflare account **owned by the church email** (D-21). Add the developer as an administrator.
2. `npx cf auth login`, then `npm run deploy`. The first deploy provisions the `vilna-db` D1 database and the
   `vilna-media` R2 bucket named in `cloudflare.config.ts`.
3. Apply migrations to production: `D1_DATABASE_ID=<id from the dashboard> npm run db:migrate`.
   Workers AI (live translation, ADR-004) needs no setup: the `AI` binding works on any account. Its usage shows
   under AI → Workers AI in the dashboard.
4. **Cloudflare Access** (Zero Trust → Access → Applications → Self-hosted):
   - Application domain: the site's domain, path `admin` (covers `/admin*`).
   - Policy: Allow, include the staff email addresses (or the church's email domain).
   - Login method: One-time PIN (or the church's identity provider).
   - Copy the **Application Audience (AUD) tag** and the **team domain** (`<team>.cloudflareaccess.com`).
5. Put those into `cloudflare.config.ts` (`ACCESS_AUD`, `ACCESS_TEAM_DOMAIN`). Set the secret
   `BOOTSTRAP_OWNER_EMAILS` to the initial owners (comma-separated) in the dashboard: Worker → Settings →
   Variables and Secrets → Add → Secret. It is a secret so no address sits in this public repository. Deploy again.
   Find both values from the terminal: `npx cf zero-trust access applications list` (`aud`) and
   `npx cf zero-trust organization get` (`auth_domain`).
   Current setup: the Access application protects `<worker>.workers.dev/admin`; add `ourladyofvilna.org/admin`
   as a second destination once that domain is active.
6. Both owners sign in once at `/admin/`. After that, add other staff from the Staff page. You can then clear
   `BOOTSTRAP_OWNER_EMAILS`.
7. Attach the church-owned domain (D-19) to the Worker and update `site` in `astro.config.mjs` and `public/robots.txt`.

## Publishing church content (BR-01)

Developer-maintained content lives in `src/content/parish.ts`. When the church confirms a block in writing,
replace the placeholders, set `verified: true` and `lastVerified: 'YYYY-MM-DD'`, open a pull request, and
deploy. CI fails if placeholder or unverified text appears in the production build.

## Backups and restore (NFR-10)

- **D1:** Time Travel keeps point-in-time restore (7 days on the free plan, 30 on paid), which meets NFR-10. Restore with
  `npx cf d1 time-travel` (see `--help`). Test a restore to a scratch database every quarter.
- **Export:** `npx cf d1 export` (SQL) monthly, stored in the church's drive.
- **R2:** files are only ever added, replaced or deleted through the dashboard. Keep the monthly SQL export
  and an occasional copy of the bucket (`rclone` with an R2 API token) in the church's drive.

## Quarterly review

Cost (NFR-11), a restore test, the Access policy against the staff list, and dependency updates.
