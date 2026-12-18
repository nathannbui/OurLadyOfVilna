/** Contact: Mass at the altar, the address, the office, and a way to Mass times. */
import PageHead from '../components/ui/PageHead';
import Verified from '../components/ui/Verified';
import { t, href, type Lang } from '../lib/i18n';
import { contact, clergy, visible, mapsUrl, links } from '../content/parish';
import { cx } from '../lib/cx';
import styles from './ContactPage.module.css';

export default function ContactPage({ lang }: { lang: Lang }) {
  const s = t(lang);
  const office = contact.verified && (contact.phone || contact.email || contact.officeHours);
  return (
    <>
      <PageHead lang={lang} title={s.contact.title} lede={s.contact.lede} />
      <div className="container page-body">
        <figure className={cx('photo', styles.street)}>
          <img src="/images/contact-altar.webp" alt={s.contact.altarAlt} width={1600} height={1067} loading="eager" decoding="async" />
          <figcaption>{s.contact.altarCaption}</figcaption>
        </figure>
        <div className={styles.facts}>
          <section>
            <h2>{s.contact.visit}</h2>
            <Verified lang={lang} block={contact} showDate>
              <address className={styles.address}>{contact.street}<br />{contact.city}, {contact.region} {contact.postal}</address>
              {contact.rectory && <p className={styles.rectory}><span className="label">{s.contact.rectory}</span> {contact.rectory}</p>}
              <p><a className="button" href={mapsUrl()} rel="noopener noreferrer">{s.contact.directions}</a></p>
            </Verified>
          </section>
          <section>
            <h2>{s.contact.office}</h2>
            {office ? (
              <dl>
                {contact.phone && <div><dt className="label">{s.contact.phone}</dt><dd><a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a></dd></div>}
                {contact.fax && <div><dt className="label">{s.contact.fax}</dt><dd>{contact.fax}</dd></div>}
                {contact.email && <div><dt className="label">{s.contact.email}</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>}
                {contact.officeHours && <div><dt className="label">{s.contact.hours}</dt><dd>{contact.officeHours[lang]}</dd></div>}
                {contact.facebookUrl && <div><dt className="label">{s.contact.facebook}</dt><dd><a href={contact.facebookUrl} rel="noopener noreferrer">Facebook</a></dd></div>}
              </dl>
            ) : (
              <>
                <p className="reading">{s.contact.officeText}</p>
                <p><a className="more" href={links.parishDirectory} rel="noopener noreferrer">{s.contact.directory}</a></p>
              </>
            )}
          </section>
          {visible(clergy) && clergy.people.length > 0 && (
            <section>
              <h2>{s.contact.clergy}</h2>
              <Verified lang={lang} block={clergy} quiet>
                <dl>
                  {clergy.people.map((p) => <div key={p.name}><dt className="label">{p.role[lang]}</dt><dd className={styles.person}>{p.name}</dd></div>)}
                </dl>
              </Verified>
            </section>
          )}
          <section>
            <h2>{s.nav.massTimes}</h2>
            <p className="reading">{s.massTimes.lede}</p>
            <p><a className="more" href={href(lang, 'mass-times')}>{s.massTimes.title}</a></p>
          </section>
        </div>
      </div>
    </>
  );
}
