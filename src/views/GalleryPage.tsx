/** Photo albums (US-16), newest first. */
import PageHead from '../components/ui/PageHead';
import AutoNote from '../components/ui/AutoNote';
import Text from '../components/ui/Text';
import { t, href, formatDate, type Lang } from '../lib/i18n';
import type { listAlbums } from '../lib/db';
import { localize } from '../lib/domain/content';
import styles from './GalleryPage.module.css';

type AlbumSummary = Awaited<ReturnType<typeof listAlbums>>[number];

export default function GalleryPage({ lang, albums }: { lang: Lang; albums: AlbumSummary[] }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.gallery.title} parent={{ label: s.nav.parishLife, path: ['parish-life'] }} />
      <div className="container page-body">
        {albums.length ? (
          <ul className={styles.albums}>
            {albums.map((a) => (
              <li key={a.id}>
                <a href={href(lang, 'parish-life', 'gallery', a.slug)}>
                  {a.cover && <img src={`/media/${a.cover.thumbKey}`} alt={localize(a.cover.alt, lang).text} width={a.cover.width} height={a.cover.height} loading="lazy" />}
                  <Text lang={lang} value={a.title} as="h2" className={styles.title} />
                </a>
                <p className={styles.meta}>{formatDate(new Date(`${a.albumDate}T12:00:00Z`), lang, { dateStyle: 'long', timeZone: 'UTC' })}<br />{a.count} {s.gallery.photos}</p>
                <AutoNote lang={lang} values={[a.title]} variant="tag" />
              </li>
            ))}
          </ul>
        ) : <p className="muted">{s.gallery.none}</p>}
      </div>
    </>
  );
}
