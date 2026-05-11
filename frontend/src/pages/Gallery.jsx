import { useState } from "react";

// Replace the `src` values with real image paths/URLs when photos are available.
// Each item can also accept a `span` of "wide" (2 cols) or "tall" (2 rows) for layout variety.
const PHOTOS = [
  { id: 1,  alt: "The taproom floor — long bar, warm lighting, full house on a Friday night", category: "Taproom",  span: "wide" },
  { id: 2,  alt: "Fresh-poured flight of four house drafts",                                  category: "Beer" },
  { id: 3,  alt: "BrewCo Short Rib Nachos plated tableside",                                  category: "Food" },
  { id: 4,  alt: "Barn Bingo night — packed room, big smiles",                                category: "Events",  span: "tall" },
  { id: 5,  alt: "Hop Head pizza fresh out of the stone oven",                                category: "Food" },
  { id: 6,  alt: "Bartender pulling a Blonde Ale at the bar",                                 category: "Beer" },
  { id: 7,  alt: "Mt. Nittany Challenge — six-burger tower on the table",                     category: "Food",    span: "wide" },
  { id: 8,  alt: "Outdoor patio string lights at dusk",                                       category: "Taproom" },
  { id: 9,  alt: "Crust & Craft pairing night — pizza slices and tulip glasses",              category: "Events" },
  { id: 10, alt: "House charcuterie board with spent-grain crackers",                         category: "Food" },
  { id: 11, alt: "Brew tanks in the back room",                                               category: "Beer",    span: "tall" },
  { id: 12, alt: "Game day crowd in the taproom watching the Penn State game",                category: "Taproom" },
  { id: 13, alt: "Wine & Wings afternoon at University Wine Company",                         category: "Events" },
  { id: 14, alt: "Stout Chocolate Brownie with vanilla ice cream",                            category: "Food" },
  { id: 15, alt: "Logo pint glass backlit by the bar tap lights",                             category: "Beer",    span: "wide" },
];

const CATEGORIES = ["All", "Taproom", "Beer", "Food", "Events"];

