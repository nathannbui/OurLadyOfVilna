import AnnouncementCard from '../components/ui/AnnouncementCard';
import AutoNote from '../components/ui/AutoNote';
import EventCard from '../components/ui/EventCard';
import Icon from '../components/ui/Icon';
import { history, links, visible } from '../content/parish';
import { announcementDate, type Announcement, type Bulletin, type ParishEvent } from '../lib/db';
import { localize } from '../lib/domain/content';
import { formatDate, formatTime, href, t, type Lang } from '../lib/i18n';
import { excerpt } from '../lib/markup';
import styles from './HomeNews.module.css';

interface Props {
  lang: Lang;
  featured: Announcement[];
  upcoming: ParishEvent[];
  bulletin: Bulletin | null;
  hasStreams: boolean;
}

/** "Christmas Concert 2026 – A Night of Sacred Music" → title and subtitle, so a line never starts with a dash. */
function splitTitle(text: string): [string, string | null] {
  const m = /^(.+?)\s+[–—-]\s+(.+)$/.exec(text.trim());
  return m ? [m[1]!, m[2]!] : [text, null];
}

function Lead({ lang, item }: { lang: Lang; item: Announcement | ParishEvent | undefined }) {
  const vi = lang === 'vi';
  const s = t(lang);
  const event = item && 'startsAt' in item ? item : undefined;
  const notice = item && !('startsAt' in item) ? item : undefined;
  if (!item && !visible(history)) return null;

  const photo = item?.imageKey
    ? { src: `/media/${item.imageKey}`, alt: localize(item.imageAlt, lang).text }
    : { src: '/images/parish-mass.webp', alt: vi ? 'Cộng đoàn tham dự Thánh lễ' : 'Parishioners gathered for Mass' };
  const title = item ? localize(item.title, lang) : { text: vi ? 'Giáo xứ Đức Mẹ Vilna mừng 100 năm thành lập' : 'Our Lady of Vilna celebrates 100 years', lang, untranslated: false };
  const [main, sub] = splitTitle(title.text);
  const body = item && 'body' in item ? localize(item.body, lang) : undefined;
  const url = item ? href(lang, 'parish-life', event ? 'events' : 'news', item.slug) : links.centennialStory;
  const tag = !item ? (vi ? 'Tư liệu giáo xứ' : 'From the archives')
    : event ? (vi ? 'Sinh hoạt sắp tới' : 'Upcoming event')
    : notice?.kind === 'schedule_change' ? s.news.scheduleChange : s.news.announcements;
  const posted = notice ? announcementDate(notice) : null;

  return (
    <article className={styles.lead}>
      <img {...photo} loading="lazy" decoding="async" />
      <div className={styles.body}>
        <div className={styles.top}>
          {event && (
            <time className={styles.cal} dateTime={event.startsAt.toISOString()}>
              <span>{formatDate(event.startsAt, lang, { month: 'short' })}</span>
              <b>{formatDate(event.startsAt, lang, { day: 'numeric' })}</b>
              <span>{formatDate(event.startsAt, lang, { weekday: 'short' })}</span>
            </time>
          )}
          <div>
            <p className={styles.tag}>{tag}</p>
            <h3 id="lead-title" lang={title.untranslated ? title.lang : undefined}>
              {main}{sub && <span className={styles.sub}>{sub}</span>}
            </h3>
          </div>
        </div>
        {event ? (
          <ul className={styles.facts}>
            <li><Icon name="clock" size={20} />{formatDate(event.startsAt, lang, { weekday: 'long', month: 'long', day: 'numeric' })}, {formatTime(event.startsAt, lang)}</li>
            {event.location && <li><Icon name="pin" size={20} />{event.location}</li>}
          </ul>
        ) : (
          <>
            {posted && <p className={styles.posted}><time dateTime={posted.toISOString()}>{formatDate(posted, lang, { dateStyle: 'long' })}</time></p>}
            {body && <p className={styles.excerpt} lang={body.lang}>{excerpt(body.text, 190)}</p>}
            {!item && <p className={styles.excerpt}>{vi
              ? 'Cộng đoàn Việt Nam và con cháu các gia đình Litva sáng lập giáo xứ cùng nhau dự Thánh lễ kỷ niệm trên đường Sterling.'
              : 'The Vietnamese community and descendants of the parish’s Lithuanian founders gathered for a centennial Mass on Sterling Street.'}</p>}
          </>
        )}
        {item && <AutoNote lang={lang} values={[item.title, 'body' in item ? item.body : item.description]} variant="tag" />}
        <a className={`button ${styles.read}`} href={url} id="lead-link" aria-labelledby="lead-link lead-title">
          {!item ? (vi ? 'Đọc trên The Catholic Free Press' : 'Read in The Catholic Free Press')
            : event ? (vi ? 'Chi tiết sinh hoạt' : 'Event details') : (vi ? 'Đọc thông báo' : 'Read announcement')}
          <Icon name={item ? 'arrow' : 'external'} size={18} />
        </a>
      </div>
    </article>
  );
}

export default function HomeNews({ lang, featured, upcoming, bulletin, hasStreams }: Props) {
  const s = t(lang);
  const lead = featured[0] ?? upcoming[0];
  const announcements = featured.slice(1);
  const events = featured.length ? upcoming : upcoming.slice(1);
  const date = bulletin && formatDate(new Date(`${bulletin.date}T12:00:00Z`), lang, { dateStyle: 'long', timeZone: 'UTC' });

  return (
    <section className={`container ${styles.news}`} aria-labelledby="week-h">
      <h2 id="week-h">{s.news.title}</h2>
      <div className={styles.content}>
        <Lead lang={lang} item={lead} />
        {(announcements.length > 0 || events.length > 0) && (
          <div className={styles.lists}>
            {announcements.length > 0 && <section>
              <h3>{s.news.announcements}</h3>
              <ul className="entries">{announcements.map(item => <li key={item.id}><AnnouncementCard lang={lang} item={item} /></li>)}</ul>
            </section>}
            {events.length > 0 && <section>
              <h3>{s.news.upcoming}</h3>
              <ul className="entries">{events.map(event => <li key={event.id}><EventCard lang={lang} event={event} /></li>)}</ul>
            </section>}
          </div>
        )}
        {(bulletin || hasStreams) && <div className={styles.resources}>
          {bulletin && date && <>
            <a href={`/media/${bulletin.fileKey}`} type="application/pdf">{s.news.bulletinOf(date)} (PDF)</a>
            <a href={href(lang, 'parish-life', 'bulletin')}>{s.news.earlier}</a>
          </>}
          {hasStreams && <a href={href(lang, 'mass-times', 'livestream')}><Icon name="play" size={18} />{s.news.watchOnline}</a>}
        </div>}
      </div>
      <a className={styles.all} href={href(lang, 'parish-life', 'news')}>{s.news.allNews}<Icon name="arrow" size={22} /></a>
    </section>
  );
}
