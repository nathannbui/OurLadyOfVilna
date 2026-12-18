/** D1 access. Every query is parameterized. Rows are mapped to typed models here and nowhere else. */
import { env } from 'cloudflare:workers';
import type { Bilingual, Status } from './domain/content';
import { isPubliclyVisible, isUpcoming } from './domain/content';
import { autoMapJson, parseAutoMap, withAuto } from './domain/translation';
import type { Role } from './domain/rules';

const db = () => env.DB;
const nowIso = () => new Date().toISOString();
const d = (s: string | null): Date | null => (s ? new Date(s) : null);
const nul = (s: FormDataEntryValue | string | null | undefined): string | null => {
  if (typeof s !== 'string') return null;
  const t = s.trim();
  return t.length ? t : null;
};
export { nul as blankToNull };

// ---------- slugs ----------

const VI_MAP: Record<string, string> = { đ: 'd', Đ: 'd' };
export function slugify(text: string): string {
  return text
    .replace(/[đĐ]/g, (c) => VI_MAP[c] ?? c)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'item';
}

async function uniqueSlug(table: 'announcements' | 'events' | 'albums', base: string, exceptId?: number) {
  let slug = base;
  for (let i = 2; ; i++) {
    const hit = await db()
      .prepare(`SELECT id FROM ${table} WHERE slug = ? AND id IS NOT ?`)
      .bind(slug, exceptId ?? null)
      .first<{ id: number }>();
    if (!hit) return slug;
    slug = `${base}-${i}`;
  }
}

// ---------- staff ----------

export interface Staff { id: number; email: string; name: string; role: Role; createdAt: string; removedAt: string | null }
type StaffRow = { id: number; email: string; name: string; role: Role; created_at: string; removed_at: string | null };
const toStaff = (r: StaffRow): Staff => ({ id: r.id, email: r.email, name: r.name, role: r.role, createdAt: r.created_at, removedAt: r.removed_at });

/** BR-40: checked on every dashboard request. Removed staff never match. */
export async function activeStaffByEmail(email: string): Promise<Staff | null> {
  const r = await db().prepare('SELECT * FROM staff WHERE email = ? AND removed_at IS NULL').bind(email).first<StaffRow>();
  return r ? toStaff(r) : null;
}
export async function listStaff(includeRemoved = false): Promise<Staff[]> {
  const sql = includeRemoved ? 'SELECT * FROM staff ORDER BY removed_at IS NOT NULL, name' : 'SELECT * FROM staff WHERE removed_at IS NULL ORDER BY name';
  const { results } = await db().prepare(sql).all<StaffRow>();
  return results.map(toStaff);
}
export async function countStaff(): Promise<number> {
  return (await db().prepare('SELECT COUNT(*) AS n FROM staff').first<{ n: number }>())?.n ?? 0;
}
export async function addStaff(email: string, name: string, role: Role): Promise<number> {
  const existing = await db().prepare('SELECT id FROM staff WHERE email = ?').bind(email).first<{ id: number }>();
  if (existing) {
    await db().prepare('UPDATE staff SET name = ?, role = ?, removed_at = NULL WHERE id = ?').bind(name, role, existing.id).run();
    return existing.id;
  }
  const r = await db().prepare('INSERT INTO staff (email, name, role) VALUES (?, ?, ?) RETURNING id').bind(email, name, role).first<{ id: number }>();
  return r!.id;
}
export async function setStaffRole(id: number, role: Role) {
  await db().prepare('UPDATE staff SET role = ? WHERE id = ? AND removed_at IS NULL').bind(role, id).run();
}
export async function removeStaff(id: number) {
  await db().prepare('UPDATE staff SET removed_at = ? WHERE id = ?').bind(nowIso(), id).run();
}

// ---------- audit (BR-42) ----------

export type AuditAction = 'create' | 'update' | 'publish' | 'unpublish' | 'delete' | 'upload' | 'pin' | 'unpin' | 'staff_add' | 'staff_remove' | 'staff_role' | 'live_start' | 'live_end' | 'live_extend';
export type AuditItem = 'announcement' | 'event' | 'album' | 'photo' | 'livestream' | 'bulletin' | 'staff';

