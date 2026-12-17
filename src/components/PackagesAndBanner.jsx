import { Check, Sparkles, Phone } from 'lucide-react';
import bannerImg from '../assets/salon-banner.jpg';
import { COMBO_PACKAGES, SALON_INFO } from '../data/salonData';

export default function PackagesAndBanner({ onBook }) {
  return (
    <section id="combos" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Signature Combos</div>
          <h2 className="section-title">All-In-One Grooming Rituals</h2>
          <p className="section-subtitle">
            Sample grooming packages combining haircuts, fades, beard care, facials, hair spa,
            and massage for an effortless salon visit.
          </p>
        </div>

        <div className="combos-grid">
          {COMBO_PACKAGES.map((pkg) => (
            <article key={pkg.id} className="combo-card">
              <div>
                <span className="combo-badge">{pkg.badge}</span>
                <h3 className="combo-title">{pkg.name}</h3>
                <ul className="service-list" style={{ marginBottom: 12 }}>
                  {pkg.items.map((item) => (
                    <li key={item}>
                      <Check size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-footer">
                <div className="price-block">
                  <strong>{pkg.demoPrice}</strong>
                  <span>Approx. {pkg.duration}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  onClick={() => onBook(pkg.name)}
                >
                  Select Combo
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="banner-showcase">
          <div className="banner-image-wrap">
            <img
              src={bannerImg}
              alt="Cut Culture Salon Original Promotional Banner — Dimna Road, Mango, Jamshedpur"
            />
          </div>
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 6 }}>
              <Sparkles size={14} />
              <span>Original Storefront Identity</span>
            </div>
            <h3
              style={{
                margin: '0 0 10px',
                fontSize: '1.5rem',
                fontFamily: "'Bebas Neue', sans-serif",
                letterSpacing: '0.04em',
              }}
            >
              Built Around Cut Culture’s Real Brand
            </h3>
            <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              The circular gold emblem, black-and-gold visual language, tagline{' '}
              <em>“{SALON_INFO.scriptTagline}”</em>, and six signature service pillars are
              adapted directly from your salon banner for mobile, tablet, and desktop screens.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href={SALON_INFO.phones[0].href} className="btn btn-outline btn-sm">
                <Phone size={15} />
                {SALON_INFO.phones[0].number}
              </a>
              <a href={SALON_INFO.phones[1].href} className="btn btn-ghost btn-sm">
                <Phone size={15} />
                {SALON_INFO.phones[1].number}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
