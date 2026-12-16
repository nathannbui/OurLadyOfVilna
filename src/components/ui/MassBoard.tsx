/**
 * The Mass schedule as a parish board: one row per day, each Mass with its time and language.
 * `tone="dark"` sits on the burgundy band; `tone="light"` is the Mass times page.
 */
import { t, clockParts, type Lang } from '../../lib/i18n';
import type { RecurringMass } from '../../lib/domain/mass';
import { cx } from '../../lib/cx';
import styles from './MassBoard.module.css';

type Service = Pick<RecurringMass, 'time' | 'language'>;

interface Props { lang: Lang; masses: RecurringMass[]; tone?: 'dark' | 'light'; days?: number[]; holyDays?: Service | null }

const ORDER = [6, 0, 1, 2, 3, 4, 5];

export default function MassBoard({ lang, masses, tone = 'light', days = ORDER, holyDays }: Props) {
  const s = t(lang);
  const perDay = ORDER.filter((d) => days.includes(d))
    .map((d) => ({ day: d, masses: masses.filter((m) => m.weekday === d).sort((a, b) => a.time.localeCompare(b.time)) }))
    .filter((g) => g.masses.length);
  // Days next to each other with the same Masses share one row ("Wednesday to Friday").
  const key = (ms: RecurringMass[]) => ms.map((m) => `${m.time}${m.language}`).join();
  const groups: { day: number; last: number; masses: RecurringMass[] }[] = [];
  for (const g of perDay) {
    const prev = groups.at(-1);
    if (prev && g.day >= 1 && prev.last >= 1 && g.day === prev.last + 1 && key(prev.masses) === key(g.masses)) prev.last = g.day;
    else groups.push({ day: g.day, last: g.day, masses: g.masses });
  }
  // "Saturday vigil" when every Saturday Mass is in the afternoon or evening.
  const dayLabel = (d: number, last: number, ms: RecurringMass[]) =>
    d !== last ? `${s.days[d]} ${s.massTimes.to} ${s.days[last]}` : d === 6 && ms.every((m) => m.time >= '15:00') ? s.band.saturdayVigil : s.days[d];
  const rows: { id: string; label: string | undefined; masses: Service[] }[] = groups.map(g => ({
    id: String(g.day), label: dayLabel(g.day, g.last, g.masses), masses: g.masses,
  }));
  if (holyDays) rows.push({ id: 'holy', label: s.massTimes.holyDays, masses: [holyDays] });

  return (
    <dl className={cx(styles.board, styles[tone])}>
      {rows.map((g) => (
        <div className={styles.row} key={g.id}>
          <dt className={styles.day}>{g.label}</dt>
          {g.masses.map((m) => {
            const c = clockParts(m.time, lang);
            return (
              <dd className={styles.mass} key={`${m.time}-${m.language}`}>
                <span className={styles.time}>{c.clock} <small>{c.period}</small></span>
                <span className={styles.language}>{s.lang[m.language]}</span>
              </dd>
            );
          })}
        </div>
      ))}
    </dl>
  );
}