export async function audit(actorId: number, action: AuditAction, itemType: AuditItem, itemId: number | null) {
  await db().prepare('INSERT INTO audit_log (actor_id, action, item_type, item_id) VALUES (?, ?, ?, ?)').bind(actorId, action, itemType, itemId).run();
}
export interface AuditEntry { id: number; at: string; actorName: string; action: AuditAction; itemType: AuditItem; itemId: number | null }
export async function listAudit(limit = 100, before?: number): Promise<AuditEntry[]> {
  const { results } = await db()
    .prepare(`SELECT a.id, a.at, s.name AS actor_name, a.action, a.item_type, a.item_id
              FROM audit_log a JOIN staff s ON s.id = a.actor_id
              WHERE a.id < ? ORDER BY a.id DESC LIMIT ?`)
    .bind(before ?? Number.MAX_SAFE_INTEGER, limit)
    .all<{ id: number; at: string; actor_name: string; action: AuditAction; item_type: AuditItem; item_id: number | null }>();
  return results.map((r) => ({ id: r.id, at: r.at, actorName: r.actor_name, action: r.action, itemType: r.item_type, itemId: r.item_id }));
}

// ---------- announcements ----------

export interface Announcement {
  id: number; slug: string; title: Bilingual; body: Bilingual;
  kind: 'general' | 'schedule_change'; cancels: string[];
  status: Status; publishAt: Date | null; expiresAt: Date | null; pinnedAt: Date | null;
  imageKey: string | null; imageAlt: Bilingual;
  createdAt: Date; updatedAt: Date;
}
type AnnRow = {
  id: number; slug: string; title_en: string | null; title_vi: string | null; body_en: string | null; body_vi: string | null;
  kind: Announcement['kind']; cancels: string; status: Status; publish_at: string | null; expires_at: string | null;
  pinned_at: string | null; created_at: string; updated_at: string; auto_lang: string;
  image_key: string | null; image_alt_en: string | null; image_alt_vi: string | null;
};
const toAnn = (r: AnnRow, m = parseAutoMap(r.auto_lang)): Announcement => ({
  id: r.id, slug: r.slug, title: withAuto({ en: r.title_en, vi: r.title_vi }, m, 'title'), body: withAuto({ en: r.body_en, vi: r.body_vi }, m, 'body'),
  kind: r.kind, cancels: safeJsonList(r.cancels), status: r.status, publishAt: d(r.publish_at), expiresAt: d(r.expires_at),
  pinnedAt: d(r.pinned_at), createdAt: new Date(r.created_at), updatedAt: new Date(r.updated_at),
  imageKey: r.image_key ?? null, imageAlt: withAuto({ en: r.image_alt_en ?? null, vi: r.image_alt_vi ?? null }, m, 'imageAlt'),
});
function safeJsonList(s: string): string[] {
  try { const v: unknown = JSON.parse(s); return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []; } catch { return []; }
}
/** The date an item is "from" for sorting: its publish date, else when it was created. */
export const announcementDate = (a: Announcement) => a.publishAt ?? a.createdAt;