// Consistent decorative fills per category for the placeholder blocks
const PLACEHOLDER_STYLES = {
  Taproom: { bg: "#1a0f00", accent: "#c9993a", icon: "🏠" },
  Beer:    { bg: "#2c1a00", accent: "#e0b04a", icon: "🍺" },
  Food:    { bg: "#1e1200", accent: "#c9993a", icon: "🍕" },
  Events:  { bg: "#120a00", accent: "#d4a84b", icon: "🎉" },
};

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visible = activeCategory === "All"
    ? PHOTOS
    : PHOTOS.filter((p) => p.category === activeCategory);

  return (
    <>
      <style>{`
        .gallery-page { background: #fdf6e3; min-height: 100vh; }

        /* ── Page header ── */
        .gallery-hero {
          background: #1a0f00;
          padding: 56px 32px 52px;
          text-align: center;
          border-bottom: 2px solid #c9993a;
          position: relative;
          overflow: hidden;
        }
        .gallery-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            45deg, transparent, transparent 18px,
            rgba(201,153,58,0.03) 18px, rgba(201,153,58,0.03) 36px
          );
        }
        .gallery-hero-inner { position: relative; }
        .gallery-eyebrow {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.68rem;
          font-weight: 300;
          letter-spacing: 0.26em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 12px;
        }
        .gallery-page-title {
          font-family: 'Playfair Display', serif;
          font-weight: 900;
          font-size: clamp(2rem, 5vw, 3rem);
          color: #f5e6c8;
          letter-spacing: -0.01em;
          margin-bottom: 14px;
        }
        .gallery-page-sub {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.9rem;
          font-weight: 300;
          color: #a07840;
        }

        /* ── Filter bar ── */
        .gallery-filters {
          background: #fff;
          border-bottom: 1px solid #e8d5b0;
          padding: 0 32px;
          display: flex;
          justify-content: center;
          gap: 4px;
          overflow-x: auto;
        }
        .gallery-filter-btn {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #9a7a50;
          background: none;
          border: none;
          border-bottom: 2px solid transparent;
          padding: 14px 18px 12px;
          cursor: pointer;
          white-space: nowrap;
          transition: color 0.15s, border-color 0.15s;
        }
        .gallery-filter-btn:hover { color: #3a2500; }
        .gallery-filter-btn.active {
          color: #1a0f00;
          border-bottom-color: #c9993a;
        }

        /* ── Grid ── */
        .gallery-body {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 32px 80px;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 220px;
          gap: 12px;
        }

        /* Span modifiers */
        .gallery-item-wide { grid-column: span 2; }
        .gallery-item-tall { grid-row: span 2; }

        /* ── Photo cell ── */
        .gallery-item {
          position: relative;
          border-radius: 6px;
          overflow: hidden;
          cursor: pointer;
          background: #1a0f00;
        }

        /* Real image (hidden until src is provided) */
        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.4s ease;
        }
        .gallery-item:hover img { transform: scale(1.04); }

        /* Placeholder shown when no real image src */
        .gallery-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 20px;
          transition: opacity 0.2s;
        }
        .gallery-placeholder-icon { font-size: 2rem; opacity: 0.7; }
        .gallery-placeholder-label {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          opacity: 0.5;
        }

        /* Overlay on hover */
        .gallery-item-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(26,15,0,0.88) 0%, transparent 55%);
          opacity: 0;
          transition: opacity 0.25s ease;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 16px;
        }
        .gallery-item:hover .gallery-item-overlay { opacity: 1; }
        .gallery-item:hover .gallery-placeholder { opacity: 0.4; }

        .gallery-overlay-category {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.6rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #c9993a;
          margin-bottom: 4px;
        }
        .gallery-overlay-alt {
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.78rem;
          font-weight: 300;
          color: #f5e6c8;
          line-height: 1.4;
        }

        /* Category badge (always visible, top-left) */
        .gallery-item-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.58rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          background: rgba(26,15,0,0.72);
          color: #c9993a;
          border: 1px solid rgba(201,153,58,0.35);
          border-radius: 3px;
          padding: 2px 8px;
          backdrop-filter: blur(4px);
        }

        /* ── Empty state ── */
        .gallery-empty {
          text-align: center;
          padding: 60px 20px;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.9rem;
          font-weight: 300;
          color: #9a7a50;
        }

        /* ── Upload note ── */
        .gallery-upload-note {
          margin-top: 32px;
          background: #fff;
          border: 1px solid #e8d5b0;
          border-left: 4px solid #c9993a;
          border-radius: 6px;
          padding: 16px 22px;
          font-family: 'Source Serif 4', Georgia, serif;
          font-size: 0.8rem;
          font-weight: 300;
          color: #7a5c20;
          font-style: italic;
        }
        .gallery-upload-note strong { font-weight: 600; font-style: normal; color: #1a0f00; }

        @media (max-width: 900px) {
          .gallery-grid {
            grid-template-columns: repeat(3, 1fr);
            grid-auto-rows: 190px;
          }
        }
        @media (max-width: 640px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 160px;
            gap: 8px;
          }
          /* Disable wide/tall on very small screens */
          .gallery-item-wide { grid-column: span 1; }
          .gallery-item-tall { grid-row: span 1; }
          .gallery-body { padding: 28px 16px 60px; }
          .gallery-hero { padding: 40px 20px 36px; }
          .gallery-filters { padding: 0 16px; }
        }
      `}</style>

      <div className="gallery-page">
        <div className="gallery-hero">
          <div className="gallery-hero-inner">
            <p className="gallery-eyebrow">Happy Valley Brewing Company</p>
            <h1 className="gallery-page-title">Gallery</h1>
            <p className="gallery-page-sub">Life at the taproom — beer, food, events &amp; more</p>
          </div>
        </div>

        <div className="gallery-filters">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`gallery-filter-btn${activeCategory === cat ? " active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="gallery-body">
          {visible.length === 0 ? (
            <p className="gallery-empty">No photos in this category yet.</p>
          ) : (
            <div className="gallery-grid">
              {visible.map((photo) => {
                const style = PLACEHOLDER_STYLES[photo.category];
                const spanClass = photo.span === "wide"
                  ? " gallery-item-wide"
                  : photo.span === "tall"
                  ? " gallery-item-tall"
                  : "";
                return (
                  <div key={photo.id} className={`gallery-item${spanClass}`}>
                    {/* Swap the div below for <img src="..." alt={photo.alt} /> when photos are ready */}
                    <div
                      className="gallery-placeholder"
                      style={{
                        background: `linear-gradient(135deg, ${style.bg} 0%, #2c1a00 100%)`,
                        borderBottom: `2px solid ${style.accent}22`,
                      }}
                    >
                      <span className="gallery-placeholder-icon">{style.icon}</span>
                      <span
                        className="gallery-placeholder-label"
                        style={{ color: style.accent }}
                      >
                        {photo.category}
                      </span>
                    </div>

                    <span className="gallery-item-badge">{photo.category}</span>

                    <div className="gallery-item-overlay">
                      <span className="gallery-overlay-category">{photo.category}</span>
                      <span className="gallery-overlay-alt">{photo.alt}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <p className="gallery-upload-note">
            <strong>Adding photos:</strong> Replace each placeholder in the <code>PHOTOS</code> array
            with an <code>img</code> tag pointing to your image file or URL. The grid layout, filters,
            and hover overlays work with real images out of the box.
          </p>
        </div>
      </div>
    </>
  );
}
