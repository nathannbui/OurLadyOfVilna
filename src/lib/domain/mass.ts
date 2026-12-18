/** BR-16 and FR-11: the next scheduled Mass, in parish time, skipping cancellations. */
import { addDays, fromParish, parishDateKey, weekdayOf } from './time';

export interface RecurringMass {
  id: string;
  /** 0 = Sunday … 6 = Saturday */
  weekday: number;
  /** "HH:MM", 24-hour, parish time */
  time: string;
  language: 'vi' | 'en' | 'bilingual';
  /** A short exception shown beside the Mass, in both languages ("English on the first Sunday of the month"). */
  note?: { en: string; vi: string };
}

export interface MassOccurrence {
  massId: string;
  date: string; // parish date key
  time: string;
  start: Date;
  language: RecurringMass['language'];
}

/** A cancellation key: "2027-04-04@09:30". Schedule-change announcements carry a list of these. */
export const occurrenceKey = (date: string, time: string) => `${date}@${time}`;

export function occurrencesOn(date: string, schedule: RecurringMass[]): MassOccurrence[] {
  const weekday = weekdayOf(date);
  const [y, m, d] = date.split('-').map(Number) as [number, number, number];
  return schedule
    .filter((s) => s.weekday === weekday)
    .map((s) => {
      const [hh, mm] = s.time.split(':').map(Number) as [number, number];
      return { massId: s.id, date, time: s.time, start: fromParish(y, m, d, hh, mm), language: s.language };
    })
    .sort((a, b) => a.start.getTime() - b.start.getTime());
}

/**
 * The first Mass that starts after `now` and is not cancelled. Looks up to two weeks ahead,
 * so a run of cancellations still finds the next real Mass.
 */
export function nextMass(
  schedule: RecurringMass[],
  now: Date,
  cancelled: ReadonlySet<string> = new Set(),
): MassOccurrence | null {
  const today = parishDateKey(now);
  for (let i = 0; i < 15; i++) {
    const date = addDays(today, i);
    for (const occ of occurrencesOn(date, schedule)) {
      if (occ.start > now && !cancelled.has(occurrenceKey(occ.date, occ.time))) return occ;
    }
  }
  return null;
}

/** D-32. The scheduled Mass a livestream that started at `startedAt` is most likely showing, if any. */
export function massAt(masses: RecurringMass[], startedAt: Date, toParish: (d: Date) => { weekday: number; hour: number; minute: number }): RecurringMass | null {
  const p = toParish(startedAt);
  const at = p.hour * 60 + p.minute;
  let best: RecurringMass | null = null;
  let gap = 46;
  for (const m of masses) {
    if (m.weekday !== p.weekday) continue;
    const [h, min] = m.time.split(':').map(Number) as [number, number];
    const d = Math.abs(h * 60 + min - at);
    if (d < gap) { gap = d; best = m; }
  }
  return best;
}
