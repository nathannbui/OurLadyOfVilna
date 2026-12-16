/** Parish life: this week's events and news, the bulletin and the ways to take part, then recent photos. */
import { pagePhoto } from '../lib/photos';
import ParishHero from './ParishHero';
import Icon from '../components/ui/Icon';
import EventCard from '../components/ui/EventCard';
import AnnouncementCard from '../components/ui/AnnouncementCard';
import Text from '../components/ui/Text';
import { t, href, formatDate, type Lang } from '../lib/i18n';
import type { Announcement, ParishEvent, Bulletin, listAlbums } from '../lib/db';
import { localize } from '../lib/domain/content';

import styles from './ParishLifePage.module.css';

type AlbumSummary = Awaited<ReturnType<typeof listAlbums>>[number];
interface Props { lang: Lang; recent: Announcement[]; upcoming: ParishEvent[]; bulletin: Bulletin | null; albums: AlbumSummary[] }

export default function ParishLifePage({ lang, recent, upcoming, bulletin, albums }: Props) {
  const s = t(lang);
  const bulletinDate = bulletin ? formatDate(new Date(`${bulletin.date}T12:00:00Z`), lang, { dateStyle: 'long', timeZone: 'UTC' }) : null;
  return (
    <>
      <ParishHero label={s.life.label} title={s.nav.parishLife} intro={s.life.intro} frame="windows"
        image={[
          { src: '/images/parish-wedding.webp', alt: lang === 'vi' ? 'Đôi tân hôn trong nhà thờ' : 'Newlyweds in the church aisle' },
          { src: '/images/parish-mass.webp', alt: lang === 'vi' ? 'Cộng đoàn tham dự Thánh lễ' : 'The congregation gathered for Mass' },
          pagePhoto('garden', lang),
        ]}
        action={{ label: s.sub.newsEvents, href: href(lang, 'parish-life', 'news') }} />
      <div className="container page-body">
        <div className={styles.directory}>
          <section>
            <Icon name="bell" size={36} />
            <h2><a href={href(lang, 'parish-life', 'bulletin')}>{s.sub.bulletin}</a></h2>
            {bulletin && bulletinDate
              ? <a className="more" href={`/media/${bulletin.fileKey}`} type="application/pdf">{s.news.bulletinOf(bulletinDate)} (PDF)</a>
              : <p>{s.bulletins.none}</p>}
          </section>
          <section>
            <Icon name="cross" size={36} />
            <h2><a href={href(lang, 'parish-life', 'faith-formation')}>{s.sub.faithFormation}</a></h2>
            <p>{lang === 'vi' ? 'Tìm hiểu cách chuẩn bị cho con rước lễ lần đầu hoặc lãnh nhận bí tích Thêm Sức.' : 'Find out how to prepare your child for First Communion or Confirmation.'}</p>
          </section>
          <section>
            <Icon name="facade" size={36} />
            <h2><a href={href(lang, 'parish-life', 'parish-groups')}>{s.sub.parishGroups}</a></h2>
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
        <section className={styles.wedding}>
          <img src="/images/parish-wedding.webp" width={800} height={1200} loading="lazy"
            alt={lang === 'vi' ? 'Cô dâu và chú rể ôm nhau trước bàn thờ' : 'Newlyweds embrace in the aisle before the altar'} />
          <div>
            <h2>{lang === 'vi' ? 'Bí tích Hôn Phối' : 'Marriage at Our Lady of Vilna'}</h2>
            <p className="lede">{lang === 'vi'
              ? 'Nếu quý vị dự định cử hành lễ cưới tại giáo xứ, xin liên hệ văn phòng để tìm hiểu về việc chuẩn bị hôn nhân.'
              : 'Planning a wedding here? Our parish office can help you take the first steps toward marriage in the Church.'}</p>
            <a className="more" href={href(lang, 'contact')}>{s.life.contactParish}</a>
          </div>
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
    </>
  );
}
