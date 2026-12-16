/** Parish groups and ministries. */
import PageHead from '../components/ui/PageHead';
import Verified from '../components/ui/Verified';
import OfficeNote from '../components/ui/OfficeNote';
import { t, type Lang } from '../lib/i18n';
import { ministries, visible } from '../content/parish';
import { pagePhoto } from '../lib/photos';

export default function ParishGroupsPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  return (
    <>
      <PageHead lang={lang} title={s.sub.parishGroups} lede={s.life.groupsText} parent={{ label: s.nav.parishLife, path: ['parish-life'] }} photo={pagePhoto('garden', lang)} />
      <div className="container page-body split">
        <div>
          {visible(ministries) && ministries.groups.length > 0 && (
            <Verified lang={lang} block={ministries} showDate quiet>
              {ministries.groups.map((g) => (
                <section className="block" key={g.name.en}>
                  <h2>{g.name[lang]}</h2>
                  <p className="reading">{g.description[lang]}</p>
                  <p className="small muted">{s.groups.contactPerson}: {g.contact[lang]}</p>
                </section>
              ))}
            </Verified>
          )}
        </div>
        <aside className="side"><OfficeNote lang={lang} /></aside>
      </div>
    </>
  );
}
