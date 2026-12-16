import { bindings, defineConfig } from 'cf/config';

// One Worker serves the public site, the /admin dashboard and media (ADR-001).
// Resource IDs are not secret. The D1 ID is written here so the config matches the deployed Worker:
// `cf deploy` stops when the two differ, rather than overwrite the dashboard. The deployed binding stores only
// the ID, so the binding gives only the ID (adding the name is reported as a difference too).
export default defineConfig({
  worker: {
    name: 'ourladyofvilna', // must match the Worker name in the Cloudflare dashboard (Workers Builds)
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    env: {
      // D1: announcements, events, albums, livestream links, bulletins metadata, staff, audit log.
      DB: bindings.d1({ id: '2981c2c5-8aad-4641-be1c-8f21c1f196fc' }), // the database named vilna-db
      // R2: bulletin PDFs and resized photos, under random keys (BR-32).
      MEDIA: bindings.r2({ name: 'vilna-media' }),
      // Workers AI: fills in the other language when staff write only one (D-24, ADR-004). Only the deployed site
      // reaches it (remoteBindings is off in astro.config.mjs, so dev and builds need no Cloudflare login); in local
      // dev the dashboard saves without translating, or set DEV_FAKE_TRANSLATE=1 to try the flow with marked text.
      AI: bindings.ai(),
      // Cloudflare Access: the team domain and the "Parish admin" application's audience (AUD) tag.
      // Neither is secret: both appear on the public sign-in page and in every Access token.
      ACCESS_TEAM_DOMAIN: bindings.text('round-mud-0139.cloudflareaccess.com'),
      ACCESS_AUD: bindings.text('9a7083bfd69ddb1bb5610473e22792bf324146be8afc7c1b57ab6e47b9502c6a'),
      // Comma-separated emails that become owners on first sign-in while the staff table is empty (D-21).
      // A secret, set in the dashboard (Worker → Settings → Variables and Secrets), so no address sits in this
      // public repository. Clear it once the owners have signed in.
      BOOTSTRAP_OWNER_EMAILS: bindings.secret(),
    },
  },
});
