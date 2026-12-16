/** Mass times. FR-14: active schedule-change notices sit above the schedule until they expire. */
import PageHead from '../components/ui/PageHead';
import AutoNote from '../components/ui/AutoNote';
import Verified from '../components/ui/Verified';
import MassBoard from '../components/ui/MassBoard';
import Text from '../components/ui/Text';
import { t, href, formatClock, type Lang } from '../lib/i18n';
import type { Announcement } from '../lib/db';
import { massSchedule, confessionSchedule, massIntentions, contact, visible, mapsUrl } from '../content/parish';
import { cx } from '../lib/cx';
import styles from './MassTimesPage.module.css';

export default function MassTimesPage({ lang, changes, hasStreams }: { lang: Lang; changes: Announcement[]; hasStreams: boolean }) {
  const s = t(lang);
  const weekend = massSchedule.masses.filter((m) => m.weekday === 6 || m.weekday === 0);
  const weekday = massSchedule.masses.filter((m) => m.weekday >= 1 && m.weekday <= 5);
  const hasConfession = visible(confessionSchedule) && confessionSchedule.slots.length > 0;
  return (
    <>
      <PageHead lang={lang} title={s.massTimes.title} lede={s.massTimes.lede} photo={{ src: '/images/mass-times.webp', alt: lang === 'vi' ? 'Linh mục dang tay cầu nguyện tại bàn thờ trong Thánh lễ' : 'A priest prays with arms raised at the altar during Mass', position: '50% 50%' }} />
      <div className="container page-body split">
        <div>
          {changes.map((a) => (
            <section className={styles.change} aria-label={s.band.changes} key={a.id}>
              <p className="entry__kind">{s.band.changes}</p>
              <h2><a href={href(lang, 'parish-life', 'news', a.slug)}><Text lang={lang} value={a.title} /></a></h2>
              <AutoNote lang={lang} values={[a.title, a.body]} />
              <Text lang={lang} value={a.body} rich label={false} />
            </section>
          ))}
          <div className="block">
            <h2 className="visually-hidden">{s.massTimes.weekend}</h2>
            <Verified lang={lang} block={massSchedule} showDate>
              <MassBoard lang={lang} masses={weekend} days={[6, 0]} />
              {weekday.length > 0 && <><h2 className={styles.weekdayHead}>{s.massTimes.weekday}</h2><MassBoard lang={lang} masses={weekday} /></>}
              {massSchedule.holyDays && (
                <p className={styles.holyDays}>
                  <strong>{s.massTimes.holyDays}</strong>: {formatClock(massSchedule.holyDays.time, lang)}, {s.lang[massSchedule.holyDays.language]}
                </p>
              )}
            </Verified>
          </div>
          {hasConfession && (
            <section className="block">
              <h2>{s.massTimes.confession}</h2>
              <Verified lang={lang} block={confessionSchedule} showDate quiet>
                <dl className={styles.confession}>
                  {confessionSchedule.slots.map(({ days: [from, to], time, detail }) => (
                    <div key={`${from}-${time}`}>
                      <dt>{from === to ? s.days[from] : `${s.days[from]} ${s.massTimes.to} ${s.days[to]}`}</dt>
                      <dd>{formatClock(time, lang)}. {detail[lang]}</dd>
                    </div>
                  ))}
                </dl>
              </Verified>
            </section>
          )}
          {!hasConfession && weekday.length === 0 && <p className={cx('block reading', styles.notListed)}>{s.massTimes.notListed}</p>}
          {visible(massIntentions) && (
            <section className="block">
              <h2>{s.massTimes.intentions}</h2>
              <p className="reading">{massIntentions.text[lang]}</p>
            </section>
          )}
        </div>
        <aside className="side">
          {visible(contact) && (
            <section>
              <h2>{s.massTimes.where}</h2>
              <address>{contact.street}<br />{contact.city}, {contact.region} {contact.postal}</address>
              <p><a className="more" href={mapsUrl()} rel="noopener noreferrer">{s.welcome.directions}</a></p>
            </section>
          )}
          <section>
            <h2>{s.massTimes.online}</h2>
            <p><a className="more" href={href(lang, 'mass-times', 'livestream')}>{hasStreams ? s.news.watchOnline : s.sub.livestream}</a></p>
          </section>
        </aside>
      </div>
    </>
  );
}
