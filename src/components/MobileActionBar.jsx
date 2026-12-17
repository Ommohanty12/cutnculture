import { Phone, Navigation, CalendarCheck } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function MobileActionBar({ onBook }) {
  return (
    <div className="mobile-bottom-bar" role="region" aria-label="Quick salon actions">
      <a href={SALON_INFO.phones[0].href} className="mobile-bar-btn">
        <Phone size={16} style={{ color: 'var(--gold-400)' }} />
        <span>Call</span>
      </a>
      <a
        href={SALON_INFO.address.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="mobile-bar-btn"
      >
        <Navigation size={16} style={{ color: 'var(--gold-400)' }} />
        <span>Directions</span>
      </a>
      <button type="button" onClick={() => onBook()} className="mobile-bar-btn primary">
        <CalendarCheck size={16} />
        <span>Book</span>
      </button>
    </div>
  );
}
