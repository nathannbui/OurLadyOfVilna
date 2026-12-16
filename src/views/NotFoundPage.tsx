import PageHead from '../components/ui/PageHead';
import { t, href, type Lang } from '../lib/i18n';

export default function NotFoundPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.notFound.title} lede={s.notFound.text} />
      <div className="container page-body"><p><a className="button" href={href(lang)}>{s.notFound.home}</a></p></div>
    </>
  );
}
