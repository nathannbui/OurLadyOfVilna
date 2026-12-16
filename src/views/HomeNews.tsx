import AnnouncementCard from '../components/ui/AnnouncementCard';
import AutoNote from '../components/ui/AutoNote';
import EventCard from '../components/ui/EventCard';
import Icon from '../components/ui/Icon';
import Text from '../components/ui/Text';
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

function Lead({ lang, item }: { lang: Lang; item: Announcement | ParishEvent | undefined }) {
  const s = t(lang);
  const vi = lang === 'vi';
  const event = item && 'startsAt' in item ? item : undefined;
  const photo = event?.imageKey
    ? { src: `/media/${event.imageKey}`, alt: localize(event.imageAlt, lang).text }
    : { src: '/images/parish-mass.webp', alt: vi ? 'Cộng đoàn tham dự Thánh lễ' : 'Parishioners gathered for Mass' };

  if (!item && !visible(history)) return null;
  const date = item && ('startsAt' in item ? item.startsAt : announcementDate(item));
  const body = item && 'body' in item ? localize(item.body, lang) : undefined;
  const url = item ? href(lang, 'parish-life', event ? 'events' : 'news', item.slug) : links.centennialStory;
  const category = !item ? (vi ? 'Tư liệu giáo xứ' : 'From the archives')
    : 'startsAt' in item ? (vi ? 'Sắp diễn ra' : 'Coming up')
    : item.kind === 'schedule_change' ? s.news.scheduleChange : s.news.announcements;

  return (
    <article className={styles.lead}>
      <img {...photo} loading="lazy" decoding="async" />
      <div>
        <p className={styles.kicker}>
          <span>{category}</span>
          {date ? <time dateTime={date.toISOString()}>{formatDate(date, lang, { dateStyle: 'medium' })}</time>
            : <time dateTime="2025-10">{vi ? 'Tháng 10 năm 2025' : 'October 2025'}</time>}
        </p>
        <h3 id="lead-title">{item ? <Text lang={lang} value={item.title} />
          : vi ? 'Giáo xứ Đức Mẹ Vilna mừng 100 năm thành lập' : 'Our Lady of Vilna celebrates 100 years'}</h3>
        {body && <p lang={body.lang}>{excerpt(body.text, 190)}</p>}
        {event && <p>{formatDate(event.startsAt, lang, { weekday: 'long' })}, {formatTime(event.startsAt, lang)}{event.location && ` · ${event.location}`}</p>}
        {item && <AutoNote lang={lang} values={[item.title, 'body' in item ? item.body : item.description]} variant="tag" />}
        {!item && <p>{vi
          ? 'Cộng đoàn Việt Nam và con cháu các gia đình Litva sáng lập giáo xứ cùng nhau dự Thánh lễ kỷ niệm trên đường Sterling.'
          : 'The Vietnamese community and descendants of the parish’s Lithuanian founders gathered for a centennial Mass on Sterling Street.'}</p>}
        <a className={styles.read} href={url} id="lead-link" aria-labelledby="lead-link lead-title">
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
