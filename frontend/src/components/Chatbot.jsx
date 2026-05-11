import { useState, useRef, useEffect } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const SUGGESTED_QUESTIONS = [
  "What are your hours?",
  "Do you have vegetarian options?",
  "Tell me about the Mt. Nittany Challenge!",
  "What's on the kids menu?",
  "How do I make a reservation?",
  "What events are coming up?",
];

// ── Markdown-lite renderer ────────────────────────────────────────────────────
// Handles **bold**, bullet lists (- / •), numbered lists, paragraphs.

function parseInline(text) {
  const parts = text.split(/(\*\*[^*\n]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part
  );
}

function MessageContent({ text }) {
  const lines = text.split("\n");
  const elements = [];
  let listBuffer = [];
  let listType = null; // "ul" | "ol"

  const flushList = () => {
    if (!listBuffer.length) return;
    const Tag = listType;
    elements.push(
      <Tag key={`list-${elements.length}`} className="chat-md-list">
        {listBuffer.map((item, i) => <li key={i}>{item}</li>)}
      </Tag>
    );
    listBuffer = [];
    listType = null;
  };

  lines.forEach((line, idx) => {
    const bullet   = line.match(/^[-•]\s+(.+)/);
    const numbered = line.match(/^\d+\.\s+(.+)/);

    if (bullet) {
      if (listType === "ol") flushList();
      listType = "ul";
      listBuffer.push(parseInline(bullet[1]));
    } else if (numbered) {
      if (listType === "ul") flushList();
      listType = "ol";
      listBuffer.push(parseInline(numbered[1]));
    } else {
      flushList();
      if (line.trim()) {
        elements.push(<p key={idx} className="chat-md-p">{parseInline(line)}</p>);
      }
    }
  });
  flushList();

  return <div className="chat-md">{elements}</div>;
}

// ── Sub-components ────────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="chat-message chat-bot-message chat-typing">
      <div className="chat-avatar">🍺</div>
      <div className="chat-bubble">
        <span className="chat-dot" />
        <span className="chat-dot" />
        <span className="chat-dot" />
      </div>
    </div>
  );
}

