/**
 * BR-04: times are stored and computed in the parish time zone, America/New_York,
 * including daylight-saving changes. Everything is stored as UTC ISO strings and
 * converted only at the edges (form input, display).
 */
export const PARISH_TZ = 'America/New_York';

export interface ZonedParts {
  year: number;
  month: number; // 1-12
  day: number;
  hour: number;
  minute: number;
  weekday: number; // 0 = Sunday
}

const partsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: PARISH_TZ,
  hourCycle: 'h23',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric',
  weekday: 'short',
});

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** The wall-clock date and time in the parish for an instant. */
export function toParish(instant: Date): ZonedParts {
  const map: Record<string, string> = {};
  for (const p of partsFormatter.formatToParts(instant)) map[p.type] = p.value;
  return {
    year: Number(map['year']),
    month: Number(map['month']),
    day: Number(map['day']),
    hour: Number(map['hour']),
    minute: Number(map['minute']),
    weekday: WEEKDAYS.indexOf(map['weekday'] ?? ''),
  };
}

/** Offset of parish time from UTC, in minutes, at a given instant (e.g. -300 for EST). */
function offsetAt(instant: Date): number {
  const p = toParish(instant);
  const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, instant.getUTCSeconds());
  return Math.round((asUtc - instant.getTime()) / 60000);
}

/**
 * The instant at which the parish clock reads the given wall time.
 * In the spring-forward gap (a wall time that never happens) it returns the instant one hour later;
 * in the fall-back overlap it returns the first (earlier) occurrence.
 */
export function fromParish(year: number, month: number, day: number, hour: number, minute: number): Date {
  const guess = Date.UTC(year, month - 1, day, hour, minute);
  // Try both offsets that surround the guess and keep the earliest that round-trips.
  const candidates = [offsetAt(new Date(guess - 12 * 3600_000)), offsetAt(new Date(guess + 12 * 3600_000))];
  const matches = candidates
    .map((off) => new Date(guess - off * 60000))
    .filter((d) => {
      const p = toParish(d);
      return p.year === year && p.month === month && p.day === day && p.hour === hour && p.minute === minute;
    })
    .sort((a, b) => a.getTime() - b.getTime());
  if (matches[0]) return matches[0];
  // Nonexistent local time (spring forward): read it with the pre-change offset, which lands one hour later.
  return new Date(guess - Math.min(...candidates) * 60000);
}

/** Parses an <input type="datetime-local"> value ("2027-03-14T09:30") as parish time. */
export function parseParishLocal(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(value.trim());
  if (!m) return null;
  const [y, mo, d, h, mi] = m.slice(1).map(Number) as [number, number, number, number, number];
  if (mo < 1 || mo > 12 || d < 1 || d > 31 || h > 23 || mi > 59) return null;
  return fromParish(y, mo, d, h, mi);
}

/** Parses a date-only input ("2027-03-14") as midnight parish time. */
export function parseParishDate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return null;
  return parseParishLocal(`${m[1]}-${m[2]}-${m[3]}T00:00`);
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Formats an instant for an <input type="datetime-local"> in parish time. */
export function toParishLocalInput(instant: Date): string {
  const p = toParish(instant);
  return `${p.year}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}`;
}

/** "2027-03-14" for the parish date of an instant. */
export function parishDateKey(instant: Date): string {
  const p = toParish(instant);
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}

/** Adds whole calendar days to a parish date key. */
export function addDays(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split('-').map(Number) as [number, number, number];
  const t = new Date(Date.UTC(y, m - 1, d + days));
  return `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

export function weekdayOf(dateKey: string): number {
  const [y, m, d] = dateKey.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
