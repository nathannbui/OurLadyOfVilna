import { describe, expect, it } from 'vitest';
import {
  addDays, fromParish, parishDateKey, parseParishLocal, toParish, toParishLocalInput,
} from '../src/lib/domain/time';
import {
  checkEventRange, checkExpiry, checkTitle, isPubliclyVisible, isUpcoming, localize, pinConflict,
} from '../src/lib/domain/content';
import { nextMass, occurrenceKey, type RecurringMass } from '../src/lib/domain/mass';
import { checkUpload, randomKey, sniff, MAX_IMAGE_BYTES, MAX_PDF_BYTES } from '../src/lib/domain/uploads';
import { albumPublishProblems, bulletinUpload, canRemoveOrDemote } from '../src/lib/domain/rules';
import { renderBody, excerpt } from '../src/lib/markup';

const iso = (s: string) => new Date(s);

describe('BR-04 parish time zone', () => {
  it('converts winter (EST, UTC-5) and summer (EDT, UTC-4) wall times', () => {
    expect(fromParish(2027, 1, 10, 9, 30).toISOString()).toBe('2027-01-10T14:30:00.000Z');
    expect(fromParish(2027, 7, 11, 9, 30).toISOString()).toBe('2027-07-11T13:30:00.000Z');
  });
  it('handles the spring-forward gap and fall-back overlap', () => {
    // 2027-03-14 02:30 does not exist in New York; it resolves to 03:30 EDT.
    expect(fromParish(2027, 3, 14, 2, 30).toISOString()).toBe('2027-03-14T07:30:00.000Z');
    // 2027-11-07 01:30 happens twice; the first (EDT) occurrence is used.
    expect(fromParish(2027, 11, 7, 1, 30).toISOString()).toBe('2027-11-07T05:30:00.000Z');
  });
  it('round-trips form input values', () => {
    const d = parseParishLocal('2027-06-01T18:00')!;
    expect(toParishLocalInput(d)).toBe('2027-06-01T18:00');
    expect(parseParishLocal('nonsense')).toBeNull();
  });
  it('uses the parish date, not the UTC date', () => {
    // 2027-01-10 03:00 UTC is still Jan 9 in New York.
    expect(parishDateKey(iso('2027-01-10T03:00:00Z'))).toBe('2027-01-09');
    expect(toParish(iso('2027-01-10T03:00:00Z')).weekday).toBe(6);
    expect(addDays('2027-02-28', 1)).toBe('2027-03-01');
  });
});

describe('BR-10 to BR-15 content rules', () => {
  it('BR-10 needs a title in either language', () => {
    expect(checkTitle({ en: '', vi: '  ' })?.message).toBe('Add a title in English or Vietnamese.');
    expect(checkTitle({ en: null, vi: 'Lễ Giáng Sinh' })).toBeNull();
  });
  it('BR-11 publish window', () => {
    const now = iso('2027-01-10T12:00:00Z');
    const base = { status: 'published' as const, publishAt: null, expiresAt: null };
    expect(isPubliclyVisible(base, now)).toBe(true);
    expect(isPubliclyVisible({ ...base, status: 'draft' }, now)).toBe(false);
    expect(isPubliclyVisible({ ...base, publishAt: iso('2027-01-11T00:00:00Z') }, now)).toBe(false);
    expect(isPubliclyVisible({ ...base, expiresAt: now }, now)).toBe(false);
    expect(isPubliclyVisible({ ...base, expiresAt: iso('2027-01-10T12:00:01Z') }, now)).toBe(true);
  });
  it('BR-13 expiry after publish date', () => {
    const now = iso('2027-01-10T12:00:00Z');
    expect(checkExpiry(iso('2027-01-12T00:00:00Z'), iso('2027-01-11T00:00:00Z'), now)).not.toBeNull();
    expect(checkExpiry(null, iso('2027-01-09T00:00:00Z'), now)).not.toBeNull();
    expect(checkExpiry(null, iso('2027-01-11T00:00:00Z'), now)).toBeNull();
  });
  it('BR-14 event end at or after start', () => {
    const s = iso('2027-01-10T12:00:00Z');
    expect(checkEventRange(s, iso('2027-01-10T11:00:00Z'))).not.toBeNull();
    expect(checkEventRange(s, s)).toBeNull();
    expect(checkEventRange(null, null)?.field).toBe('startsAt');
  });
  it('BR-15 upcoming until end, else start', () => {
    const now = iso('2027-01-10T12:00:00Z');
    expect(isUpcoming({ startsAt: iso('2027-01-10T10:00:00Z'), endsAt: iso('2027-01-10T13:00:00Z') }, now)).toBe(true);
    expect(isUpcoming({ startsAt: iso('2027-01-10T10:00:00Z'), endsAt: null }, now)).toBe(false);
  });
  it('BR-12 falls back to the other language and flags it', () => {
    expect(localize({ en: 'Picnic', vi: null }, 'vi')).toEqual({ text: 'Picnic', untranslated: true, lang: 'en', auto: false });
    expect(localize({ en: 'Picnic', vi: 'Dã ngoại' }, 'vi')).toEqual({ text: 'Dã ngoại', untranslated: false, lang: 'vi', auto: false });
  });
  it('BR-21 at most three pinned', () => {
    expect(pinConflict([1, 2], 3)).toBeNull();
    expect(pinConflict([1, 2, 3], 4)).toEqual([1, 2, 3]);
    expect(pinConflict([1, 2, 3], 2)).toBeNull();
  });
});

