import { useEffect, useState } from 'react';
import { ArrowUp, Phone } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { useSettings } from '../context/SettingsContext';
import { telLink, waLink, whatsappGeneralMessage } from '../lib/format';

export default function FloatingContact() {
  const { settings } = useSettings();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="floating">
      {showTop && (
        <button
          type="button"
          className="floating__btn floating__btn--top"
          onClick={() => window.__lenis?.scrollTo(0) || window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <ArrowUp size={16} strokeWidth={1.6} />
        </button>
      )}
      <a
        className="floating__btn floating__btn--call"
        href={telLink(settings.phone)}
        aria-label={`Call us at ${settings.phone}`}
      >
        <Phone size={17} strokeWidth={1.7} />
        <span className="floating__label">Call us</span>
      </a>
      <a
        className="floating__btn floating__btn--wa"
        href={waLink(settings.whatsapp, whatsappGeneralMessage(settings))}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <span className="floating__pulse" aria-hidden="true" />
        <WhatsAppIcon size={21} />
        <span className="floating__label">WhatsApp</span>
      </a>
    </div>
  );
}
