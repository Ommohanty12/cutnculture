import { useMemo } from 'react';
import { Phone, MapPin, Clock, CalendarCheck, ArrowDownRight, Award } from 'lucide-react';
import logoImg from '../assets/cut-culture-logo.png';
import portraitImg from '../assets/hero-portrait.png';
import { SALON_INFO, getLiveSalonStatus } from '../data/salonData';

export default function Hero({ onBook }) {
  const status = useMemo(() => getLiveSalonStatus(), []);

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-badges">
            <span className="ribbon-pill">
              <Award size={14} />
              <span>{SALON_INFO.subtitle}</span>
            </span>

            <span className="status-pill" title={status.detail}>
              <span className={`status-dot ${status.isOpen ? 'open' : 'closed'}`} />
              <span>{status.label}</span>
            </span>
          </div>

          <h1 className="hero-title gold-gradient-text">{SALON_INFO.name}</h1>

          <div className="hero-define">
            <span className="hero-define-line" aria-hidden="true" />
            <span>{SALON_INFO.tagline}</span>
            <span className="hero-define-line" aria-hidden="true" />
          </div>

          <p className="hero-script font-script">{SALON_INFO.scriptTagline}</p>

          <p className="hero-desc">
            Sharp fade cuts, sculpted beards, clean shaves, hair colour, detox facials,
            nourishing hair spa, and relaxing head &amp; shoulder massage — right on{' '}
            <strong>Dimna Road, Mango, Jamshedpur</strong>.
          </p>

          <div className="hero-cta-row">
            <button type="button" onClick={() => onBook()} className="btn btn-gold">
              <CalendarCheck size={17} />
              Book Demo Appointment
            </button>
            <a href={SALON_INFO.phones[0].href} className="btn btn-outline">
              <Phone size={17} />
              Call {SALON_INFO.phones[0].number}
            </a>
            <a href="#services" className="btn btn-ghost">
              Explore Services
              <ArrowDownRight size={17} />
            </a>
          </div>

          <div className="hero-meta-strip">
            <div className="hero-meta-item">
              <MapPin size={18} />
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>
                  Teachers Colony, Murti Line
                </strong>
                <div>Dimna Road, Mango, Jamshedpur 831012</div>
              </div>
            </div>
            <div className="hero-meta-item">
              <Clock size={18} />
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>
                  Fri – Wed: 8:00 AM – 8:00 PM
                </strong>
                <div>Closed Thursday • Call ahead to confirm</div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-showcase" aria-label="Cut Culture Brand Showcase">
          <div className="hero-showcase-top">
            <div className="portrait-frame">
              <img
                src={portraitImg}
                alt="Styled modern men's haircut and sharp beard at Cut Culture"
              />
              <div className="portrait-caption">Precision Cuts &amp; Beard Craft</div>
            </div>

            <div className="emblem-panel">
              <div className="emblem-ring">
                <img
                  src={logoImg}
                  alt="Extracted Cut Culture Emblem Logo"
                />
              </div>
              <div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    color: 'var(--gold-300)',
                  }}
                >
                  Official Salon Crest
                </div>
                <p className="emblem-label" style={{ margin: '4px 0 0' }}>
                  Mango, Jamshedpur • Dimna Road
                  <br />
                  {SALON_INFO.phones.map((p) => p.number).join(' | ')}
                </p>
              </div>
            </div>
          </div>

          <div className="hero-showcase-stats">
            <div className="stat-box">
              <strong>6+</strong>
              <span>Grooming Categories</span>
            </div>
            <div className="stat-box">
              <strong>8AM–8PM</strong>
              <span>Fri to Wed Hours</span>
            </div>
            <div className="stat-box">
              <strong>Dimna Rd</strong>
              <span>Mango, Jamshedpur</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