function ChatMessage({ role, content }) {
  const isBot = role === "assistant";
  return (
    <div className={`chat-message ${isBot ? "chat-bot-message" : "chat-user-message"}`}>
      {isBot && <div className="chat-avatar">🍺</div>}
      <div className="chat-bubble">
        {isBot ? <MessageContent text={content} /> : content}
      </div>
      {!isBot && <div className="chat-avatar chat-user-avatar">👤</div>}
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function Chatbot() {
  const [open,    setOpen]    = useState(false);
  const [closing, setClosing] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hey there! Welcome to Happy Valley Brewing Company! 🍺 I'm your virtual taproom guide. Ask me anything — our menu, hours, upcoming events, or the legendary Mt. Nittany Challenge. What can I pour for you today?",
    },
  ]);
  const [input,   setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
  const [unread,  setUnread]  = useState(0);

  const bottomRef   = useRef(null);
  const textareaRef = useRef(null);

  // Scroll to bottom on new messages / typing state
  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  // Focus textarea and clear unread when opening
  useEffect(() => {
    if (open) {
      setUnread(0);
      const t = setTimeout(() => textareaRef.current?.focus(), 60);
      return () => clearTimeout(t);
    }
  }, [open]);

  // Increment unread badge when a bot reply arrives while widget is closed
  useEffect(() => {
    const last = messages[messages.length - 1];
    if (last?.role === "assistant" && messages.length > 1 && !open) {
      setUnread((n) => n + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages]);

  const handleOpen = () => setOpen(true);

  const handleClose = () => {
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 190);
  };

  const resizeTextarea = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 100) + "px";
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    resizeTextarea();
  };

  const sendMessage = async (text) => {
    const userText = (text !== undefined ? text : input).trim();
    if (!userText || loading) return;

    const history = messages.map((m) => ({ role: m.role, content: m.content }));
    setMessages((prev) => [...prev, { role: "user", content: userText }]);
    setInput("");
    // Reset textarea height after clearing
    setTimeout(() => {
      if (textareaRef.current) textareaRef.current.style.height = "auto";
    }, 0);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText, history }),
      });
      if (!res.ok) throw new Error("Server error");
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setError("Couldn't reach the taproom server. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <style>{`
        /* ── Launcher bubble ────────────────────────────────────────── */
        .chat-launcher {
          position: fixed;
          bottom: 28px;
          right: 28px;
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: var(--color-dark);
          border: 2px solid var(--color-gold);
          box-shadow: 0 4px 20px rgba(0,0,0,0.38);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 26px;
          transition: transform 0.2s, box-shadow 0.2s;
          z-index: 1000;
        }
        .chat-launcher:hover {
          transform: scale(1.08);
          box-shadow: 0 6px 28px rgba(0,0,0,0.48);
        }
        .chat-launcher:active { transform: scale(0.95); }

        /* Unread badge */
        .chat-unread {
          position: absolute;
          top: -3px;
          right: -3px;
          min-width: 20px;
          height: 20px;
          background: #c0392b;
          border: 2px solid var(--color-dark);
          border-radius: 10px;
          font-size: 0.62rem;
          font-weight: 700;
          color: #fff;
          font-family: var(--font-body);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 4px;
          animation: chatBadgePop 0.22s cubic-bezier(0.34,1.56,0.64,1);
        }
        @keyframes chatBadgePop {
          from { transform: scale(0); }
          to   { transform: scale(1); }
        }

        /* ── Widget panel ───────────────────────────────────────────── */
        .chat-widget {
          position: fixed;
          bottom: 100px;
          right: 28px;
          width: 380px;
          height: 540px;
          display: flex;
          flex-direction: column;
          background: var(--color-bg);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 16px 56px rgba(0,0,0,0.28), 0 0 0 1px #8b6914;
          z-index: 999;
          transform-origin: bottom right;
        }
        .chat-opening {
          animation: chatSlideIn 0.22s cubic-bezier(0.34,1.45,0.64,1) forwards;
        }
        .chat-closing {
          animation: chatSlideOut 0.19s ease forwards;
        }
        @keyframes chatSlideIn {
          from { opacity: 0; transform: scale(0.84) translateY(18px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes chatSlideOut {
          from { opacity: 1; transform: scale(1) translateY(0); }
          to   { opacity: 0; transform: scale(0.84) translateY(18px); }
        }

        /* ── Header ─────────────────────────────────────────────────── */
        .chat-header {
          background: var(--color-dark);
          padding: 13px 14px 11px;
          border-bottom: 2px solid var(--color-gold);
          position: relative;
          overflow: hidden;
          flex-shrink: 0;
        }
        .chat-header::before {
          content: '';
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            45deg, transparent, transparent 10px,
            rgba(201,153,58,0.04) 10px, rgba(201,153,58,0.04) 20px
          );
        }
        .chat-header-inner {
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .chat-logo-badge {
          width: 38px; height: 38px;
          background: var(--color-gold);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
          flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(201,153,58,0.38);
        }
        .chat-header-text { flex: 1; min-width: 0; }
        .chat-header-title {
          font-family: var(--font-heading);
          font-weight: 900;
          font-size: 0.95rem;
          color: #f5e6c8;
          letter-spacing: 0.02em;
          line-height: 1.1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .chat-header-sub {
          display: flex;
          align-items: center;
          gap: 5px;
          font-family: var(--font-body);
          font-size: 0.62rem;
          color: var(--color-gold);
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-top: 3px;
        }
        .chat-online-dot {
          width: 6px; height: 6px;
          background: #4caf50;
          border-radius: 50%;
          flex-shrink: 0;
          animation: chatPulse 2.4s ease-in-out infinite;
        }
        @keyframes chatPulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.35; }
        }
        .chat-close-btn {
          background: none;
          border: none;
          color: #7a6040;
          cursor: pointer;
          padding: 6px;
          border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.14s, color 0.14s;
          flex-shrink: 0;
          margin-left: auto;
        }
        .chat-close-btn:hover { background: rgba(201,153,58,0.12); color: #f5e6c8; }
        .chat-close-btn svg { width: 14px; height: 14px; }

        /* ── Messages ───────────────────────────────────────────────── */
        .chat-messages {
          flex: 1;
          overflow-y: auto;
          padding: 14px 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: var(--color-bg);
        }
        .chat-messages::-webkit-scrollbar { width: 4px; }
        .chat-messages::-webkit-scrollbar-track { background: transparent; }
        .chat-messages::-webkit-scrollbar-thumb { background: #d4b896; border-radius: 2px; }

        .chat-message {
          display: flex;
          align-items: flex-end;
          gap: 7px;
          animation: chatFadeUp 0.18s ease;
        }
        @keyframes chatFadeUp {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .chat-user-message { flex-direction: row-reverse; }

        .chat-avatar {
          width: 28px; height: 28px;
          background: var(--color-dark);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 13px;
          flex-shrink: 0;
          border: 1.5px solid var(--color-gold);
        }
        .chat-user-avatar {
          background: var(--color-gold);
          border-color: #8b6914;
          font-size: 12px;
        }

        .chat-bubble {
          max-width: 80%;
          padding: 9px 12px;
          border-radius: 16px;
          font-family: var(--font-body);
          font-size: 0.84rem;
          line-height: 1.55;
          color: #2c1a00;
        }
        .chat-bot-message .chat-bubble {
          background: #fff;
          border-bottom-left-radius: 4px;
          box-shadow: 0 1px 5px rgba(0,0,0,0.07);
          border: 1px solid #e8d5b0;
        }
        .chat-user-message .chat-bubble {
          background: var(--color-dark);
          color: #f5e6c8;
          border-bottom-right-radius: 4px;
          box-shadow: 0 1px 5px rgba(0,0,0,0.18);
        }

        /* Markdown content */
        .chat-md { display: flex; flex-direction: column; gap: 5px; }
        .chat-md-p { margin: 0; }
        .chat-md-list { margin: 0; padding-left: 15px; display: flex; flex-direction: column; gap: 2px; }
        .chat-md-list li { line-height: 1.5; }
        .chat-md strong { font-weight: 600; color: #1a0f00; }

        /* ── Typing indicator ───────────────────────────────────────── */
        .chat-typing .chat-bubble {
          display: flex;
          gap: 5px;
          align-items: center;
          padding: 12px 14px;
        }
        .chat-dot {
          width: 6px; height: 6px;
          background: var(--color-gold);
          border-radius: 50%;
          animation: chatBounce 1.2s infinite;
        }
        .chat-dot:nth-child(2) { animation-delay: 0.2s; }
        .chat-dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes chatBounce {
          0%, 60%, 100% { transform: translateY(0); }
          30%           { transform: translateY(-5px); }
        }

        /* ── Error bar ──────────────────────────────────────────────── */
        .chat-error-bar {
          display: flex;
          align-items: center;
          gap: 8px;
          background: #fff4f4;
          border-top: 1px solid #facccc;
          color: #b52a2a;
          font-family: var(--font-body);
          font-size: 0.75rem;
          padding: 7px 12px;
          flex-shrink: 0;
        }
        .chat-error-bar span { flex: 1; }
        .chat-error-dismiss {
          background: none;
          border: none;
          color: #b52a2a;
          cursor: pointer;
          font-size: 0.85rem;
          padding: 0 2px;
          opacity: 0.55;
          line-height: 1;
          transition: opacity 0.12s;
        }
        .chat-error-dismiss:hover { opacity: 1; }

        /* ── Suggestions ────────────────────────────────────────────── */
        .chat-suggestions {
          padding: 8px 12px 6px;
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          background: var(--color-bg);
          border-top: 1px solid #e8d5b0;
          flex-shrink: 0;
        }
        .chat-suggestions-label {
          width: 100%;
          font-family: var(--font-body);
          font-size: 0.61rem;
          text-transform: uppercase;
          letter-spacing: 0.13em;
          color: #b09a72;
          margin-bottom: 2px;
        }
        .chat-chip {
          background: transparent;
          border: 1px solid rgba(201,153,58,0.5);
          color: #7a5c20;
          font-family: var(--font-body);
          font-size: 0.71rem;
          padding: 4px 10px;
          border-radius: 20px;
          cursor: pointer;
          transition: background 0.14s, border-color 0.14s, color 0.14s;
        }
        .chat-chip:hover {
          background: var(--color-gold);
          border-color: var(--color-gold);
          color: #1a0f00;
        }

        /* ── Input area ─────────────────────────────────────────────── */
        .chat-input-area {
          padding: 10px 12px 12px;
          background: var(--color-dark);
          display: flex;
          gap: 8px;
          align-items: flex-end;
          border-top: 2px solid var(--color-gold);
          flex-shrink: 0;
        }
        .chat-textarea {
          flex: 1;
          background: #2c1a00;
          border: 1px solid #5a3e1b;
          border-radius: 8px;
          color: #f5e6c8;
          font-family: var(--font-body);
          font-size: 0.84rem;
          padding: 8px 11px;
          resize: none;
          outline: none;
          min-height: 36px;
          max-height: 100px;
          overflow-y: auto;
          transition: border-color 0.18s;
          line-height: 1.45;
        }
        .chat-textarea::placeholder { color: #6a5030; }
        .chat-textarea:focus { border-color: var(--color-gold); }

        .chat-send-btn {
          width: 36px; height: 36px;
          background: var(--color-gold);
          border: none;
          border-radius: 8px;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.15s, transform 0.12s;
          flex-shrink: 0;
        }
        .chat-send-btn:hover:not(:disabled) { background: #e0b04a; transform: scale(1.07); }
        .chat-send-btn:active:not(:disabled) { transform: scale(0.95); }
        .chat-send-btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .chat-send-btn svg { width: 15px; height: 15px; fill: var(--color-dark); }

        /* ── Mobile ─────────────────────────────────────────────────── */
        /* Raise launcher high enough that it clears the footer when scrolled down */
        @media (max-width: 900px) {
          .chat-launcher { bottom: 20px; right: 20px; }
          .chat-widget   { bottom: 92px; right: 20px; }
        }
        @media (max-width: 440px) {
          .chat-widget   { width: calc(100vw - 24px); right: 12px; bottom: 88px; height: 480px; }
          .chat-launcher { right: 12px; bottom: 16px; }
        }
      `}</style>

      {/* ── Launcher ── */}
      <button
        className="chat-launcher"
        onClick={() => (open ? handleClose() : handleOpen())}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="#c9993a" strokeWidth="2.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          "🍺"
        )}
        {!open && unread > 0 && (
          <span className="chat-unread">{unread > 9 ? "9+" : unread}</span>
        )}
      </button>

      {/* ── Widget ── */}
      {open && (
        <div className={`chat-widget ${closing ? "chat-closing" : "chat-opening"}`}>

          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-inner">
              <div className="chat-logo-badge">🍺</div>
              <div className="chat-header-text">
                <div className="chat-header-title">Happy Valley Brewing Co.</div>
                <div className="chat-header-sub">
                  <span className="chat-online-dot" />
                  Virtual Taproom Guide
                </div>
              </div>
              <button className="chat-close-btn" onClick={handleClose} aria-label="Close chat">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="chat-messages">
            {messages.map((m, i) => (
              <ChatMessage key={i} role={m.role} content={m.content} />
            ))}
            {loading && <TypingIndicator />}
            <div ref={bottomRef} />
          </div>

          {/* Error */}
          {error && (
            <div className="chat-error-bar">
              <span>⚠️ {error}</span>
              <button className="chat-error-dismiss" onClick={() => setError(null)}>✕</button>
            </div>
          )}

          {/* Suggestions — only shown before the first user message */}
          {messages.length <= 1 && (
            <div className="chat-suggestions">
              <span className="chat-suggestions-label">Quick questions</span>
              {SUGGESTED_QUESTIONS.map((q) => (
                <button key={q} className="chat-chip" onClick={() => sendMessage(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="chat-input-area">
            <textarea
              ref={textareaRef}
              className="chat-textarea"
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKey}
              placeholder="Ask about our menu, hours, events…"
              rows={1}
              disabled={loading}
            />
            <button
              className="chat-send-btn"
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              <svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
            </button>
          </div>

        </div>
      )}
    </>
  );
}