describe('BR-16 next Mass', () => {
  const schedule: RecurringMass[] = [
    { id: 'sat-vigil', weekday: 6, time: '17:00', language: 'en' },
    { id: 'sun-early', weekday: 0, time: '09:00', language: 'vi' },
    { id: 'sun-late', weekday: 0, time: '11:30', language: 'vi' },
  ];
  it('US-03 AC1: Saturday 6 pm shows Sunday morning', () => {
    const sat6pm = fromParish(2027, 1, 9, 18, 0);
    const next = nextMass(schedule, sat6pm)!;
    expect(next.massId).toBe('sun-early');
    expect(next.date).toBe('2027-01-10');
  });
  it('US-03 AC2: skips a cancelled Mass', () => {
    const sat6pm = fromParish(2027, 1, 9, 18, 0);
    const next = nextMass(schedule, sat6pm, new Set([occurrenceKey('2027-01-10', '09:00')]))!;
    expect(next.massId).toBe('sun-late');
  });
  it('US-03 AC3: correct across the daylight-saving change', () => {
    const sat = fromParish(2027, 3, 13, 18, 0); // the night before spring forward
    expect(nextMass(schedule, sat)!.start.toISOString()).toBe('2027-03-14T13:00:00.000Z'); // 9:00 EDT
  });
  it('returns null for an empty schedule', () => {
    expect(nextMass([], new Date())).toBeNull();
  });
});

describe('BR-31 and BR-32 uploads', () => {
  const pdf = new TextEncoder().encode('%PDF-1.7\n');
  const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);
  const jpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0]);
  const webp = new TextEncoder().encode('RIFF\0\0\0\0WEBPVP8 ');
  const html = new TextEncoder().encode('<html><script>');
  it('sniffs by content', () => {
    expect(sniff(pdf)).toBe('application/pdf');
    expect(sniff(png)).toBe('image/png');
    expect(sniff(jpg)).toBe('image/jpeg');
    expect(sniff(webp)).toBe('image/webp');
    expect(sniff(html)).toBeNull();
  });
  it('US-13 AC2: refuses a non-PDF renamed to .pdf', () => {
    expect(checkUpload('pdf', 100, png).ok).toBe(false);
    expect(checkUpload('pdf', 100, pdf).ok).toBe(true);
  });
  it('enforces size caps', () => {
    expect(checkUpload('pdf', MAX_PDF_BYTES + 1, pdf).ok).toBe(false);
    expect(checkUpload('image', MAX_IMAGE_BYTES + 1, jpg).ok).toBe(false);
    expect(checkUpload('image', 10, pdf).ok).toBe(false);
  });
  it('random keys never contain the original name', () => {
    expect(randomKey('bulletins', 'pdf')).toMatch(/^bulletins\/[0-9a-f]{32}\.pdf$/);
  });
});