export async function listAnnouncements(): Promise<Announcement[]> {
  const { results } = await db().prepare('SELECT * FROM announcements ORDER BY COALESCE(publish_at, created_at) DESC').all<AnnRow>();
  return results.map((r) => toAnn(r));
}
/** FR-33: current announcements, newest first. Filtering uses the tested domain rule, not SQL. */
export async function publicAnnouncements(now = new Date()): Promise<Announcement[]> {
  const { results } = await db().prepare("SELECT * FROM announcements WHERE status = 'published' ORDER BY COALESCE(publish_at, created_at) DESC LIMIT 200").all<AnnRow>();
  return results.map((r) => toAnn(r)).filter((a) => isPubliclyVisible(a, now));
}
export async function getAnnouncement(id: number) {
  const r = await db().prepare('SELECT * FROM announcements WHERE id = ?').bind(id).first<AnnRow>();
  return r ? toAnn(r) : null;
}
export async function getAnnouncementBySlug(slug: string) {
  const r = await db().prepare('SELECT * FROM announcements WHERE slug = ?').bind(slug).first<AnnRow>();
  return r ? toAnn(r) : null;
}
export interface AnnouncementInput {
  title: Bilingual; body: Bilingual; kind: Announcement['kind']; cancels: string[];
  publishAt: Date | null; expiresAt: Date | null; imageAlt: Bilingual;
}
export async function createAnnouncement(i: AnnouncementInput): Promise<number> {
  const base = slugify(`${(i.publishAt ?? new Date()).toISOString().slice(0, 7)}-${i.title.en ?? i.title.vi ?? ''}`);
  const slug = await uniqueSlug('announcements', base);
  const r = await db()
    .prepare(`INSERT INTO announcements (slug, title_en, title_vi, body_en, body_vi, kind, cancels, publish_at, expires_at, image_alt_en, image_alt_vi, auto_lang)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`)
    .bind(slug, i.title.en, i.title.vi, i.body.en, i.body.vi, i.kind, JSON.stringify(i.cancels), i.publishAt?.toISOString() ?? null, i.expiresAt?.toISOString() ?? null, i.imageAlt.en, i.imageAlt.vi, autoMapJson({ title: i.title, body: i.body, imageAlt: i.imageAlt }))
    .first<{ id: number }>();
  return r!.id;
}
export async function updateAnnouncement(id: number, i: AnnouncementInput) {
  await db()
    .prepare(`UPDATE announcements SET title_en=?, title_vi=?, body_en=?, body_vi=?, kind=?, cancels=?, publish_at=?, expires_at=?, image_alt_en=?, image_alt_vi=?, auto_lang=?, updated_at=? WHERE id=?`)
    .bind(i.title.en, i.title.vi, i.body.en, i.body.vi, i.kind, JSON.stringify(i.cancels), i.publishAt?.toISOString() ?? null, i.expiresAt?.toISOString() ?? null, i.imageAlt.en, i.imageAlt.vi, autoMapJson({ title: i.title, body: i.body, imageAlt: i.imageAlt }), nowIso(), id)
    .run();
}
export async function setAnnouncementStatus(id: number, status: Status) {
  await db().prepare('UPDATE announcements SET status=?, updated_at=? WHERE id=?').bind(status, nowIso(), id).run();
}
export async function pinnedAnnouncementIds(): Promise<number[]> {
  const { results } = await db().prepare('SELECT id FROM announcements WHERE pinned_at IS NOT NULL ORDER BY pinned_at DESC').all<{ id: number }>();
  return results.map((r) => r.id);
}
export async function setPinned(id: number, pinned: boolean) {
  await db().prepare('UPDATE announcements SET pinned_at=? WHERE id=?').bind(pinned ? nowIso() : null, id).run();
}
export async function setAnnouncementImage(id: number, key: string | null) {
  await db().prepare('UPDATE announcements SET image_key=?, updated_at=? WHERE id=?').bind(key, nowIso(), id).run();
}
export async function deleteAnnouncement(id: number) {
  await db().prepare('DELETE FROM announcements WHERE id=?').bind(id).run();
}

// ---------- events ----------

