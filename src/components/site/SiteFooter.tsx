import Icon from '../ui/Icon';
import { t, href, formatClock, otherLang, type Lang } from '../../lib/i18n';
import { contact, massSchedule, visible, mapsUrl, links } from '../../content/parish';

export default function SiteFooter({ lang }: { lang: Lang }) {
  const s = t(lang);
  const other = otherLang(lang);
  const showContact = visible(contact);
  const weekend = [6, 0].map((day) => ({ day, times: massSchedule.masses.filter((m) => m.weekday === day).map((m) => m.time).sort() }));

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__names">
          <Icon name="facade" size={56} className="site-footer__mark" />
          <p className="site-footer__name">{s.parishName}</p>
          <p className="site-footer__alt" lang={other}>{s.parishNameAlt}</p>
          <p className="site-footer__community">{s.communityName}</p>
        </div>
        {showContact && (
          <div>
            <h2 className="site-footer__head">{s.footer.visit}</h2>
            <address className="site-footer__address">
              {contact.street}<br />{contact.city}, {contact.region} {contact.postal}<br />
              {contact.phone && <><a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a><br /></>}
              <a href={mapsUrl()} rel="noopener noreferrer">{s.welcome.directions}</a>
            </address>
          </div>
        )}
        {visible(massSchedule) && (
          <div>
            <h2 className="site-footer__head">{s.massTimes.weekend}</h2>
            <dl className="site-footer__mass">
              {weekend.map(({ day, times }) => <div key={day}><dt>{s.days[day]}</dt><dd>{times.map((time) => <span key={time}>{formatClock(time, lang)}</span>)}</dd></div>)}
            </dl>
            <p><a href={href(lang, 'mass-times')}>{s.nav.massTimes}</a></p>
          </div>
        )}
        <div>
          <h2 className="site-footer__head">{s.nav.ourParish}</h2>
          <ul className="site-footer__links">
            <li><a href={href(lang, 'our-parish', 'history')}>{s.sub.history}</a></li>
            <li><a href={href(lang, 'parish-life', 'news')}>{s.sub.newsEvents}</a></li>
            <li><a href={href(lang, 'contact')}>{s.nav.contact}</a></li>
            <li><a href={links.parishDirectory} rel="noopener noreferrer">{s.footer.office}</a></li>
            <li><a href={links.diocese} rel="noopener noreferrer">{s.footer.diocese}</a></li>
          </ul>
        </div>
      </div>
      <div className="container site-footer__small">
        <p>{s.footer.privacy}</p>
        <p><a className="site-footer__staff" href="/admin/" rel="nofollow">{s.footer.staff}</a></p>
      </div>
    </footer>
  );
}
