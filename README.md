# 🍺 Happy Valley Brewing Co. — AI Chatbot

# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Overview

HVBC Chatbot is a restaurant assistant for **Happy Valley Brewing Company** (State College, PA).
- **Backend:** FastAPI (Python) — proxies requests to the Anthropic Claude API
- **Frontend:** React + Vite — chat UI with inline CSS

---

## Architecture

```
hvbc-chatbot/
├── backend/
│   ├── main.py            # FastAPI app — all routes + HVBC system prompt (all restaurant data lives here)
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── App.jsx        # Entire frontend — chat UI, state, fetch logic, inline CSS
    │   └── main.jsx       # React root mount
    ├── index.html
    ├── package.json
    └── vite.config.js
```

**Data flow:**
```
User types
  → React sendMessage()
  → POST /chat { message, history }
  → FastAPI builds messages array
  → Anthropic SDK call with HVBC_SYSTEM_PROMPT
  → reply → frontend state → rendered message
```

The conversation history is maintained **entirely on the frontend** as a React state array and sent with every request. The backend is fully stateless.

---

## Running the App

### Backend
```bash
cd backend
source venv/bin/activate          # activate virtual environment
export ANTHROPIC_API_KEY="sk-ant-..."   # required — get from console.anthropic.com
uvicorn main:app --reload
# Runs on http://localhost:8000
# Health check: http://localhost:8000/health
```

### Frontend
```bash
cd frontend
npm install        # first time only
npm run dev
# Runs on http://localhost:5173
```

Both must be running simultaneously in separate terminals.

---

## Key Files & What to Change

| What you want to change | Where to change it |
|---|---|
| Menu items, prices, hours | `HVBC_SYSTEM_PROMPT` in `backend/main.py` |
| Bot personality / tone | `HVBC_SYSTEM_PROMPT` guidelines section at the bottom |
| Chat UI colors, fonts, layout | `<style>` tag inside `frontend/src/App.jsx` |
| Suggested quick questions | `SUGGESTED_QUESTIONS` array at top of `App.jsx` |
| Welcome message | First item in `useState([...])` in `App.jsx` |
| API model | `model=` param in `client.messages.create()` in `main.py` |
| Backend port | `--port` flag in uvicorn command, and `API_URL` in `App.jsx` |

---

## Implementation Notes

- **All restaurant data** (menu, hours, events, policies, links) lives in `HVBC_SYSTEM_PROMPT` in `backend/main.py`. This is the single source of truth — update this string to change what the bot knows.
- **No external CSS files** — all styles are inside a `<style>` tag rendered in `App.jsx`.
- **Suggested chips** appear only when `messages.length <= 2` (first interaction only).
- **CORS** is set to `allow_origins=["*"]` — restrict to the actual domain before production deployment.
- **Model:** `claude-sonnet-4-20250514` hardcoded in `backend/main.py`.
- **No database** — conversation history is frontend state only, resets on page refresh.

---

## Common Tasks for Claude Code

**Add a new menu item:**
> "Add a new appetizer called 'Loaded Fries' for $11 with bacon, cheddar, and sour cream to the starters section of HVBC_SYSTEM_PROMPT in backend/main.py"

**Update hours:**
> "Update the hours in HVBC_SYSTEM_PROMPT — we're now open on Mondays from 4PM"

**Add a new suggested question chip:**
> "Add 'What beers do you have on tap?' to the SUGGESTED_QUESTIONS array in App.jsx"

**Change the color scheme:**
> "Change the gold accent color (#c9993a) to #d4a843 everywhere in App.jsx"

**Add a new event:**
> "Add a new event to HVBC_SYSTEM_PROMPT: Trivia Night every Wednesday at 7PM, free to play, prizes include gift cards"

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `ANTHROPIC_API_KEY` | ✅ Yes | Get from https://console.anthropic.com |

---

## Deployment (Next Step)

| Layer | Recommended Service | Free Tier |
|---|---|---|
| Backend | Railway.app or Render.com | ✅ Yes |
| Frontend | Vercel or Netlify | ✅ Yes |
| Embed on Wix | HTML embed widget → deployed frontend URL | — |

Before deploying:
1. Set `ANTHROPIC_API_KEY` as an environment variable on the hosting platform
2. Update `API_URL` in `App.jsx` to the deployed backend URL
3. Restrict CORS in `main.py` to your frontend domain