export interface ParishEvent {
  id: number; slug: string; title: Bilingual; description: Bilingual;
  startsAt: Date; endsAt: Date | null; location: string | null;
  imageKey: string | null; imageAlt: Bilingual; status: Status; createdAt: Date; updatedAt: Date;
}
type EvRow = {
  id: number; slug: string; title_en: string | null; title_vi: string | null; description_en: string | null; description_vi: string | null;
  starts_at: string; ends_at: string | null; location: string | null; image_key: string | null; image_alt_en: string | null; image_alt_vi: string | null;
  status: Status; created_at: string; updated_at: string; auto_lang: string;
};
const toEvent = (r: EvRow, m = parseAutoMap(r.auto_lang)): ParishEvent => ({
  id: r.id, slug: r.slug, title: withAuto({ en: r.title_en, vi: r.title_vi }, m, 'title'), description: withAuto({ en: r.description_en, vi: r.description_vi }, m, 'description'),
  startsAt: new Date(r.starts_at), endsAt: d(r.ends_at), location: r.location, imageKey: r.image_key,
  imageAlt: withAuto({ en: r.image_alt_en, vi: r.image_alt_vi }, m, 'imageAlt'), status: r.status, createdAt: new Date(r.created_at), updatedAt: new Date(r.updated_at),
});
export async function listEvents(): Promise<ParishEvent[]> {
  const { results } = await db().prepare('SELECT * FROM events ORDER BY starts_at DESC').all<EvRow>();
  return results.map((r) => toEvent(r));
}
/** FR-41 and BR-15: upcoming ascending, past descending. */
export async function publicEvents(now = new Date()): Promise<{ upcoming: ParishEvent[]; past: ParishEvent[] }> {
  const { results } = await db().prepare("SELECT * FROM events WHERE status = 'published' ORDER BY starts_at ASC LIMIT 500").all<EvRow>();
  const all = results.map((r) => toEvent(r));
  return {
    upcoming: all.filter((e) => isUpcoming(e, now)),
    past: all.filter((e) => !isUpcoming(e, now)).reverse().slice(0, 50),
  };
}
export async function getEvent(id: number) {
  const r = await db().prepare('SELECT * FROM events WHERE id=?').bind(id).first<EvRow>();
  return r ? toEvent(r) : null;
}
export async function getEventBySlug(slug: string) {
  const r = await db().prepare('SELECT * FROM events WHERE slug=?').bind(slug).first<EvRow>();
  return r ? toEvent(r) : null;
}
export interface EventInput {
  title: Bilingual; description: Bilingual; startsAt: Date; endsAt: Date | null; location: string | null;
  imageAlt: Bilingual;
}
const eventAuto = (i: EventInput) => autoMapJson({ title: i.title, description: i.description, imageAlt: i.imageAlt });
export async function createEvent(i: EventInput): Promise<number> {
  const slug = await uniqueSlug('events', slugify(`${i.startsAt.toISOString().slice(0, 10)}-${i.title.en ?? i.title.vi ?? ''}`));
  const r = await db()
    .prepare(`INSERT INTO events (slug, title_en, title_vi, description_en, description_vi, starts_at, ends_at, location, image_alt_en, image_alt_vi, auto_lang)
              VALUES (?,?,?,?,?,?,?,?,?,?,?) RETURNING id`)
    .bind(slug, i.title.en, i.title.vi, i.description.en, i.description.vi, i.startsAt.toISOString(), i.endsAt?.toISOString() ?? null, i.location, i.imageAlt.en, i.imageAlt.vi, eventAuto(i))
    .first<{ id: number }>();
  return r!.id;
}
export async function updateEvent(id: number, i: EventInput) {
  await db()
    .prepare(`UPDATE events SET title_en=?, title_vi=?, description_en=?, description_vi=?, starts_at=?, ends_at=?, location=?, image_alt_en=?, image_alt_vi=?, auto_lang=?, updated_at=? WHERE id=?`)
    .bind(i.title.en, i.title.vi, i.description.en, i.description.vi, i.startsAt.toISOString(), i.endsAt?.toISOString() ?? null, i.location, i.imageAlt.en, i.imageAlt.vi, eventAuto(i), nowIso(), id)
    .run();
}
export async function setEventImage(id: number, key: string | null) {
  await db().prepare('UPDATE events SET image_key=?, updated_at=? WHERE id=?').bind(key, nowIso(), id).run();
}
export async function setEventStatus(id: number, status: Status) {
  await db().prepare('UPDATE events SET status=?, updated_at=? WHERE id=?').bind(status, nowIso(), id).run();
}
export async function deleteEvent(id: number) {
  await db().prepare('DELETE FROM events WHERE id=?').bind(id).run();
}

// ---------- albums and photos ----------

export interface Photo { id: number; albumId: number; fullKey: string; thumbKey: string; width: number; height: number; alt: Bilingual; sort: number }
export interface Album {
  id: number; slug: string; title: Bilingual; albumDate: string; showsMinors: boolean; consentConfirmed: boolean;
  coverPhotoId: number | null; status: Status; createdAt: Date; updatedAt: Date;
}
type AlbumRow = {
  id: number; slug: string; title_en: string | null; title_vi: string | null; album_date: string; shows_minors: number; consent_confirmed: number;
  cover_photo_id: number | null; status: Status; created_at: string; updated_at: string; auto_lang: string;
};
type PhotoRow = { id: number; album_id: number; full_key: string; thumb_key: string; width: number; height: number; alt_en: string | null; alt_vi: string | null; sort: number; auto_lang: string };
const toAlbum = (r: AlbumRow): Album => ({
  id: r.id, slug: r.slug, title: withAuto({ en: r.title_en, vi: r.title_vi }, parseAutoMap(r.auto_lang), 'title'), albumDate: r.album_date, showsMinors: !!r.shows_minors,
  consentConfirmed: !!r.consent_confirmed, coverPhotoId: r.cover_photo_id, status: r.status, createdAt: new Date(r.created_at), updatedAt: new Date(r.updated_at),
});
const toPhoto = (r: PhotoRow): Photo => ({ id: r.id, albumId: r.album_id, fullKey: r.full_key, thumbKey: r.thumb_key, width: r.width, height: r.height, alt: withAuto({ en: r.alt_en, vi: r.alt_vi }, parseAutoMap(r.auto_lang), 'alt'), sort: r.sort });

