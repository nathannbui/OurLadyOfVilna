/** One sacrament (FR-21): what is needed, the steps, and who to contact. */
import PageHead from '../components/ui/PageHead';
import Verified from '../components/ui/Verified';
import OfficeNote from '../components/ui/OfficeNote';
import { t, type Lang } from '../lib/i18n';
import type { sacraments } from '../content/parish';

type Sacrament = (typeof sacraments)[number];

export default function SacramentPage({ lang, x }: { lang: Lang; x: Sacrament }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={x.title[lang]} lede={x.intro[lang]} parent={{ label: s.sub.faithFormation, path: ['parish-life', 'faith-formation'] }} />
      <div className="container page-body split">
        <div>
          <Verified lang={lang} block={x} showDate>
            <section className="block"><h2>{s.sacraments.requirements}</h2><ul className="reading">{x.requirements[lang].map((r) => <li key={r}>{r}</li>)}</ul></section>
            <section className="block"><h2>{s.sacraments.steps}</h2><ol className="reading">{x.steps[lang].map((r) => <li key={r}>{r}</li>)}</ol></section>
            <section className="block"><h2>{s.sacraments.contact}</h2><p className="reading">{x.contact[lang]}</p></section>
          </Verified>
        </div>
        <aside className="side"><OfficeNote lang={lang} /></aside>
      </div>
    </>
  );
}
