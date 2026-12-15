# ADR-002: Staff authentication with Cloudflare Access plus an allowlist

**Status:** Accepted, 2026-12-15 · **Decided by:** Nathan · **Related:** FR-100 to FR-102, BR-40, BR-41, D-21

## Context
Staff must sign in as themselves (FR-101), be refused before any data is shown (FR-100), and lose access on
their next request when removed (FR-102). Building passwords, resets and MFA ourselves is risky and costly.

## Decision
- A Cloudflare Access application protects `/admin*`. Staff sign in with a one-time PIN sent to their church
  email (or the church's Google Workspace / Microsoft identity if it has one).
- The app **also** verifies the `Cf-Access-Jwt-Assertion` JWT on every request (signature against the team's
  JWKS, audience, issuer, expiry) in `src/middleware.ts`, then requires the email to be an active row in the
  `staff` table. Access is the front door; the allowlist is the lock. Removing someone from the staff table
  takes effect on their next request even if their Access session is still valid.
- Roles: **owner** (also manages staff) and **editor**. At least two owners must remain (BR-41).
- Bootstrap: emails in `BOOTSTRAP_OWNER_EMAILS` become owners on first sign-in while the staff table is
  still filling its initial owner seats.
- Cross-site form posts are refused by Astro's origin check (`security.checkOrigin`).

## Consequences
- No passwords are stored by the application.
- The Access policy and the staff table must both include a person. The staff page reminds owners of this.
- In `astro dev`, `DEV_STAFF_EMAIL` stands in for Access; that code path is removed from production builds.
