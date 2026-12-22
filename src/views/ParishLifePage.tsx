/** Parish life: this week's events and news, the bulletin and the ways to take part, then recent photos. */
import ParishHero from './ParishHero';
import Icon from '../components/ui/Icon';
import BulletinCover from '../components/ui/BulletinCover';
import EventCard from '../components/ui/EventCard';
import AnnouncementCard from '../components/ui/AnnouncementCard';
import Text from '../components/ui/Text';
import { t, href, formatDate, type Lang } from '../lib/i18n';
import type { Announcement, ParishEvent, Bulletin, listAlbums } from '../lib/db';
import { parishPhoto } from '../lib/photos';
import { localize } from '../lib/domain/content';

import styles from './ParishLifePage.module.css';

type AlbumSummary = Awaited<ReturnType<typeof listAlbums>>[number];
interface Props { lang: Lang; recent: Announcement[]; upcoming: ParishEvent[]; bulletin: Bulletin | null; albums: AlbumSummary[] }

export default function ParishLifePage({ lang, recent, upcoming, bulletin, albums }: Props) {
  const s = t(lang);
  const communityPhoto = (id: number) => {
    const { src, alt } = parishPhoto(id, lang);
    return { src, alt };
  };
  const bulletinDate = bulletin ? formatDate(new Date(`${bulletin.date}T12:00:00Z`), lang, { dateStyle: 'long', timeZone: 'UTC' }) : null;
  return (
    <>
      <ParishHero label={s.life.label} title={s.nav.parishLife} intro={s.life.intro} frame="windows"
        image={[communityPhoto(3690), communityPhoto(3713), communityPhoto(3773)]}
        action={{ label: s.sub.newsEvents, href: href(lang, 'parish-life', 'news') }} />
      <div className="container page-body">
        <div className={styles.directory}>
          <section>
            <div className={styles.cover}><BulletinCover lang={lang} href={bulletin ? `/media/${bulletin.fileKey}` : undefined} date={bulletinDate ?? undefined} /></div>
            <h2><a href={href(lang, 'parish-life', 'bulletin')}>{s.sub.bulletin}<Icon name="arrow" size={24} /></a></h2>
            <p>{bulletinDate ? s.news.bulletinOf(bulletinDate) : s.bulletins.none}</p>
          </section>
          <section>
            <img {...parishPhoto(3727, lang)} className={styles.fans} loading="lazy" decoding="async" />
            <h2><a href={href(lang, 'parish-life', 'faith-formation')}>{s.sub.faithFormation}<Icon name="arrow" size={24} /></a></h2>
            <p>{lang === 'vi' ? 'Tìm hiểu cách chuẩn bị cho con rước lễ lần đầu hoặc lãnh nhận bí tích Thêm Sức.' : 'Find out how to prepare your child for First Communion or Confirmation.'}</p>
          </section>
          <section>
            <img {...parishPhoto(5988, lang)} loading="lazy" decoding="async" />
            <h2><a href={href(lang, 'parish-life', 'parish-groups')}>{s.sub.parishGroups}<Icon name="arrow" size={24} /></a></h2>
            <p>{lang === 'vi' ? 'Hát lễ, giúp đỡ người lân cận hoặc làm quen với các gia đình khác.' : 'Sing at Mass, help a neighbor, or meet other families in the parish.'}</p>
          </section>
        </div>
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
      <section className={styles.celebration} aria-labelledby="celebrate-h">
        <div className="container">
          <div className={styles.celebrationHead}>
            <h2 id="celebrate-h">{s.life.celebrateTitle}</h2>
            <a href={`${href(lang, 'our-parish', 'history')}#anniversary-2025`}>{s.life.seePhotos}<Icon name="arrow" size={22} /></a>
          </div>
          <div className={styles.strip}>{[5995, 5985, 5992, 5993].map((id) => <img key={id} {...parishPhoto(id, lang)} loading="lazy" decoding="async" />)}</div>
        </div>
      </section>
    </>
  );
}
