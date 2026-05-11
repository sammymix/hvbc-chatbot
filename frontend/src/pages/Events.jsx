import { Link } from "react-router-dom";

const EVENTS = [
  {
    name: "Barn Bingo",
    date: "May 5, 2026",
    time: "6:00 PM",
    location: "Happy Valley Brewing Co.",
    badge: "Free",
    description:
      "Our rowdy taproom bingo night is back! Play for prizes including food discounts, gift cards, HVBC merch, or the grand prize — one free pizza every week for a month. No entry fee, just show up and play.",
    details: "Free to play · Open to all",
    futureDates: ["June 2", "Sept 8", "Oct 6", "Nov 3", "Dec 1"],
    ticketInfo: null,
  },
  {
    name: "Cinco de Mayo",
    date: "May 5, 2026",
    time: "4:00 PM",
    location: "Happy Valley Brewing Co.",
    badge: "Special Menu",
    description:
      "Celebrate Cinco de Mayo at the taproom with a special menu featuring quesadillas — your choice of chicken or slow-roasted short rib — plus Ole-Fashioned cocktails all evening. Cap the night with Barn Bingo starting at 6PM.",
    details: "Special menu · No cover",
    futureDates: null,
    ticketInfo: null,
  },
  {
    name: "Wine & Wings",
    date: "May 3, 2026",
    time: "2:30 – 4:30 PM",
    location: "University Wine Company · 540 Misty Hill Drive",
    badge: "50¢ Wings",
    description:
      "50 cent wings in three flavors at our friends over at University Wine Company. A perfect Sunday afternoon hang. No cover — just come hungry.",
    details: "50¢ wings · Three flavors · No cover",
    futureDates: ["June 28", "Aug 9", "Oct 4"],
    ticketInfo: null,
  },
  {
    name: "Crust & Craft",
    date: "May 13, 2026",
    time: "5:30 – 7:30 PM",
    location: "Happy Valley Brewing Co.",
    badge: "Members Event",
    description:
      "An exclusive tasting evening pairing three Sicilian pizza slices with three curated craft beer pairings, plus a complimentary pint to take home. Limited tickets — members get priority pricing.",
    details: "Members $21 · Non-members $26 · Tickets required",
    futureDates: null,
    ticketInfo: "Tickets at happyvalleybeer.com",
  },
];

