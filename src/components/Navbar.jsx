import { useState } from 'react';
import { Menu, X, Phone, CalendarCheck } from 'lucide-react';
import logoImg from '../assets/cut-culture-logo.png';
import { SALON_INFO } from '../data/salonData';

export default function Navbar({ onBook }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#services', label: 'Services' },
    { href: '#combos', label: 'Combos' },
    { href: '#visit', label: 'Location & Hours' },
  ];

  const handleNavClick = () => setMenuOpen(false);

  return (
    <>
      <div className="demo-strip" role="note">
        <strong>Demo Website</strong>
        Preview site for {SALON_INFO.name} ({SALON_INFO.address.short}) — real address &amp; phone
        details with sample demo booking &amp; indicative menu rates.
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <a href="#top" className="brand-link" aria-label="Cut Culture Home">
            <img
              src={logoImg}
              alt="Cut Culture circular gold emblem"
              className="brand-logo"
              width={46}
              height={46}
            />
            <div className="brand-text">
              <span className="brand-title">{SALON_INFO.name}</span>
              <span className="brand-sub">{SALON_INFO.subtitle}</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href={SALON_INFO.phones[0].href} className="btn btn-outline btn-sm">
              <Phone size={15} />
              {SALON_INFO.phones[0].number}
            </a>
            <button
              type="button"
              onClick={() => onBook()}
              className="btn btn-gold btn-sm"
            >
              <CalendarCheck size={15} />
              Book Demo Slot
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-drawer">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="drawer-link"
                onClick={handleNavClick}
              >
                {item.label}
              </a>
            ))}
            <a
              href={SALON_INFO.phones[0].href}
              className="btn btn-outline"
              onClick={handleNavClick}
            >
              <Phone size={16} />
              Call {SALON_INFO.phones[0].number}
            </a>
            <button
              type="button"
              className="btn btn-gold"
              onClick={() => {
                handleNavClick();
                onBook();
              }}
            >
              <CalendarCheck size={16} />
              Book Demo Appointment
            </button>
          </div>
        )}
      </header>
    </>
  );
}
