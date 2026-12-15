import { Link } from 'react-router-dom';
import { Clock, Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';
import { WhatsAppIcon } from './Icons';
import { useSettings } from '../context/SettingsContext';
import { CATEGORIES } from '../lib/constants';
import { telLink, waLink, whatsappGeneralMessage } from '../lib/format';

export default function Footer() {
  const { settings } = useSettings();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Link to="/">
            <Logo light />
          </Link>
          <p className="footer__tagline">
            Considered fabric and ready-to-wear for men and women. Chosen by hand,
            priced with honesty, finished with care.
          </p>
          <div className="footer__socials">
            {settings.instagram && (
              <a
                href={settings.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={17} strokeWidth={1.4} />
              </a>
            )}
            {settings.facebook && (
              <a href={settings.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                <Facebook size={17} strokeWidth={1.4} />
              </a>
            )}
            <a
              href={waLink(settings.whatsapp, whatsappGeneralMessage(settings))}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={17} />
            </a>
            <a href={`mailto:${settings.email}`} aria-label="Email">
              <Mail size={17} strokeWidth={1.4} />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/collections">The Collections</Link>
          <Link to="/#story">The House</Link>
          <Link to="/reviews">Client Reviews</Link>
          <Link to="/#contact">Contact</Link>
        </div>

        <div className="footer__col">
          <h3>Collections</h3>
          {CATEGORIES.map((category) => (
            <Link key={category.id} to={`/collections/${category.id}`}>
              {category.label}
            </Link>
          ))}
        </div>

        <div className="footer__col footer__col--visit">
          <h3>Visit the atelier</h3>
          <p>
            <MapPin size={14} strokeWidth={1.4} />
            <span>{settings.address}</span>
          </p>
          <p>
            <Clock size={14} strokeWidth={1.4} />
            <span>{settings.hours}</span>
          </p>
          <p>
            <Phone size={14} strokeWidth={1.4} />
            <a href={telLink(settings.phone)}>{settings.phone}</a>
          </p>
          <p>
            <Mail size={14} strokeWidth={1.4} />
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>
          {settings.mapUrl && (
            <a
              className="text-link footer__map"
              href={settings.mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open in maps
            </a>
          )}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {settings.storeName}. All rights reserved to Amit Sharma.
        </p>
        <p className="footer__credit">
          <span>Fabric · Craft · Lahore</span>
          <Link to="/admin/login" className="footer__admin">
            Admin
          </Link>
        </p>
      </div>
    </footer>
  );
}