export default function Events() {
  return (
    <>
      <style>{`
        .events-page { background: #fdf6e3; min-height: 100vh; }

        /* ── Page header ── */
        .events-hero {
          background: #1a0f00;
          padding: 56px 32px 52px;
          text-align: center;
          border-bottom: 2px solid #c9993a;
          position: relative;
          overflow: hidden;
        }
        .events-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            -45deg, transparent, transparent 18px,
            rgba(201,153,58,0.03) 18px, rgba(201,153,58,0.03) 36px
          );
        }
        .events-hero-inner { position: relative; }
        .events-eyebrow {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.68rem;
          font-weight: 300;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 12px;
        }
        .events-page-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(2rem, 5vw, 3rem);
          color: #f5e6c8;
          letter-spacing: -0.01em;
          margin-bottom: 14px;
        }
        .events-page-sub {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.9rem;
          font-weight: 300;
          color: #a07840;
        }

        /* ── Body ── */
        .events-body {
          max-width: 860px;
          margin: 0 auto;
          padding: 60px 32px 80px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }

        /* ── Event card ── */
        .event-card {
          background: #fff;
          border: 1px solid #e8d5b0;
          border-radius: 8px;
          overflow: hidden;
          display: grid;
          grid-template-columns: 100px 1fr;
          transition: box-shadow 0.18s, transform 0.18s;
        }
        .event-card:hover {
          box-shadow: 0 8px 32px rgba(26,15,0,0.1);
          transform: translateY(-2px);
        }

        /* Date sidebar */
        .event-date-block {
          background: #1a0f00;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 24px 12px;
          border-right: 2px solid #c9993a;
          text-align: center;
          flex-shrink: 0;
        }
        .event-month {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 4px;
        }
        .event-day {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: 2rem;
          color: #f5e6c8;
          line-height: 1;
          margin-bottom: 4px;
        }
        .event-weekday {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.6rem;
          font-weight: 300;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #7a6040;
        }

        /* Content */
        .event-content {
          padding: 22px 26px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .event-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .event-name {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1.2rem;
          color: #1a0f00;
          line-height: 1.2;
        }
        .event-badge {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          background: rgba(201,153,58,0.15);
          color: #8b6914;
          border: 1px solid rgba(201,153,58,0.4);
          border-radius: 20px;
          padding: 3px 10px;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .event-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 6px 16px;
          align-items: center;
        }
        .event-meta-item {
          display: flex;
          align-items: center;
          gap: 5px;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.78rem;
          font-weight: 300;
          color: #7a5c20;
        }
        .event-meta-item svg {
          width: 13px;
          height: 13px;
          color: #c9993a;
          flex-shrink: 0;
        }
        .event-desc {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.86rem;
          font-weight: 300;
          color: #3a2500;
          line-height: 1.7;
        }
        .event-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          padding-top: 4px;
          border-top: 1px solid #f0e2c8;
          margin-top: 4px;
        }
        .event-details {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.76rem;
          font-weight: 600;
          color: #9a7a50;
          letter-spacing: 0.02em;
        }
        .event-ticket {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: #c9993a;
          text-decoration: none;
          border: 1px solid #c9993a;
          padding: 4px 14px;
          border-radius: 4px;
          transition: background 0.15s, color 0.15s;
        }
        .event-ticket:hover { background: #c9993a; color: #1a0f00; }

        /* Future dates pill row */
        .event-future-dates {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          align-items: center;
          margin-top: 2px;
        }
        .event-future-label {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.7rem;
          font-weight: 300;
          color: #9a7a50;
          font-style: italic;
          white-space: nowrap;
        }
        .event-future-pill {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.7rem;
          background: #fdf6e3;
          border: 1px solid #e8d5b0;
          color: #7a5c20;
          border-radius: 12px;
          padding: 2px 9px;
        }

        /* ── MUG Club callout ── */
        .events-mug {
          margin-top: 16px;
          background: #1a0f00;
          border-radius: 8px;
          padding: 32px 36px;
          display: flex;
          align-items: center;
          gap: 20px;
          border: 1px solid #3a2500;
        }
        .events-mug-icon {
          font-size: 2rem;
          flex-shrink: 0;
        }
        .events-mug-text h3 {
          font-family: 'Playfair Display', serif;
          font-weight: 700;
          font-size: 1.05rem;
          color: #f5e6c8;
          margin-bottom: 6px;
        }
        .events-mug-text p {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.83rem;
          font-weight: 300;
          color: #a07840;
          line-height: 1.6;
        }
        .events-mug-text a {
          color: #c9993a;
          text-decoration: none;
        }
        .events-mug-text a:hover { text-decoration: underline; }

        @media (max-width: 580px) {
          .events-body { padding: 40px 20px 60px; }
          .event-card { grid-template-columns: 80px 1fr; }
          .event-day { font-size: 1.6rem; }
          .event-content { padding: 16px 18px; }
          .events-mug { flex-direction: column; text-align: center; padding: 24px 20px; }
          .events-hero { padding: 40px 20px 36px; }
        }
      `}</style>

      <div className="events-page">
        <div className="events-hero">
          <div className="events-hero-inner">
            <p className="events-eyebrow">Happy Valley Brewing Company</p>
            <h1 className="events-page-title">Events</h1>
            <p className="events-page-sub">Bingo nights, beer pairings, live music & more</p>
          </div>
        </div>

        <div className="events-body">
          {EVENTS.map((ev) => {
            const d = new Date(ev.date);
            const month = d.toLocaleString("en-US", { month: "short" }).toUpperCase();
            const day = d.getDate();
            const weekday = d.toLocaleString("en-US", { weekday: "short" }).toUpperCase();
            return (
              <div className="event-card" key={ev.name}>
                <div className="event-date-block">
                  <span className="event-month">{month}</span>
                  <span className="event-day">{day}</span>
                  <span className="event-weekday">{weekday}</span>
                </div>
                <div className="event-content">
                  <div className="event-top">
                    <span className="event-name">{ev.name}</span>
                    <span className="event-badge">{ev.badge}</span>
                  </div>
                  <div className="event-meta">
                    <span className="event-meta-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                      </svg>
                      {ev.time}
                    </span>
                    <span className="event-meta-item">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                      </svg>
                      {ev.location}
                    </span>
                  </div>
                  <p className="event-desc">{ev.description}</p>
                  {ev.futureDates && (
                    <div className="event-future-dates">
                      <span className="event-future-label">Also coming up:</span>
                      {ev.futureDates.map((fd) => (
                        <span className="event-future-pill" key={fd}>{fd}</span>
                      ))}
                    </div>
                  )}
                  <div className="event-footer">
                    <span className="event-details">{ev.details}</span>
                    {ev.ticketInfo && (
                      <a href="https://www.happyvalleybeer.com" target="_blank" rel="noopener noreferrer" className="event-ticket">
                        Get Tickets
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          <div className="events-mug">
            <span className="events-mug-icon">🍺</span>
            <div className="events-mug-text">
              <h3>Mug &amp; Friends of Happy Valley Club</h3>
              <p>
                Members get priority access to exclusive events like Crust &amp; Craft, member pricing, discounts, and perks all year long.
                Ask your bartender for details or visit{" "}
                <a href="https://www.happyvalleybeer.com" target="_blank" rel="noopener noreferrer">happyvalleybeer.com</a>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
