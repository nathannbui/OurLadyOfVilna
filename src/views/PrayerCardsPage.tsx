/** The prayer cards page. The fan itself is an island, passed in from the Astro page as `fan`. */
import type { ReactNode } from 'react';
import PageHead from '../components/ui/PageHead';
import { t, type Lang } from '../lib/i18n';

export default function PrayerCardsPage({ lang, fan }: { lang: Lang; fan?: ReactNode }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.prayer.title} />
      <div className="container page-body">{fan}</div>
    </>
  );
}
