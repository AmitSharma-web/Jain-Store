import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, ShoppingBag, X } from 'lucide-react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import BagDrawer from './BagDrawer';
import { WhatsAppIcon } from './Icons';
import { useSettings } from '../context/SettingsContext';
import { useBag } from '../context/BagContext';
import { waLink, whatsappGeneralMessage } from '../lib/format';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/collections', label: 'Collections' },
  { to: '/#story', label: 'The House' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/#contact', label: 'Contact' },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [announcement, setAnnouncement] = useState(true);
  const { pathname, hash } = useLocation();
  const { settings } = useSettings();
  const { bagCount, setBagOpen } = useBag();
  const isHome = pathname === '/';
  const overHero = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname, hash]);

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.__lenis?.start();
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('mb-announcement-dismissed') === '1') setAnnouncement(false);
    } catch {
      /* ignore */
    }
  }, []);

  const dismissAnnouncement = () => {
    setAnnouncement(false);
    try {
      sessionStorage.setItem('mb-announcement-dismissed', '1');
    } catch {
      /* ignore */
    }
  };

  const handleNavClick = (event, to) => {
    setOpen(false);
    if (!to.includes('#')) return;
    const targetId = to.split('#')[1];
    if (pathname === '/') {
      event.preventDefault();
      window.history.replaceState(null, '', `/#${targetId}`);
      const target = document.getElementById(targetId);
      if (target) {
        if (window.__lenis) {
          window.__lenis.start();
          window.__lenis.scrollTo(target, { offset: -88 });
        } else {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  };

  return (
    <header className={`site-head ${scrolled ? 'is-scrolled' : ''}`}>
      {announcement && settings.announcement && (
        <div className="announcement">
          <div className="container announcement__inner">
            <span className="announcement__spark" aria-hidden="true">
              ✦
            </span>
            <p>{settings.announcement}</p>
            <a
              href={waLink(settings.whatsapp, whatsappGeneralMessage(settings))}
              target="_blank"
              rel="noreferrer"
              className="announcement__link"
            >
              Enquire
            </a>
            <button
              type="button"
              className="announcement__close"
              onClick={dismissAnnouncement}
              aria-label="Dismiss announcement"
            >
              <X size={13} />
            </button>
          </div>
        </div>
      )}

      <div className={`nav ${overHero ? 'nav--over' : 'nav--solid'} ${open ? 'is-open' : ''}`}>
        <div className="container nav__inner">
          <Link to="/" className="nav__brand">
            <Logo light={overHero} />
          </Link>

          <nav className="nav__links" aria-label="Primary">
            {LINKS.map((link) => {
              const linkHash = link.to.includes('#') ? `#${link.to.split('#')[1]}` : '';
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={(e) => handleNavClick(e, link.to)}
                  className={({ isActive }) => {
                    const active = linkHash
                      ? pathname === '/' && hash === linkHash
                      : isActive && !hash;
                    return `nav__link ${active ? 'is-active' : ''}`;
                  }}
                >
                  {link.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="nav__actions">
            <ThemeToggle className="nav__theme" />
            <button
              type="button"
              className="nav__bag"
              onClick={() => setBagOpen(true)}
              aria-label={`Open shopping bag (${bagCount} items)`}
            >
              <ShoppingBag size={18} strokeWidth={1.6} />
              {bagCount > 0 && <span className="nav__bag-badge">{bagCount}</span>}
            </button>
            <a
              className="btn btn--gold btn--sm nav__cta"
              href={waLink(settings.whatsapp, whatsappGeneralMessage(settings))}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon size={15} /> WhatsApp
            </a>
            <button
              type="button"
              className="nav__burger"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu__inner container">
          <p className="eyebrow eyebrow--light">The Fabric House · Lahore</p>
          <nav className="mobile-menu__links" aria-label="Mobile">
            {LINKS.map((link, index) => (
              <Link
                key={link.to}
                to={link.to}
                className="mobile-menu__link"
                style={{ '--i': index }}
                onClick={(e) => handleNavClick(e, link.to)}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={18} strokeWidth={1.2} />
              </Link>
            ))}
          </nav>
          <div className="mobile-menu__foot">
            <a href={`tel:${settings.phone}`} className="mobile-menu__contact">
              {settings.phone}
            </a>
            <a
              href={waLink(settings.whatsapp, whatsappGeneralMessage(settings))}
              target="_blank"
              rel="noreferrer"
              className="btn btn--gold"
            >
              <WhatsAppIcon size={15} /> Chat on WhatsApp
            </a>
            <div className="mobile-menu__meta">
              <span>{settings.hours}</span>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      <BagDrawer />
    </header>
  );
}
