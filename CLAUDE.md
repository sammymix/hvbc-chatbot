# CLAUDE.md

## Project
HVBC Chatbot — full website + floating chatbot for Happy Valley Brewing Company (State College, PA).
React SPA (single-page app) frontend + FastAPI backend for the chatbot only. Website content is static/hardcoded.

## Running

**Backend** (two separate terminals):
```bash
cd backend && source venv/bin/activate
export ANTHROPIC_API_KEY="sk-ant-..."
uvicorn main:app --reload  # http://localhost:8000
```

**Frontend:**
```bash
cd frontend && npm run dev  # http://localhost:5173
```

## Project Structure
frontend/src/
├── App.jsx              # Root — renders all pages + floating chatbot
├── main.jsx             # React root mount
└── pages/
├── Home.jsx         # Hero, tagline, CTA buttons
├── Menu.jsx         # Full food menu sections
├── Events.jsx       # Upcoming events list
├── About.jsx        # Story, team, brewery info
├── Contact.jsx      # Address, phone, map, hours
├── Reservations.jsx # Reservation iframe (Toast)
└── Gallery.jsx      # Photo grid
└── components/
└── Chatbot.jsx      # Floating chat widget (talks to backend)

## What to Change & Where

| Change | Location |
|---|---|
| Menu items, prices | `pages/Menu.jsx` AND `HVBC_SYSTEM_PROMPT` in `backend/main.py` |
| Events | `pages/Events.jsx` AND `HVBC_SYSTEM_PROMPT` in `backend/main.py` |
| Hours, contact info | `pages/Contact.jsx` AND `HVBC_SYSTEM_PROMPT` in `backend/main.py` |
| Hero text / homepage | `pages/Home.jsx` |
| Gallery photos | `pages/Gallery.jsx` |
| Chatbot personality | Guidelines section of `HVBC_SYSTEM_PROMPT` in `backend/main.py` |
| Site colors, fonts | CSS variables at top of `App.jsx` |
| Chatbot UI | `components/Chatbot.jsx` |

## Design System
- **Primary dark:** `#1a0f00`
- **Gold accent:** `#c9993a`
- **Background:** `#fdf6e3`
- **Fonts:** Playfair Display (headings) + Source Serif 4 (body)
- **Theme:** Modern craft brewery — dark, warm, gold accents. Same palette as chatbot.
- Navigation: fixed top bar, dark background, gold logo, smooth scroll between sections

## Key Notes
- Website is a **single-page app** — all pages render in one HTML file, navigation updates the view
- Chatbot is a **floating widget** — fixed bottom-right, appears on every page
- Backend is only used by the chatbot — the rest of the site is static
- CORS is `allow_origins=["*"]` — restrict before production
- Reservation page embeds the existing Toast link: `https://tables.toasttab.com/restaurants/6d5fbda7-7e07-480b-822a-69591ad0573f/findTime`

## Deployment
1. Deploy backend → Railway or Render (set `ANTHROPIC_API_KEY` env var)
2. Deploy frontend → Vercel or Netlify (update `API_URL` in `Chatbot.jsx`)
3. Share the Vercel/Netlify URL with HVBC to embed or replace their Wix site