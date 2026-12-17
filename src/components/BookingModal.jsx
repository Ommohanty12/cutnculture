import { useEffect, useState } from 'react';
import { X, CalendarCheck, CheckCircle2, AlertTriangle, Phone, MessageCircle } from 'lucide-react';
import { SERVICES, COMBO_PACKAGES, TIME_SLOTS, SALON_INFO } from '../data/salonData';

function getTodayInputDate() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isThursdayDate(dateStr) {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.getDay() === 4; // Thursday
}

export default function BookingModal({ isOpen, initialService, onClose }) {
  const allOptions = [
    ...SERVICES.map((s) => s.title),
    ...COMBO_PACKAGES.map((c) => `${c.name} (Combo)`),
  ];

  const [selectedService, setSelectedService] = useState(initialService || allOptions[0]);
  const [date, setDate] = useState(getTodayInputDate());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
    setSubmitted(false);
  }, [initialService, isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isThursday = isThursdayDate(date);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isThursday) return;
    setSubmitted(true);
  };

  const whatsappSummary = encodeURIComponent(
    `Hi Cut Culture! (Demo Request)\nName: ${customerName || 'Guest'}\nPhone: ${
      customerPhone || 'N/A'
    }\nService: ${selectedService}\nPreferred Date: ${date} at ${timeSlot}${
      notes ? `\nNotes: ${notes}` : ''
    }`
  );

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: 'var(--gold-400)',
              }}
            >
              Demo Appointment Booking
            </span>
            <h2 id="booking-modal-title" style={{ margin: '2px 0 0', fontSize: '1.35rem' }}>
              Reserve Your Grooming Slot
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="mobile-menu-btn"
            style={{ display: 'inline-flex', width: 36, height: 36 }}
          >
            <X size={18} />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="form-grid">
            <div>
              <label htmlFor="booking-service" className="field-label">
                Select Service or Combo
              </label>
              <select
                id="booking-service"
                className="field-select"
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
              >
                {allOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-grid form-grid-2">
              <div>
                <label htmlFor="booking-date" className="field-label">
                  Preferred Date (Fri–Wed)
                </label>
                <input
                  id="booking-date"
                  type="date"
                  className="field-input"
                  min={getTodayInputDate()}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
              <div>
                <label htmlFor="booking-name" className="field-label">
                  Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  className="field-input"
                  placeholder="e.g., Rahul Sharma"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
              </div>
            </div>

            {isThursday && (
              <div
                className="hours-note-box"
                style={{
                  background: 'rgba(248, 113, 113, 0.12)',
                  borderColor: 'rgba(248, 113, 113, 0.35)',
                  color: '#fca5a5',
                }}
              >
                <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Cut Culture is listed as <strong>Closed on Thursdays</strong>. Please choose a
                  Friday–Wednesday date or call 9431150509 to verify.
                </span>
              </div>
            )}

            <div>
              <span className="field-label">Preferred Time (8:00 AM – 8:00 PM)</span>
              <div className="slot-grid">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    className={`slot-btn ${timeSlot === slot ? 'selected' : ''}`}
                    onClick={() => setTimeSlot(slot)}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="booking-phone" className="field-label">
                Mobile Number
              </label>
              <input
                id="booking-phone"
                type="tel"
                className="field-input"
                placeholder="10-digit mobile number"
                pattern="[0-9+\-\s]{10,15}"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="booking-notes" className="field-label">
                Style Notes (Optional)
              </label>
              <input
                id="booking-notes"
                type="text"
                className="field-input"
                placeholder="e.g., Mid skin fade + light beard trim"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={isThursday}
              className="btn btn-gold"
              style={{
                width: '100%',
                marginTop: 4,
                opacity: isThursday ? 0.5 : 1,
                cursor: isThursday ? 'not-allowed' : 'pointer',
              }}
            >
              <CalendarCheck size={17} />
              Preview Demo Booking
            </button>
          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '10px 4px' }}>
            <CheckCircle2
              size={48}
              style={{ color: 'var(--success)', margin: '0 auto 12px' }}
            />
            <h3 style={{ margin: '0 0 8px', fontSize: '1.3rem' }}>Demo Slot Summary Ready</h3>
            <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Since this is a demo website, no live salon calendar is connected yet. You can call
              or send this slot summary directly via WhatsApp to confirm!
            </p>

            <div
              style={{
                textAlign: 'left',
                background: '#0c0c0f',
                border: '1px solid var(--border-subtle)',
                borderRadius: 12,
                padding: 14,
                fontSize: '0.88rem',
                marginBottom: 18,
              }}
            >
              <div>
                <strong>Service:</strong> {selectedService}
              </div>
              <div>
                <strong>Date &amp; Time:</strong> {date} at {timeSlot}
              </div>
              <div>
                <strong>Guest:</strong> {customerName} ({customerPhone})
              </div>
              {notes && (
                <div>
                  <strong>Notes:</strong> {notes}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              <a
                href={`https://wa.me/919431150509?text=${whatsappSummary}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold btn-sm"
              >
                <MessageCircle size={15} />
                Send via WhatsApp
              </a>
              <a href={SALON_INFO.phones[0].href} className="btn btn-outline btn-sm">
                <Phone size={15} />
                Call 9431150509
              </a>
              <button type="button" onClick={onClose} className="btn btn-ghost btn-sm">
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