export async function listAlbums(publishedOnly = false): Promise<(Album & { cover: Photo | null; count: number })[]> {
  const { results } = await db()
    .prepare(`SELECT * FROM albums ${publishedOnly ? "WHERE status='published'" : ''} ORDER BY album_date DESC, id DESC`)
    .all<AlbumRow>();
  const albums = results.map(toAlbum);
  if (!albums.length) return [];
  const { results: counts } = await db().prepare('SELECT album_id, COUNT(*) AS n, MIN(id) AS first_id FROM photos GROUP BY album_id').all<{ album_id: number; n: number; first_id: number }>();
  const coverIds = albums.map((a) => a.coverPhotoId ?? counts.find((c) => c.album_id === a.id)?.first_id).filter((x): x is number => !!x);
  const covers = coverIds.length
    ? (await db().prepare(`SELECT * FROM photos WHERE id IN (${coverIds.map(() => '?').join(',')})`).bind(...coverIds).all<PhotoRow>()).results.map(toPhoto)
    : [];
  return albums.map((a) => {
    const c = counts.find((x) => x.album_id === a.id);
    const coverId = a.coverPhotoId ?? c?.first_id;
    return { ...a, count: c?.n ?? 0, cover: covers.find((p) => p.id === coverId) ?? null };
  });
}
export async function getAlbum(id: number) {
  const r = await db().prepare('SELECT * FROM albums WHERE id=?').bind(id).first<AlbumRow>();
  return r ? toAlbum(r) : null;
}
export async function getAlbumBySlug(slug: string) {
  const r = await db().prepare('SELECT * FROM albums WHERE slug=?').bind(slug).first<AlbumRow>();
  return r ? toAlbum(r) : null;
}
export async function albumPhotos(albumId: number): Promise<Photo[]> {
  const { results } = await db().prepare('SELECT * FROM photos WHERE album_id=? ORDER BY sort, id').bind(albumId).all<PhotoRow>();
  return results.map(toPhoto);
}
export interface AlbumInput { title: Bilingual; albumDate: string; showsMinors: boolean; consentConfirmed: boolean }
export async function createAlbum(i: AlbumInput): Promise<number> {
  const slug = await uniqueSlug('albums', slugify(`${i.albumDate}-${i.title.en ?? i.title.vi ?? ''}`));
  const r = await db()
    .prepare('INSERT INTO albums (slug, title_en, title_vi, album_date, shows_minors, consent_confirmed, auto_lang) VALUES (?,?,?,?,?,?,?) RETURNING id')
    .bind(slug, i.title.en, i.title.vi, i.albumDate, i.showsMinors ? 1 : 0, i.consentConfirmed ? 1 : 0, autoMapJson({ title: i.title }))
    .first<{ id: number }>();
  return r!.id;
}
export async function updateAlbum(id: number, i: AlbumInput) {
  await db()
    .prepare('UPDATE albums SET title_en=?, title_vi=?, album_date=?, shows_minors=?, consent_confirmed=?, auto_lang=?, updated_at=? WHERE id=?')
    .bind(i.title.en, i.title.vi, i.albumDate, i.showsMinors ? 1 : 0, i.consentConfirmed ? 1 : 0, autoMapJson({ title: i.title }), nowIso(), id)
    .run();
}
export async function setAlbumStatus(id: number, status: Status) {
  await db().prepare('UPDATE albums SET status=?, updated_at=? WHERE id=?').bind(status, nowIso(), id).run();
}
export async function setAlbumCover(id: number, photoId: number | null) {
  await db().prepare('UPDATE albums SET cover_photo_id=? WHERE id=?').bind(photoId, id).run();
}
export async function deleteAlbum(id: number) {
  await db().prepare('DELETE FROM albums WHERE id=?').bind(id).run();
}
export async function addPhoto(p: Omit<Photo, 'id' | 'sort'>): Promise<number> {
  const r = await db()
    .prepare(`INSERT INTO photos (album_id, full_key, thumb_key, width, height, alt_en, alt_vi, sort)
              VALUES (?,?,?,?,?,?,?, (SELECT COALESCE(MAX(sort),0)+1 FROM photos WHERE album_id=?)) RETURNING id`)
    .bind(p.albumId, p.fullKey, p.thumbKey, p.width, p.height, p.alt.en, p.alt.vi, p.albumId)
    .first<{ id: number }>();
  return r!.id;
}
export async function updatePhotoAlt(id: number, albumId: number, alt: Bilingual) {
  await db().prepare('UPDATE photos SET alt_en=?, alt_vi=?, auto_lang=? WHERE id=? AND album_id=?').bind(alt.en, alt.vi, autoMapJson({ alt }), id, albumId).run();
}
export async function getPhoto(id: number) {
  const r = await db().prepare('SELECT * FROM photos WHERE id=?').bind(id).first<PhotoRow>();
  return r ? toPhoto(r) : null;
}
export async function deletePhoto(id: number) {
  await db().prepare('DELETE FROM photos WHERE id=?').bind(id).run();
  await db().prepare('UPDATE albums SET cover_photo_id=NULL WHERE cover_photo_id=?').bind(id).run();
}

