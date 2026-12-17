import logoImg from '../assets/cut-culture-logo.png';
import { SALON_INFO } from '../data/salonData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-link" style={{ marginBottom: 12 }}>
              <img
                src={logoImg}
                alt="Cut Culture circular emblem"
                className="brand-logo"
                width={48}
                height={48}
              />
              <div className="brand-text">
                <span className="brand-title">{SALON_INFO.name}</span>
                <span className="brand-sub">{SALON_INFO.subtitle}</span>
              </div>
            </div>
            <p
              className="font-script"
              style={{ margin: '0 0 8px', fontSize: '1.55rem', color: 'var(--gold-300)' }}
            >
              {SALON_INFO.scriptTagline}
            </p>
            <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)', maxWidth: '40ch' }}>
              {SALON_INFO.demoNotice}
            </p>
          </div>

          <div>
            <div className="info-label" style={{ marginBottom: 10 }}>
              Location &amp; Hours
            </div>
            <p style={{ margin: '0 0 8px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              {SALON_INFO.address.full}
            </p>
            <p style={{ margin: '0 0 8px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
              {SALON_INFO.address.landmark}
            </p>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--gold-300)' }}>
              Fri – Wed: 8:00 AM – 8:00 PM (Closed Thursday)
            </p>
          </div>

          <div>
            <div className="info-label" style={{ marginBottom: 10 }}>
              Contact Numbers
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {SALON_INFO.phones.map((phone) => (
                <a
                  key={phone.number}
                  href={phone.href}
                  style={{ fontSize: '0.92rem', color: 'var(--text-primary)', fontWeight: 600 }}
                >
                  {phone.display}{' '}
                  <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>
                    ({phone.label})
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Cut Culture — Mango, Jamshedpur (Demo Website)</span>
          <span>Define Your Look • Dimna Road</span>
        </div>
      </div>
    </footer>
  );
}
