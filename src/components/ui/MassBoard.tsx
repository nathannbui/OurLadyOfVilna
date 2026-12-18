/**
 * The Mass schedule. `tone="light"` (Mass times page): one row per day, days with the same Masses grouped.
 * `tone="dark"` (homepage band, D-31): this week from Sunday to Saturday like a wall calendar, with today
 * and the next Mass marked and every day without Mass named.
 */
import { t, clockParts, type Lang } from '../../lib/i18n';
import type { RecurringMass } from '../../lib/domain/mass';
import { cx } from '../../lib/cx';
import styles from './MassBoard.module.css';

type Service = Pick<RecurringMass, 'time' | 'language'>;

interface Props {
  lang: Lang; masses: RecurringMass[]; tone?: 'dark' | 'light'; days?: number[]; holyDays?: Service[] | null;
  /** Homepage band: today's weekday (0 = Sunday) and the next Mass, both in parish time. */
  today?: number;
  next?: { weekday: number; time: string } | null;
}

const ORDER = [6, 0, 1, 2, 3, 4, 5];

export default function MassBoard({ lang, masses, tone = 'light', days = ORDER, holyDays, today, next }: Props) {
  const s = t(lang);
  const perDay = ORDER.filter((d) => days.includes(d))
    .map((d) => ({ day: d, masses: masses.filter((m) => m.weekday === d).sort((a, b) => a.time.localeCompare(b.time)) }))
    .filter((g) => g.masses.length);
  // Days next to each other with the same Masses share one row ("Wednesday to Friday").
  const key = (ms: RecurringMass[]) => ms.map((m) => `${m.time}${m.language}${m.note?.en ?? ''}`).join();
  const groups: { day: number; last: number; masses: RecurringMass[] }[] = [];
  for (const g of perDay) {
    const prev = groups.at(-1);
    if (prev && g.day >= 1 && prev.last >= 1 && g.day === prev.last + 1 && key(prev.masses) === key(g.masses)) prev.last = g.day;
    else groups.push({ day: g.day, last: g.day, masses: g.masses });
  }
  // "Saturday vigil" when every Saturday Mass is in the afternoon or evening.
  const dayLabel = (d: number, last: number, ms: RecurringMass[]) =>
    d !== last ? `${s.days[d]} ${s.massTimes.to} ${s.days[last]}` : d === 6 && ms.every((m) => m.time >= '15:00') ? s.band.saturdayVigil : s.days[d];
  function row(id: string, label: string | undefined, services: Service[], note?: string) {
    return (
      <div className={styles.row} key={id}>
        <dt className={styles.day}>{label}</dt>
        {services.map(m => {
          const c = clockParts(m.time, lang);
          return (
            <dd className={styles.mass} key={`${m.time}-${m.language}`}>
              <time className={styles.time} dateTime={m.time}>{c.clock} <small>{c.period}</small></time>
              <span className={styles.language}>{s.lang[m.language]}</span>
            </dd>
          );
        })}
        {note && <dd className={styles.note}>{note}</dd>}
      </div>
    );
  }

  // A note shared by the day's Masses ("English on the first Sunday of the month") is shown once under them.
  const notes = (ms: RecurringMass[]) => [...new Set(ms.flatMap((m) => (m.note ? [m.note[lang]] : [])))].join(' ') || undefined;
  const regularRow = (g: typeof groups[number]) =>
    row(String(g.day), dayLabel(g.day, g.last, g.masses), g.masses, notes(g.masses));

  if (tone === 'light') {
    return <dl className={cx(styles.board, styles.light)}>{groups.map(regularRow)}</dl>;
  }

  // Homepage band (D-31).
  const week = [0, 1, 2, 3, 4, 5, 6].map((d) => ({ day: d, masses: masses.filter((m) => m.weekday === d).sort((a, b) => a.time.localeCompare(b.time)) }));
  return (
    <div className={styles.week}>
      <ol className={styles.weekDays}>
        {week.map((w) => (
          <li className={cx(styles.weekDay, w.day === today && styles.isToday, !w.masses.length && styles.isEmpty)} key={w.day}>
            <p className={styles.weekName}>
              <span className={styles.weekLong}>{s.days[w.day]}</span>
              <span className={styles.weekShort} aria-hidden="true">{s.daysShort[w.day]}</span>
              {w.day === today && <em>{s.band.today}</em>}
            </p>
            {w.masses.length ? (
              <ul className={styles.weekMasses}>
                {w.masses.map((m) => {
                  const clock = clockParts(m.time, lang);
                  const isNext = next?.weekday === w.day && next.time === m.time;
                  return (
                    <li className={cx(styles.weekMass, isNext && styles.isNext)} key={m.id}>
                      <time dateTime={m.time}>{clock.clock}<small>{clock.period}</small></time>
                      <span>{s.lang[m.language]}{isNext && <b>{s.band.next}</b>}</span>
                    </li>
                  );
                })}
                {notes(w.masses) && <li className={styles.weekNote}>{notes(w.masses)}</li>}
              </ul>
            ) : <p className={styles.weekNone}>{s.band.noMassShort}</p>}
          </li>
        ))}
      </ol>
      {holyDays && holyDays.length > 0 && (
        <p className={styles.weekHoly}>
          <span>{s.massTimes.holyDays}</span>
          {holyDays.map((m) => <span key={m.time}><time dateTime={m.time}>{clockParts(m.time, lang).clock} {clockParts(m.time, lang).period}</time> {s.lang[m.language]}</span>)}
        </p>
      )}
    </div>
  );
}
