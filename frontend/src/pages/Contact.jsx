const HOURS = [
  { day: "Monday",    hours: "Closed",       closed: true },
  { day: "Tuesday",   hours: "4:00 PM – close" },
  { day: "Wednesday", hours: "4:00 PM – close" },
  { day: "Thursday",  hours: "11:30 AM – close" },
  { day: "Friday",    hours: "11:30 AM – close" },
  { day: "Saturday",  hours: "11:30 AM – close" },
  { day: "Sunday",    hours: "11:30 AM – close" },
];

// Returns the full day name for today's date (e.g. "Friday")
function getTodayName() {
  return new Date().toLocaleString("en-US", { weekday: "long" });
}

export default function Contact() {
  const today = getTodayName();

  return (
    <>
      <style>{`
        .contact-page { background: #fdf6e3; min-height: 100vh; }

        /* ── Page header ── */
        .contact-hero {
          background: #1a0f00;
          padding: 56px 32px 52px;
          text-align: center;
          border-bottom: 2px solid #c9993a;
          position: relative;
          overflow: hidden;
        }
        .contact-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            45deg, transparent, transparent 18px,
            rgba(201,153,58,0.03) 18px, rgba(201,153,58,0.03) 36px
          );
        }
        .contact-hero-inner { position: relative; }
        .contact-eyebrow {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.68rem;
          font-weight: 300;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 12px;
        }
        .contact-page-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(2rem, 5vw, 3rem);
          color: #f5e6c8;
          letter-spacing: -0.01em;
          margin-bottom: 14px;
        }
        .contact-page-sub {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.9rem;
          font-weight: 300;
          color: #a07840;
        }

        /* ── Body ── */
        .contact-body {
          max-width: 1000px;
          margin: 0 auto;
          padding: 60px 32px 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: start;
        }
        @media (max-width: 700px) {
          .contact-body { grid-template-columns: 1fr; padding: 40px 20px 60px; }
          .contact-hero { padding: 40px 20px 36px; }
        }

        /* ── Cards shared ── */
        .contact-card {
          background: #fff;
          border: 1px solid #e8d5b0;
          border-radius: 8px;
          overflow: hidden;
        }
        .contact-card-header {
          background: #1a0f00;
          padding: 16px 24px;
          border-bottom: 2px solid #c9993a;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .contact-card-header svg {
          width: 16px;
          height: 16px;
          color: #c9993a;
          flex-shrink: 0;
        }
        .contact-card-title {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 0.95rem;
          color: #f5e6c8;
          letter-spacing: 0.02em;
        }
        .contact-card-body { padding: 24px; }

        /* ── Info rows ── */
        .contact-info-row {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 12px 0;
          border-bottom: 1px solid #f0e2c8;
        }
        .contact-info-row:first-child { padding-top: 0; }
        .contact-info-row:last-child { border-bottom: none; padding-bottom: 0; }
        .contact-info-icon {
          width: 18px;
          height: 18px;
          color: #c9993a;
          flex-shrink: 0;
          margin-top: 1px;
        }
        .contact-info-label {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.68rem;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #9a7a50;
          margin-bottom: 3px;
        }
        .contact-info-value {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.9rem;
          font-weight: 400;
          color: #1a0f00;
          line-height: 1.5;
          text-decoration: none;
        }
        a.contact-info-value:hover { color: #c9993a; }

        /* ── Hours table ── */
        .hours-table { width: 100%; border-collapse: collapse; }
        .hours-row td {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.87rem;
          padding: 9px 0;
          border-bottom: 1px solid #f0e2c8;
          vertical-align: middle;
        }
        .hours-row:last-child td { border-bottom: none; padding-bottom: 0; }
        .hours-day {
          font-weight: 400;
          color: #3a2500;
          width: 50%;
        }
        .hours-time {
          font-weight: 300;
          color: #5a3e1b;
          text-align: right;
        }
        .hours-closed { color: #b09a72 !important; font-style: italic; }
        .hours-today td { background: rgba(201,153,58,0.07); border-radius: 4px; }
        .hours-today .hours-day {
          font-weight: 600;
          color: #1a0f00;
        }
        .hours-today .hours-time {
          font-weight: 600;
          color: #c9993a;
        }
        .hours-today-badge {
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          background: #c9993a;
          color: #1a0f00;
          border-radius: 3px;
          padding: 1px 6px;
          margin-left: 8px;
          vertical-align: middle;
        }

        /* ── Social links ── */
        .contact-socials {
          display: flex;
          gap: 12px;
          margin-top: 4px;
        }
        .contact-social-link {
          display: flex;
          align-items: center;
          gap: 7px;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.82rem;
          font-weight: 600;
          color: #7a5c20;
          text-decoration: none;
          border: 1px solid #e8d5b0;
          background: #fff;
          border-radius: 6px;
          padding: 8px 14px;
          transition: border-color 0.15s, color 0.15s, background 0.15s;
        }
        .contact-social-link svg { width: 15px; height: 15px; color: #c9993a; flex-shrink: 0; }
        .contact-social-link:hover {
          border-color: #c9993a;
          color: #c9993a;
          background: rgba(201,153,58,0.06);
        }

        /* ── Map placeholder ── */
        .contact-map {
          grid-column: 1 / -1;
          background: #1a0f00;
          border: 1px solid #3a2500;
          border-radius: 8px;
          padding: 36px;
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
        }
        .contact-map-text h3 {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1rem;
          color: #f5e6c8;
          margin-bottom: 6px;
        }
        .contact-map-text p {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.84rem;
          font-weight: 300;
          color: #a07840;
          line-height: 1.6;
        }
        .contact-map-link {
          margin-left: auto;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          text-decoration: none;
          background: #c9993a;
          color: #1a0f00;
          padding: 11px 24px;
          border-radius: 4px;
          white-space: nowrap;
          transition: background 0.15s;
          flex-shrink: 0;
        }
        .contact-map-link:hover { background: #e0b04a; }
        @media (max-width: 500px) {
          .contact-map { flex-direction: column; align-items: flex-start; }
          .contact-map-link { margin-left: 0; }
        }

        /* Reservation callout */
        .contact-reserve {
          grid-column: 1 / -1;
          background: #fff;
          border: 1px solid #e8d5b0;
          border-left: 4px solid #c9993a;
          border-radius: 6px;
          padding: 22px 28px;
          display: flex;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        .contact-reserve-text h3 {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 0.98rem;
          color: #1a0f00;
          margin-bottom: 5px;
        }
        .contact-reserve-text p {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.82rem;
          font-weight: 300;
          color: #5a3e1b;
        }
        .contact-reserve-btn {
          margin-left: auto;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          text-decoration: none;
          color: #c9993a;
          border: 1px solid #c9993a;
          padding: 9px 20px;
          border-radius: 4px;
          white-space: nowrap;
          transition: background 0.15s, color 0.15s;
          flex-shrink: 0;
        }
        .contact-reserve-btn:hover { background: #c9993a; color: #1a0f00; }
        @media (max-width: 500px) {
          .contact-reserve { flex-direction: column; align-items: flex-start; }
          .contact-reserve-btn { margin-left: 0; }
        }
      `}</style>

      <div className="contact-page">
        <div className="contact-hero">
          <div className="contact-hero-inner">
            <p className="contact-eyebrow">Find Us</p>
            <h1 className="contact-page-title">Contact &amp; Hours</h1>
            <p className="contact-page-sub">137 Elmwood Street · State College, PA</p>
          </div>
        </div>

        <div className="contact-body">

          {/* Contact info card */}
          <div className="contact-card">
            <div className="contact-card-header">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              <span className="contact-card-title">Contact Info</span>
            </div>
            <div className="contact-card-body">
              <div className="contact-info-row">
                <svg className="contact-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <div>
                  <p className="contact-info-label">Address</p>
                  <a
                    className="contact-info-value"
                    href="https://maps.google.com/?q=137+Elmwood+Street+State+College+PA+16801"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    137 Elmwood Street<br />State College, PA 16801
                  </a>
                </div>
              </div>
              <div className="contact-info-row">
                <svg className="contact-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l.97-.97a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <div>
                  <p className="contact-info-label">Phone</p>
                  <a className="contact-info-value" href="tel:8142344406">814-234-4406</a>
                </div>
              </div>
              <div className="contact-info-row">
                <svg className="contact-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
                <div>
                  <p className="contact-info-label">Website</p>
                  <a className="contact-info-value" href="https://www.happyvalleybeer.com" target="_blank" rel="noopener noreferrer">
                    happyvalleybeer.com
                  </a>
                </div>
              </div>
              <div className="contact-info-row">
                <svg className="contact-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
                <div>
                  <p className="contact-info-label">Social</p>
                  <div className="contact-socials">
                    <a
                      href="https://www.instagram.com/happyvalleybrewing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                      </svg>
                      Instagram
                    </a>
                    <a
                      href="https://www.facebook.com/happyvalleybeer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-social-link"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                      </svg>
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hours card */}
          <div className="contact-card">
            <div className="contact-card-header">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span className="contact-card-title">Hours</span>
            </div>
            <div className="contact-card-body">
              <table className="hours-table">
                <tbody>
                  {HOURS.map(({ day, hours, closed }) => (
                    <tr key={day} className={`hours-row${day === today ? " hours-today" : ""}`}>
                      <td className="hours-day">
                        {day}
                        {day === today && <span className="hours-today-badge">Today</span>}
                      </td>
                      <td className={`hours-time${closed ? " hours-closed" : ""}`}>{hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Reservation callout */}
          <div className="contact-reserve">
            <div className="contact-reserve-text">
              <h3>Want to guarantee your table?</h3>
              <p>Reservations are available online through Toast — quick and easy.</p>
            </div>
            <a
              href="https://tables.toasttab.com/restaurants/6d5fbda7-7e07-480b-822a-69591ad0573f/findTime"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-reserve-btn"
            >
              Book a Table
            </a>
          </div>

          {/* Map bar */}
          <div className="contact-map">
            <div>
              <svg style={{width:20,height:20,color:"#c9993a",marginBottom:8,display:"block"}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
            </div>
            <div className="contact-map-text">
              <h3>Get Directions</h3>
              <p>137 Elmwood Street, State College, PA 16801 · Near downtown State College</p>
            </div>
            <a
              href="https://maps.google.com/?q=137+Elmwood+Street+State+College+PA+16801"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-map-link"
            >
              Open in Maps
            </a>
          </div>

        </div>
      </div>
    </>
  );
}
