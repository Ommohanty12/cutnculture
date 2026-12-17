import { useMemo, useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Copy,
  Check,
  AlertCircle,
  MessageCircle,
} from 'lucide-react';
import { SALON_INFO, getLiveSalonStatus } from '../data/salonData';

export default function LocationHours({ onBook }) {
  const [copied, setCopied] = useState(false);
  const status = useMemo(() => getLiveSalonStatus(), []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SALON_INFO.address.full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="visit" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Find Us in Mango</div>
          <h2 className="section-title">Location, Contact &amp; Salon Hours</h2>
          <p className="section-subtitle">
            Conveniently located along Dimna Road in Mango, Jamshedpur — call ahead for wait
            times or walk in during open hours.
          </p>
        </div>

        <div className="visit-grid">
          <div className="panel-card">
            <h3 style={{ margin: '0 0 8px', fontSize: '1.2rem' }}>Salon Address &amp; Contact</h3>

            <div className="info-row">
              <div className="info-icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div>
                <div className="info-label">Address</div>
                <div className="info-value">{SALON_INFO.address.full}</div>
                <div className="info-sub">{SALON_INFO.address.landmark}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
                  <a
                    href={SALON_INFO.address.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-gold btn-sm"
                  >
                    <Navigation size={15} />
                    Open in Google Maps
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="btn btn-ghost btn-sm"
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'Address Copied' : 'Copy Address'}
                  </button>
                </div>
              </div>
            </div>

            <div className="info-row">
              <div className="info-icon" aria-hidden="true">
                <Phone size={20} />
              </div>
              <div>
                <div className="info-label">Call or WhatsApp</div>
                <div className="info-sub">
                  Tap either number to call directly before heading over:
                </div>
                <div className="phone-chips">
                  {SALON_INFO.phones.map((phone) => (
                    <a key={phone.number} href={phone.href} className="phone-chip">
                      <Phone size={15} />
                      <span>{phone.number}</span>
                    </a>
                  ))}
                  <a
                    href={SALON_INFO.phones[0].whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="info-row">
              <div className="info-icon" aria-hidden="true">
                <Clock size={20} />
              </div>
              <div>
                <div className="info-label">Live Status (IST)</div>
                <div className="info-value" style={{ color: status.isOpen ? 'var(--success)' : 'var(--gold-300)' }}>
                  {status.label}
                </div>
                <div className="info-sub">{status.detail}</div>
              </div>
            </div>
          </div>

          <div className="panel-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                flexWrap: 'wrap',
              }}
            >
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Weekly Schedule</h3>
              <button
                type="button"
                onClick={() => onBook()}
                className="btn btn-outline btn-sm"
              >
                Request Demo Slot
              </button>
            </div>

            <ul className="hours-list">
              {SALON_INFO.schedule.map((row) => {
                const isToday = row.day === status.weekday;
                return (
                  <li
                    key={row.day}
                    className={`hours-item ${isToday ? 'today' : ''} ${
                      !row.open ? 'closed-day' : ''
                    }`}
                  >
                    <span>
                      <strong>{row.day}</strong>
                      {isToday && (
                        <span
                          style={{
                            marginLeft: 8,
                            fontSize: '0.7rem',
                            padding: '2px 7px',
                            borderRadius: 999,
                            background: 'var(--gold-400)',
                            color: '#0b0b0c',
                            fontWeight: 800,
                          }}
                        >
                          TODAY
                        </span>
                      )}
                    </span>
                    <span className="hours-time">{row.hours}</span>
                  </li>
                );
              })}
            </ul>

            <div className="hours-note-box">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{SALON_INFO.hoursNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
