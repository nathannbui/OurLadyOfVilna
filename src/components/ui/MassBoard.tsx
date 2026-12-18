/**
 * The Mass schedule as a parish board: one row per day, each Mass with its time and language.
 * `tone="dark"` sits on the burgundy band; `tone="light"` is the Mass times page.
 */
import { t, clockParts, type Lang } from '../../lib/i18n';
import type { RecurringMass } from '../../lib/domain/mass';
import { cx } from '../../lib/cx';
import styles from './MassBoard.module.css';

type Service = Pick<RecurringMass, 'time' | 'language'>;

interface Props { lang: Lang; masses: RecurringMass[]; tone?: 'dark' | 'light'; days?: number[]; holyDays?: Service[] | null }

const ORDER = [6, 0, 1, 2, 3, 4, 5];

export default function MassBoard({ lang, masses, tone = 'light', days = ORDER, holyDays }: Props) {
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

  const weekend = groups.filter(g => g.day === 6 || g.day === 0);
  const weekdays = groups.filter(g => g.day >= 1 && g.day <= 5);
  // One run of weekdays with the same Masses ("Tue – Fri") gets one row, naming the weekdays without Mass.
  const run = weekdays.length === 1 ? weekdays[0] : undefined;
  const missing = run ? [1, 2, 3, 4, 5].filter((d) => d < run.day || d > run.last) : [];
  const runLabel = run && (run.day === run.last ? s.days[run.day] : `${s.band.weekdays} (${s.daysShort[run.day]} – ${s.daysShort[run.last]})`);
  const runNote = missing.length ? `${s.band.noMass} ${missing.map((d) => s.days[d]).join(` ${s.band.and} `)}` : undefined;
  return (
    <div className={styles.dark}>
      {weekend.length > 0 && <dl className={styles.weekend}>{weekend.map(regularRow)}</dl>}
      {(weekdays.length > 0 || holyDays) && (
        <dl className={styles.other}>
          {run
            ? row('weekdays', runLabel, run.masses, runNote)
            : weekdays.map(regularRow)}
          {holyDays && holyDays.length > 0 && row('holy', s.band.holy, holyDays, s.band.obligation)}
        </dl>
      )}
    </div>
  );
}
