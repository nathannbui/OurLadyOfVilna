/** Mass times. FR-14: active schedule-change notices sit above the schedule until they expire. */
import Icon from '../components/ui/Icon';
import AutoNote from '../components/ui/AutoNote';
import Verified from '../components/ui/Verified';
import MassBoard from '../components/ui/MassBoard';
import Text from '../components/ui/Text';
import { t, href, formatClock, type Lang } from '../lib/i18n';
import type { Announcement } from '../lib/db';
import { massSchedule, confessionSchedule, devotions, massIntentions, contact, visible, mapsUrl } from '../content/parish';
import styles from './MassTimesPage.module.css';

export default function MassTimesPage({ lang, changes, hasStreams }: { lang: Lang; changes: Announcement[]; hasStreams: boolean }) {
  const s = t(lang);
  const weekend = massSchedule.masses.filter((m) => m.weekday === 6 || m.weekday === 0);
  const weekday = massSchedule.masses.filter((m) => m.weekday >= 1 && m.weekday <= 5);
  const hasConfession = visible(confessionSchedule) && confessionSchedule.slots.length > 0;
  return (
    <>
      <div className={styles.hero}>
        <div className={`container ${styles.layout}`}>
          <div>
            <h1>{s.massTimes.title}</h1>
          {changes.map((a) => (
            <section className={styles.change} aria-label={s.band.changes} key={a.id}>
              <p className="entry__kind">{s.band.changes}</p>
              <h2><a href={href(lang, 'parish-life', 'news', a.slug)}><Text lang={lang} value={a.title} /></a></h2>
              <AutoNote lang={lang} values={[a.title, a.body]} />
              <Text lang={lang} value={a.body} rich label={false} />
            </section>
          ))}

            <Verified lang={lang} block={massSchedule} showDate>
              <h2>{s.massTimes.weekend}</h2>
              <MassBoard lang={lang} masses={weekend} days={[6, 0]} />
              {weekday.length > 0 && <><h2>{s.massTimes.weekday}</h2><MassBoard lang={lang} masses={weekday} /></>}
              {massSchedule.holyDays.length > 0 && (
                <p className={styles.holyDays}>
                  <strong>{s.massTimes.holyDays}</strong>
                  {massSchedule.holyDays.map((m) => <span key={m.time}>{formatClock(m.time, lang)} · {s.lang[m.language]}</span>)}
                </p>
              )}
            </Verified>
          {!hasConfession && weekday.length === 0 && <p className={"reading"}>{s.massTimes.notListed}</p>}
          </div>
          <img className={styles.photo} src="/images/mass-times.webp" width={992} height={1323}
            alt={lang === 'vi' ? 'Linh mục dang tay cầu nguyện tại bàn thờ trong Thánh lễ' : 'A priest prays with arms raised at the altar during Mass'} />
        </div>
      </div>
      <aside className={styles.band}>
        <div className="container">
          {visible(contact) && (
            <a href={mapsUrl()} rel="noopener noreferrer">
              <Icon name="pin" size={32} />
              <span>{s.welcome.directions}<small>{contact.street}, {contact.city}, {contact.region} {contact.postal}</small></span>
              <Icon name="arrow" size={24} />
            </a>
          )}
          <a href={href(lang, 'mass-times', 'livestream')}>
            <Icon name="play" size={32} />
            <span>{hasStreams ? s.news.watchOnline : s.sub.livestream}<small>{s.massTimes.online}</small></span>
            <Icon name="arrow" size={24} />
          </a>
        </div>
      </aside>
      <div className={`container ${styles.details}`}>
          {hasConfession && (
            <section>
              <h2>{s.massTimes.confession}</h2>
              <Verified lang={lang} block={confessionSchedule} showDate quiet>
                <dl className={styles.confession}>
                  {confessionSchedule.slots.map(({ days: [from, to], time, detail }) => (
                    <div key={`${from}-${time}`}>
                      <dt>{from === to ? s.days[from] : `${s.days[from]} ${s.massTimes.to} ${s.days[to]}`}</dt>
                      <dd>{time ? <time dateTime={time}>{formatClock(time, lang)}</time> : null}{detail[lang]}</dd>
                    </div>
                  ))}
                </dl>
              </Verified>
            </section>
          )}
          {visible(devotions) && devotions.items.length > 0 && (
            <section>
              <h2>{s.massTimes.devotions}</h2>
              <Verified lang={lang} block={devotions} showDate quiet>
                <ul className={styles.devotions}>
                  {devotions.items.map((d) => <li key={d.en}>{d[lang]}</li>)}
                </ul>
              </Verified>
            </section>
          )}
          {visible(massIntentions) && (
            <section>
              <h2>{s.massTimes.intentions}</h2>
              <p className="reading">{massIntentions.text[lang]}</p>
              <a className="more" href={href(lang, 'contact')}>{s.life.contactParish}</a>
            </section>
          )}
      </div>
    </>
  );
}
