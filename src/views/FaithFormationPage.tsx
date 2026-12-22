/** Religious education and the sacraments. */
import PageHead from '../components/ui/PageHead';
import Icon from '../components/ui/Icon';
import Verified from '../components/ui/Verified';
import ActionBand from '../components/ui/ActionBand';
import { t, href, type Lang } from '../lib/i18n';
import { religiousEducation as re, sacraments, visible } from '../content/parish';
import { pagePhoto } from '../lib/photos';
import { callAction, emailAction } from '../lib/actions';
import styles from './FaithFormationPage.module.css';

export default function FaithFormationPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  const sacramentPages = sacraments.filter(visible); // FR-21
  return (
    <>
      <PageHead lang={lang} title={s.sub.faithFormation} lede={s.life.faithText} parent={{ label: s.nav.parishLife, path: ['parish-life'] }} photo={pagePhoto('entrance', lang)} />
      <div className={`container page-body ${styles.body}`}>
          {visible(re) && (re.schedule || re.ages || re.fees) && (
            <Verified lang={lang} block={re} showDate quiet>
              {re.schedule && <section className="block"><h2>{s.re.schedule}</h2><p>{re.schedule[lang]}</p></section>}
              {re.ages && <section className="block"><h2>{s.re.ages}</h2><p>{re.ages[lang]}</p></section>}
              {re.fees && <section className="block"><h2>{s.re.fees}</h2><p>{re.fees[lang]}</p></section>}
            </Verified>
          )}
          {/* FR-81, FR-82, BR-02: a printable PDF only. No form, upload or email-to-submit here, ever. */}
          <section className="block">
            <h2>{s.re.register}</h2>
            <p className="reading">{re.register[lang]}</p>
            <p className="small muted">{s.re.paperOnly}</p>
            {re.formPdf && <a className="button" href={re.formPdf} download>{s.re.form}</a>}
          </section>
          {sacramentPages.length > 0 && (
            <section className="block">
              <h2>{s.sub.sacraments}</h2>
              <ul className={styles.links}>{sacramentPages.map((x) => <li key={x.slug}><a href={href(lang, 'parish-life', 'faith-formation', x.slug)}>{x.title[lang]}<Icon name="arrow" size={22} /></a></li>)}</ul>
            </section>
          )}
      </div>
      <ActionBand actions={[...callAction(lang), ...emailAction(lang)]} label={s.contact.office} />
    </>
  );
}
