import { useState } from 'react';
import {
  Scissors,
  Sparkles,
  Palette,
  Sun,
  Droplets,
  HeartHandshake,
  Check,
  CalendarPlus,
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/salonData';

const ICON_MAP = {
  Scissors,
  Sparkles,
  Palette,
  Sun,
  Droplets,
  HeartHandshake,
};

export default function ServicesSection({ onBook }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">Grooming Menu • Demo Showcase</div>
          <h2 className="section-title">Crafted Men’s Grooming Services</h2>
          <p className="section-subtitle">
            Every core service featured at Cut Culture — from razor-sharp fade cuts and clean
            shaves to facials, hair spa, and stress-melting massage.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Filter services by category">
          {SERVICE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`filter-btn ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="services-grid">
          {filtered.map((service) => {
            const IconComponent = ICON_MAP[service.iconName] || Scissors;
            return (
              <article key={service.id} className="service-card">
                <div>
                  <div className="service-card-top">
                    <div className="service-icon-box" aria-hidden="true">
                      <IconComponent size={22} />
                    </div>
                    {service.popular && <span className="popular-tag">Popular</span>}
                  </div>

                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.description}</p>

                  <ul className="service-list">
                    {service.highlights.map((item) => (
                      <li key={item}>
                        <Check size={15} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-footer">
                  <div className="price-block">
                    <strong>{service.demoPrice}</strong>
                    <span>{service.duration}</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onBook(service.title)}
                  >
                    <CalendarPlus size={15} />
                    Book
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="demo-price-note">
          * Indicative demo prices shown for layout preview. Call{' '}
          <a href="tel:+919431150509" style={{ color: 'var(--gold-300)', fontWeight: 600 }}>
            9431150509
          </a>{' '}
          or{' '}
          <a href="tel:+917481833326" style={{ color: 'var(--gold-300)', fontWeight: 600 }}>
            7481833326
          </a>{' '}
          for exact in-salon rates.
        </p>
      </div>
    </section>
  );
}
