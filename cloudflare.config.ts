import { bindings, defineConfig } from 'cf/config';

// One Worker serves the public site, the /admin dashboard and media (ADR-001).
// Real resource IDs are filled in by `cf deploy` on first provisioning; nothing secret lives here.
export default defineConfig({
  worker: {
    name: 'ourladyofvilna', // must match the Worker name in the Cloudflare dashboard (Workers Builds)
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    env: {
      // D1: announcements, events, albums, livestream links, bulletins metadata, staff, audit log.
      DB: bindings.d1({ name: 'vilna-db' }),
      // R2: bulletin PDFs and resized photos, under random keys (BR-32).
      MEDIA: bindings.r2({ name: 'vilna-media' }),
      // Workers AI: fills in the other language when staff write only one (D-24, ADR-004). Only the deployed site
      // reaches it (remoteBindings is off in astro.config.mjs, so dev and builds need no Cloudflare login); in local
      // dev the dashboard saves without translating, or set DEV_FAKE_TRANSLATE=1 to try the flow with marked text.
      AI: bindings.ai(),
      // Cloudflare Access: the team domain and the dashboard application's audience tag.
      ACCESS_TEAM_DOMAIN: bindings.text('REPLACE-ME.cloudflareaccess.com'),
      ACCESS_AUD: bindings.text('REPLACE-ME'),
      // Comma-separated church emails that become owners on first sign-in while the staff table is empty (D-21).
      BOOTSTRAP_OWNER_EMAILS: bindings.text(''),
    },
  },
});