// ---------- livestreams ----------

export interface Livestream { id: number; label: Bilingual; url: string; scheduleNote: Bilingual; sort: number; active: boolean }
type LsRow = { id: number; label_en: string | null; label_vi: string | null; url: string; schedule_note_en: string | null; schedule_note_vi: string | null; sort: number; active: number; auto_lang: string };
const toLs = (r: LsRow, m = parseAutoMap(r.auto_lang)): Livestream => ({ id: r.id, label: withAuto({ en: r.label_en, vi: r.label_vi }, m, 'label'), url: r.url, scheduleNote: withAuto({ en: r.schedule_note_en, vi: r.schedule_note_vi }, m, 'scheduleNote'), sort: r.sort, active: !!r.active });
export async function listLivestreams(activeOnly = false): Promise<Livestream[]> {
  const { results } = await db().prepare(`SELECT * FROM livestreams ${activeOnly ? 'WHERE active=1' : ''} ORDER BY sort, id`).all<LsRow>();
  return results.map((r) => toLs(r));
}
export async function getLivestream(id: number) {
  const r = await db().prepare('SELECT * FROM livestreams WHERE id=?').bind(id).first<LsRow>();
  return r ? toLs(r) : null;
}
export interface LivestreamInput { label: Bilingual; url: string; scheduleNote: Bilingual; active: boolean }
export async function createLivestream(i: LivestreamInput): Promise<number> {
  const r = await db()
    .prepare(`INSERT INTO livestreams (label_en, label_vi, url, schedule_note_en, schedule_note_vi, active, auto_lang, sort)
              VALUES (?,?,?,?,?,?,?, (SELECT COALESCE(MAX(sort),0)+1 FROM livestreams)) RETURNING id`)
    .bind(i.label.en, i.label.vi, i.url, i.scheduleNote.en, i.scheduleNote.vi, i.active ? 1 : 0, autoMapJson({ label: i.label, scheduleNote: i.scheduleNote }))
    .first<{ id: number }>();
  return r!.id;
}
export async function updateLivestream(id: number, i: LivestreamInput) {
  await db()
    .prepare('UPDATE livestreams SET label_en=?, label_vi=?, url=?, schedule_note_en=?, schedule_note_vi=?, active=?, auto_lang=? WHERE id=?')
    .bind(i.label.en, i.label.vi, i.url, i.scheduleNote.en, i.scheduleNote.vi, i.active ? 1 : 0, autoMapJson({ label: i.label, scheduleNote: i.scheduleNote }), id)
    .run();
}
export async function deleteLivestream(id: number) {
  await db().prepare('DELETE FROM livestreams WHERE id=?').bind(id).run();
}

// ---------- live now (D-32) ----------

