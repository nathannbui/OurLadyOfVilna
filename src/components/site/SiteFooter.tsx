import Icon from '../ui/Icon';
import { t, otherLang, type Lang } from '../../lib/i18n';
import { contact, visible, mapsUrl, links } from '../../content/parish';

export default function SiteFooter({ lang }: { lang: Lang }) {
  const s = t(lang);
  const other = otherLang(lang);
  const showContact = visible(contact);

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
          <address className="site-footer__address">
            {contact.street}<br />{contact.city}, {contact.region} {contact.postal}<br />
            {contact.phone && <><a href={`tel:${contact.phone}`}>{contact.phoneDisplay}</a><br /></>}
            <a href={mapsUrl()} rel="noopener noreferrer">{s.welcome.directions}</a>
          </address>
        )}
        <ul className="site-footer__links">
          <li><a href={links.parishDirectory} rel="noopener noreferrer">{s.footer.office}</a></li>
          <li><a href={links.diocese} rel="noopener noreferrer">{s.footer.diocese}</a></li>
        </ul>
      </div>
      <div className="container site-footer__small">
        <p>{s.footer.privacy}</p>
        <p><a className="site-footer__staff" href="/admin/" rel="nofollow">{s.footer.staff}</a></p>
      </div>
    </footer>
  );
}
