/**
 * The weekend schedule as a parish board: one row per day, each Mass with its time and language.
 * `tone="dark"` sits on the burgundy band; `tone="light"` is the Mass times page.
 */
import { t, clockParts, type Lang } from '../../lib/i18n';
import type { RecurringMass } from '../../lib/domain/mass';
import { cx } from '../../lib/cx';
import styles from './MassBoard.module.css';

interface Props { lang: Lang; masses: RecurringMass[]; tone?: 'dark' | 'light'; days?: number[] }

const ORDER = [6, 0, 1, 2, 3, 4, 5];

export default function MassBoard({ lang, masses, tone = 'light', days = ORDER }: Props) {
  const s = t(lang);
  const groups = ORDER.filter((d) => days.includes(d))
    .map((d) => ({ day: d, masses: masses.filter((m) => m.weekday === d).sort((a, b) => a.time.localeCompare(b.time)) }))
    .filter((g) => g.masses.length);
  // "Saturday vigil" when every Saturday Mass is in the afternoon or evening.
  const dayLabel = (d: number, ms: RecurringMass[]) => (d === 6 && ms.every((m) => m.time >= '15:00') ? s.band.saturdayVigil : s.days[d]);
  return (
    <dl className={cx(styles.board, styles[tone])}>
      {groups.map((g) => (
        <div className={styles.row} key={g.day}>
          <dt className={styles.day}>{dayLabel(g.day, g.masses)}</dt>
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