describe('BR-30, BR-33, BR-34, BR-41', () => {
  it('BR-33 asks before replacing a bulletin', () => {
    expect(bulletinUpload(['2027-01-10'], '2027-01-10')).toBe('confirm-replace');
    expect(bulletinUpload(['2027-01-10'], '2027-01-17')).toBe('new');
  });
  it('BR-34 and BR-30 block publishing', () => {
    expect(albumPublishProblems({ showsMinors: false, consentConfirmed: false, photos: [{ altEn: 'Choir', altVi: null }] })).toEqual([]);
    expect(albumPublishProblems({ showsMinors: false, consentConfirmed: false, photos: [{ altEn: ' ', altVi: null }] })).toHaveLength(1);
    expect(albumPublishProblems({ showsMinors: true, consentConfirmed: false, photos: [{ altEn: 'x', altVi: null }] })).toHaveLength(1);
  });
  it('BR-41 keeps two owners', () => {
    const staff = [{ id: 1, role: 'owner' as const }, { id: 2, role: 'owner' as const }, { id: 3, role: 'editor' as const }];
    expect(canRemoveOrDemote(staff, 1)).toBe(false);
    expect(canRemoveOrDemote(staff, 3)).toBe(true);
    expect(canRemoveOrDemote([...staff, { id: 4, role: 'owner' }], 1)).toBe(true);
  });
});

describe('FR-34 and NFR-07 safe formatting', () => {
  it('US-07 AC4: escapes HTML and scripts', () => {
    const out = renderBody('<script>alert(1)</script> **hi**');
    expect(out).not.toContain('<script>');
    expect(out).toContain('&lt;script&gt;');
    expect(out).toContain('<strong>hi</strong>');
  });
  it('allows only safe link schemes', () => {
    expect(renderBody('[x](javascript:alert(1))')).not.toContain('href');
    expect(renderBody('[Call](tel:+15085551234)')).toContain('href="tel:+15085551234"');
    expect(renderBody('see https://example.org/a')).toContain('<a href="https://example.org/a"');
  });
  it('renders lists and paragraphs', () => {
    expect(renderBody('- a\n- b\n\n1. one')).toBe('<ul><li>a</li><li>b</li></ul>\n<ol><li>one</li></ol>');
  });
  it('supports italic without breaking bold, lists or arithmetic', () => {
    expect(renderBody('*Please* note **this**')).toBe('<p><em>Please</em> note <strong>this</strong></p>');
    expect(renderBody('**bold with *italic* inside**')).toBe('<p><strong>bold with <em>italic</em> inside</strong></p>');
    expect(renderBody('* one\n* two')).toBe('<ul><li>one</li><li>two</li></ul>');
    expect(renderBody('- *Sat* 4 PM')).toBe('<ul><li><em>Sat</em> 4 PM</li></ul>');
    expect(renderBody('2 * 3 * 4')).toBe('<p>2 * 3 * 4</p>');
    expect(renderBody('a*b*c')).toBe('<p>a*b*c</p>');
  });
  it('lets emphasis wrap a link but never changes a link address', () => {
    expect(renderBody('**[Sign up](https://example.org/form)**')).toBe('<p><strong><a href="https://example.org/form" rel="noopener noreferrer">Sign up</a></strong></p>');
    expect(renderBody('[x](https://example.org/*a*)')).toContain('href="https://example.org/*a*"');
  });
  it('drops formatting marks from excerpts', () => {
    expect(excerpt('**Bold** and *italic*, then\n- *a list*')).toBe('Bold and italic, then a list');
    expect(excerpt('Coffee after Mass.\n\n- Bring a friend\n- Bring a dish')).toBe('Coffee after Mass. Bring a friend; Bring a dish');
    expect(excerpt('Coffee.\r\n\r\n- A\r\n- B')).toBe('Coffee. A; B');
    expect(excerpt('**Bold** and [link](https://x.org)', 100)).toBe('Bold and link');
  });
});
