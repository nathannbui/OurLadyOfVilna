/** Parish life: this week's events and news, the bulletin and the ways to take part, then recent photos. */
import PageHead from '../components/ui/PageHead';
import EventCard from '../components/ui/EventCard';
import AnnouncementCard from '../components/ui/AnnouncementCard';
import Text from '../components/ui/Text';
import { t, href, formatDate, type Lang } from '../lib/i18n';
import type { Announcement, ParishEvent, Bulletin, listAlbums } from '../lib/db';
import { localize } from '../lib/domain/content';
import { pagePhoto } from '../lib/photos';
import { cx } from '../lib/cx';
import styles from './ParishLifePage.module.css';

type AlbumSummary = Awaited<ReturnType<typeof listAlbums>>[number];
interface Props { lang: Lang; recent: Announcement[]; upcoming: ParishEvent[]; bulletin: Bulletin | null; albums: AlbumSummary[] }

export default function ParishLifePage({ lang, recent, upcoming, bulletin, albums }: Props) {
  const s = t(lang);
  const bulletinDate = bulletin ? formatDate(new Date(`${bulletin.date}T12:00:00Z`), lang, { dateStyle: 'long', timeZone: 'UTC' }) : null;
  return (
    <>
      <PageHead lang={lang} title={s.nav.parishLife} lede={s.life.intro} photo={pagePhoto('lionDance', lang)} />
      <div className="container page-body">
        <div className="split">
          <section aria-labelledby="week-h">
            <h2 id="week-h" className={styles.sectionHead}>{s.news.thisWeek}</h2>
            {(recent.length || upcoming.length)
              ? <ul className="entries">
                  {upcoming.map((e) => <li key={`e${e.id}`}><EventCard lang={lang} event={e} /></li>)}
                  {recent.map((a) => <li key={`a${a.id}`}><AnnouncementCard lang={lang} item={a} /></li>)}
                </ul>
              : <p className="muted">{s.news.nothingYet}</p>}
            <p><a className="more" href={href(lang, 'parish-life', 'news')}>{s.news.allNews}</a></p>
          </section>
          <aside className={cx('side', styles.side)}>
            <section>
              <h2><a href={href(lang, 'parish-life', 'bulletin')}>{s.sub.bulletin}</a></h2>
              {bulletin && bulletinDate
                ? <p><a className="more" href={`/media/${bulletin.fileKey}`} type="application/pdf">{s.news.bulletinOf(bulletinDate)}<span className="visually-hidden"> (PDF)</span></a></p>
                : <p className="small muted">{s.bulletins.none}</p>}
            </section>
            <section>
              <h2><a href={href(lang, 'parish-life', 'faith-formation')}>{s.life.faithTitle}</a></h2>
              <p className="small">{s.life.faithText}</p>
            </section>
            <section>
              <h2><a href={href(lang, 'parish-life', 'parish-groups')}>{s.life.groupsTitle}</a></h2>
              <p className="small">{s.life.groupsText}</p>
            </section>
          </aside>
        </div>
        {albums.length > 0 && (
          <section className={styles.photos} aria-labelledby="photos-h">
            <h2 id="photos-h" className={styles.sectionHead}><a href={href(lang, 'parish-life', 'gallery')}>{s.gallery.title}</a></h2>
            <ul className={styles.albums}>
              {albums.slice(0, 3).map((a) => (
                <li key={a.id}>
                  <a href={href(lang, 'parish-life', 'gallery', a.slug)}>
                    {a.cover && <img src={`/media/${a.cover.thumbKey}`} alt={localize(a.cover.alt, lang).text} width={a.cover.width} height={a.cover.height} loading="lazy" />}
                    <Text lang={lang} value={a.title} as="h3" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