export interface LiveNow { videoUrl: string; startedAt: Date; endsAt: Date }
/** How long a stream stays on the homepage after staff press "We're live", unless they end or extend it. */
export const LIVE_HOURS = 3;

/** The stream that is live now, or null. Never throws: a database without migration 0004 just has nothing live. */
export async function currentLive(now = new Date()): Promise<LiveNow | null> {
  try {
    const r = await db().prepare('SELECT video_url, started_at, ends_at FROM live_now WHERE id = 1').first<{ video_url: string; started_at: string; ends_at: string }>();
    if (!r) return null;
    const live = { videoUrl: r.video_url, startedAt: new Date(r.started_at), endsAt: new Date(r.ends_at) };
    return live.endsAt > now ? live : null;
  } catch {
    return null;
  }
}
export async function startLive(videoUrl: string, staffId: number, now = new Date()) {
  const ends = new Date(now.getTime() + LIVE_HOURS * 3_600_000);
  await db()
    .prepare(`INSERT INTO live_now (id, video_url, started_at, ends_at, started_by) VALUES (1, ?, ?, ?, ?)
              ON CONFLICT (id) DO UPDATE SET video_url = excluded.video_url, started_at = excluded.started_at, ends_at = excluded.ends_at, started_by = excluded.started_by`)
    .bind(videoUrl, now.toISOString(), ends.toISOString(), staffId)
    .run();
}
/** One more hour, counted from now if it had already ended. */
export async function extendLive(now = new Date()) {
  const live = await currentLive(now);
  if (!live) return;
  const ends = new Date(Math.max(live.endsAt.getTime(), now.getTime()) + 3_600_000);
  await db().prepare('UPDATE live_now SET ends_at = ? WHERE id = 1').bind(ends.toISOString()).run();
}
/** A better link for the stream that is live, keeping its start and end times. */
export async function setLiveUrl(videoUrl: string) {
  await db().prepare('UPDATE live_now SET video_url = ? WHERE id = 1').bind(videoUrl).run();
}
export async function endLive() {
  await db().prepare('DELETE FROM live_now WHERE id = 1').run();
}

// ---------- bulletins ----------

export interface Bulletin { id: number; date: string; fileKey: string; sizeBytes: number; uploadedAt: Date }
type BulRow = { id: number; bulletin_date: string; file_key: string; size_bytes: number; uploaded_at: string };
const toBul = (r: BulRow): Bulletin => ({ id: r.id, date: r.bulletin_date, fileKey: r.file_key, sizeBytes: r.size_bytes, uploadedAt: new Date(r.uploaded_at) });
export async function listBulletins(): Promise<Bulletin[]> {
  const { results } = await db().prepare('SELECT * FROM bulletins ORDER BY bulletin_date DESC').all<BulRow>();
  return results.map(toBul);
}
export async function latestBulletin(): Promise<Bulletin | null> {
  const r = await db().prepare('SELECT * FROM bulletins ORDER BY bulletin_date DESC LIMIT 1').first<BulRow>();
  return r ? toBul(r) : null;
}
export async function getBulletin(id: number) {
  const r = await db().prepare('SELECT * FROM bulletins WHERE id=?').bind(id).first<BulRow>();
  return r ? toBul(r) : null;
}
export async function getBulletinByDate(date: string) {
  const r = await db().prepare('SELECT * FROM bulletins WHERE bulletin_date=?').bind(date).first<BulRow>();
  return r ? toBul(r) : null;
}
/** BR-33: inserts, or replaces the file for an existing date. Returns the row and the replaced file's key. */
export async function upsertBulletin(date: string, fileKey: string, size: number): Promise<{ id: number; replacedKey: string | null }> {
  const prev = await getBulletinByDate(date);
  if (prev) {
    await db().prepare('UPDATE bulletins SET file_key=?, size_bytes=?, uploaded_at=? WHERE id=?').bind(fileKey, size, nowIso(), prev.id).run();
    return { id: prev.id, replacedKey: prev.fileKey };
  }
  const r = await db().prepare('INSERT INTO bulletins (bulletin_date, file_key, size_bytes) VALUES (?,?,?) RETURNING id').bind(date, fileKey, size).first<{ id: number }>();
  return { id: r!.id, replacedKey: null };
}
export async function deleteBulletin(id: number) {
  await db().prepare('DELETE FROM bulletins WHERE id=?').bind(id).run();
}
