/** Parish groups and ministries. */
import PageHead from '../components/ui/PageHead';
import Verified from '../components/ui/Verified';
import ActionBand from '../components/ui/ActionBand';
import { t, type Lang } from '../lib/i18n';
import { ministries, visible } from '../content/parish';
import { pagePhoto, parishPhoto } from '../lib/photos';
import { callAction, emailAction } from '../lib/actions';
import styles from './ParishGroupsPage.module.css';

export default function ParishGroupsPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  const groups = visible(ministries) && ministries.groups.length > 0;
  return (
    <>
      <PageHead lang={lang} title={s.sub.parishGroups} lede={s.life.groupsText} parent={{ label: s.nav.parishLife, path: ['parish-life'] }} photo={pagePhoto('garden', lang)} />
      {groups && (
        <div className="container page-body">
          <Verified lang={lang} block={ministries} showDate quiet>
            {ministries.groups.map((g) => (
              <section className="block" key={g.name.en}>
                <h2>{g.name[lang]}</h2>
                <p className="reading">{g.description[lang]}</p>
                <p className="small muted">{s.groups.contactPerson}: {g.contact[lang]}</p>
              </section>
            ))}
          </Verified>
        </div>
      )}
      <div className={`container ${styles.photos}`}>
        {[5988, 3690, 3687].map((id) => {
          const photo = parishPhoto(id, lang);
          return <figure className="photo" key={id}><img {...photo} alt="" loading="lazy" decoding="async" /><figcaption>{photo.alt}</figcaption></figure>;
        })}
      </div>
      <ActionBand actions={[...callAction(lang), ...emailAction(lang)]} label={s.contact.office} />
    </>
  );
}
