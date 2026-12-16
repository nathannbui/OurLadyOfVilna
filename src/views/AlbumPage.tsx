/** One photo album (US-16). The grid and full-screen viewer are an island, passed in as `photos`. */
import type { ReactNode } from 'react';
import PageHead from '../components/ui/PageHead';
import AutoNote from '../components/ui/AutoNote';
import { t, type Lang } from '../lib/i18n';
import type { Album } from '../lib/db';
import { localize } from '../lib/domain/content';

export default function AlbumPage({ lang, album, photos }: { lang: Lang; album: Album; photos?: ReactNode }) {
  const s = t(lang);
  const title = localize(album.title, lang);
  return (
    <>
      <PageHead lang={lang} title={title.text} titleLang={title.untranslated ? title.lang : undefined} parent={{ label: s.gallery.title, path: ['parish-life', 'gallery'] }} />
      <div className="container page-body">
        {title.untranslated && <p className="badge badge--warn">{s.untranslated}</p>}
        <AutoNote lang={lang} values={[album.title]} />
        {photos}
      </div>
    </>
  );
}
