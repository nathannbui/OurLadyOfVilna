/**
 * FR-100, FR-101, BR-40: Cloudflare Access signs every request to /admin with a JWT. We verify it on
 * every request (signature, audience, issuer, expiry) and then require the email to be on the staff
 * allowlist in D1 at that moment. Access is the front door; this check is the lock (ADR-002).
 */
import { env } from 'cloudflare:workers';
import { activeStaffByEmail, addStaff, audit, countStaff, type Staff } from './db';

interface Jwk { kid: string; kty: string; n: string; e: string; alg?: string }
let jwksCache: { at: number; keys: Jwk[] } | null = null;

const b64urlToBytes = (s: string) => {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '=');
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
};
const b64urlJson = (s: string): Record<string, unknown> => JSON.parse(new TextDecoder().decode(b64urlToBytes(s)));

async function jwks(teamDomain: string, force = false): Promise<Jwk[]> {
  if (!force && jwksCache && Date.now() - jwksCache.at < 10 * 60_000) return jwksCache.keys;
  const res = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error('Could not load Access signing keys');
  const body = (await res.json()) as { keys: Jwk[] };
  jwksCache = { at: Date.now(), keys: body.keys };
  return body.keys;
}

/** Returns the verified email in an Access JWT, or null. */
export async function verifyAccessJwt(token: string, teamDomain: string, aud: string, now = Date.now()): Promise<string | null> {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [h, p, sig] = parts as [string, string, string];
  let header: Record<string, unknown>, payload: Record<string, unknown>;
  try { header = b64urlJson(h); payload = b64urlJson(p); } catch { return null; }
  if (header['alg'] !== 'RS256' || typeof header['kid'] !== 'string') return null;

  let key = (await jwks(teamDomain)).find((k) => k.kid === header['kid']);
  if (!key) key = (await jwks(teamDomain, true)).find((k) => k.kid === header['kid']); // keys rotate
  if (!key) return null;

  const cryptoKey = await crypto.subtle.importKey('jwk', { kty: key.kty, n: key.n, e: key.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', cryptoKey, b64urlToBytes(sig), new TextEncoder().encode(`${h}.${p}`));
  if (!ok) return null;

  const audClaim = payload['aud'];
  const audOk = Array.isArray(audClaim) ? audClaim.includes(aud) : audClaim === aud;
  const exp = typeof payload['exp'] === 'number' ? payload['exp'] : 0;
  const nbf = typeof payload['nbf'] === 'number' ? payload['nbf'] : 0;
  if (!audOk || payload['iss'] !== `https://${teamDomain}` || exp * 1000 <= now || nbf * 1000 > now + 60_000) return null;
  return typeof payload['email'] === 'string' ? payload['email'].toLowerCase() : null;
}

export type AuthResult =
  | { ok: true; staff: Staff }
  | { ok: false; reason: 'no-identity' | 'not-allowed' | 'misconfigured' };

/** Resolves the signed-in staff member for a dashboard request, enforcing BR-40. */
export async function authenticate(request: Request): Promise<AuthResult> {
  let email: string | null = null;

  if (import.meta.env.DEV && import.meta.env['DEV_STAFF_EMAIL']) {
    // Local development only; this branch is removed from production builds.
    email = String(import.meta.env['DEV_STAFF_EMAIL']).toLowerCase();
  } else {
    // Typed as plain strings: the config's literal values would make the placeholder check below look impossible.
    const team: string = env.ACCESS_TEAM_DOMAIN;
    const aud: string = env.ACCESS_AUD;
    if (!team || !aud || team.startsWith('REPLACE-ME') || aud === 'REPLACE-ME') return { ok: false, reason: 'misconfigured' };
    const token = request.headers.get('Cf-Access-Jwt-Assertion');
    if (!token) return { ok: false, reason: 'no-identity' };
    email = await verifyAccessJwt(token, team, aud).catch(() => null);
  }
  if (!email) return { ok: false, reason: 'no-identity' };

  let staff = await activeStaffByEmail(email);
  if (!staff) staff = await bootstrapOwner(email);
  return staff ? { ok: true, staff } : { ok: false, reason: 'not-allowed' };
}

/** D-21: while no staff exist yet, emails listed in BOOTSTRAP_OWNER_EMAILS become owners on first sign-in. */
async function bootstrapOwner(email: string): Promise<Staff | null> {
  const list = (env.BOOTSTRAP_OWNER_EMAILS ?? '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (import.meta.env.DEV && import.meta.env['DEV_STAFF_EMAIL']) list.push(String(import.meta.env['DEV_STAFF_EMAIL']).toLowerCase());
  if (!list.includes(email)) return null;
  const owners = await countStaff();
  if (owners >= list.length) return null; // bootstrap only fills the initial owner seats
  const id = await addStaff(email, email.split('@')[0] ?? email, 'owner');
  await audit(id, 'staff_add', 'staff', id);
  return activeStaffByEmail(email);
}
