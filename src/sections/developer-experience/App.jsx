import React, { useState, useEffect, useRef, useLayoutEffect } from "react";
import icons from "./icons.json";
const modes = ["delivered", "bounced", "complained"];
const types = ["delivered", "clicked", "opened", "complained", "bounced"];
const ids = [
  "13359f77-466e-436d-9cb2-ff0b0c9a8af4",
  "c3be1838-b80e-457a-9fc5-3abf49c3b33e",
  "a08045a6-122a-4e16-ace1-aa81df4278ac",
  "8e1d73b4-ebe1-485d-bce8-0d7044f1d879",
];
// crypto.randomUUID is missing outside secure contexts (e.g. the sandboxed catalog iframe).
const uuid = () =>
  globalThis.crypto?.randomUUID
    ? globalThis.crypto.randomUUID()
    : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
        (c ^ ((Math.random() * 16) >> (c / 4))).toString(16),
      );
function Icon({ name, size = 24 }) {
  return (
    <span
      className="icon"
      style={{ width: size, height: size }}
      dangerouslySetInnerHTML={{ __html: icons[name] || "" }}
    />
  );
}
function StatusIcon({ type }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      {type === "bounced" ? (
        <>
          <path d="M10.3 4.5 3 18a1.5 1.5 0 0 0 1.3 2h15.4a1.5 1.5 0 0 0 1.3-2L13.7 4.5a2 2 0 0 0-3.4 0Z" />
          <path d="M12 9v4m0 3v1" />
        </>
      ) : type === "clicked" ? (
        <path d="m3 3 17 7-7 3-3 7Z" />
      ) : type === "opened" ? (
        <>
          <rect x="3" y="6" width="18" height="14" rx="2" />
          <path d="m3 7 9 7 9-7" />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="9" />
          {type === "complained" ? (
            <path d="M12 7v6m0 3v1" />
          ) : (
            <path d="m8 12 3 3 5-7" />
          )}
        </>
      )}
    </svg>
  );
}
function Badge({ type }) {
  return <span className={"badge " + type}>{type}</span>;
}
function useTick(callback) {
  const ref = useRef(callback);
  ref.current = callback;
  useEffect(() => {
    let timer;
    function next() {
      timer = setTimeout(
        () => {
          if (!document.hidden) ref.current();
          next();
        },
        2000 + Math.random() * 3000,
      );
    }
    next();
    return () => clearTimeout(timer);
  }, []);
}
function useRowMotion(selector, distance, deps) {
  useLayoutEffect(() => {
    document.querySelectorAll(selector).forEach((e, i) => {
      if (i)
        e.animate(
          [
            { transform: `translateY(-${distance}px)` },
            { transform: "translateY(0)" },
          ],
          { duration: 550, easing: "cubic-bezier(.2,.8,.2,1)" },
        );
    });
  }, [deps]);
}
function TestDemo() {
  const [mode, setMode] = useState("delivered"),
    [open, setOpen] = useState(false),
    [active, setActive] = useState(0),
    [logs, setLogs] = useState(ids),
    [flash, setFlash] = useState(0);
  const root = useRef();
  const add = () => setLogs((v) => [uuid(), ...v].slice(0, 10));
  useTick(add);
  useRowMotion(".log", 32, logs);
  useEffect(() => {
    const close = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  function choose(i) {
    setMode(modes[i]);
    setOpen(false);
    root.current.querySelector("[role=combobox]").focus();
  }
  return (
    <div className="demo test-demo">
      <div className="test-controls" ref={root}>
        <div className="control-bar">
          <button
            role="combobox"
            aria-label="Select test mode"
            aria-expanded={open}
            aria-controls="test-options"
            aria-haspopup="listbox"
            className="selector"
            onClick={() => {
              setActive(modes.indexOf(mode));
              setOpen(!open);
            }}
            onKeyDown={(e) => {
              if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                e.preventDefault();
                setOpen(true);
                setActive((v) => (v + (e.key === "ArrowDown" ? 1 : 2)) % 3);
              }
              if (e.key === "Escape") setOpen(false);
              if (e.key === "Enter" && open) {
                e.preventDefault();
                choose(active);
              }
            }}
          >
            <Badge type={mode} />
            <span>{mode}@resend.dev</span>
            <svg width="14" height="14" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="m5 8 7 7 7-7 1.5 1.5L12 18 3.5 9.5Z"
              />
            </svg>
          </button>
          <button
            aria-label="Send test email"
            className="send"
            onClick={() => {
              add();
              setFlash((v) => v + 1);
            }}
          >
            <Icon name="Test mode" size={14} />
            Send
          </button>
        </div>
        {open && (
          <div role="listbox" id="test-options" className="options">
            {modes.map((m, i) => (
              <button
                key={m}
                role="option"
                aria-selected={m === mode}
                className={active === i ? "highlighted" : ""}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(i)}
              >
                {m === mode && <span className="check">✓</span>}
                <Badge type={m} />
                <span>{m}@resend.dev</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="logs" aria-live="polite">
        {logs.map((id) => (
          <div key={id} className="log">
            <pre>HTTP 200:</pre>
            <pre>
              {'{ "id": '}
              <span>"{id}"</span>
              {" }"}
            </pre>
          </div>
        ))}
      </div>
      <div className="test-fade" />
    </div>
  );
}
const pick = (a) => a[Math.floor(Math.random() * a.length)];
function event(type) {
  let email = pick([
    "sophia@gmail.com",
    "emma@figma.com",
    "ava@yahoo.com",
    "jackson@gmail.com",
    "lucas@xerox.com",
  ]);
  return {
    id: uuid(),
    type,
    email,
    subject: ["bounced", "complained"].includes(type)
      ? "Spam"
      : pick(["Welcome", "Get Started", "Magic Link", "Hello world"]),
    client: email.includes("gmail")
      ? "Gmail"
      : email.includes("yahoo")
        ? "Yahoo Mail"
        : pick(["Outlook", "Proton Mail"]),
    os: pick(["Windows", "macOS"]),
    time: new Date(),
  };
}
function Pill({ children, icon }) {
  return (
    <span className="pill">
      {icon && <Icon name={icon === "macOS" ? "Apple" : icon} size={14} />}{" "}
      {children}
    </span>
  );
}
function WebhookDemo() {
  const [items, setItems] = useState(() =>
    ["complained", "bounced", "clicked"].map(event),
  );
  useTick(() => setItems((v) => [event(pick(types)), ...v].slice(0, 6)));
  useRowMotion(".event", 166, items);
  return (
    <div className="demo webhook-demo">
      <div className="timeline-line" />
      <div className="events">
        {items.map((e) => (
          <div className="event" key={e.id}>
            <div className={"event-icon " + e.type}>
              <StatusIcon type={e.type} />
            </div>
            <div className="event-content">
              <div className="event-top">
                <Badge type={e.type} />
                <span className="time">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 6v6l5 3" />
                  </svg>
                  <span className="date">
                    {e.time.toLocaleDateString("en-US", {
                      month: "short",
                      day: "2-digit",
                    })}
                  </span>{" "}
                  {e.time.toLocaleTimeString("en-US", {
                    hour12: false,
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                </span>
              </div>
              <div className="event-details">
                <div>
                  {["clicked", "opened"].includes(e.type) ? "from" : "to"}{" "}
                  <Pill>{e.email}</Pill>{" "}
                  {e.type === "clicked"
                    ? "on"
                    : e.type === "complained"
                      ? "with feedback"
                      : e.type === "bounced"
                        ? "with type"
                        : "with subject"}
                  <Pill>{e.subject}</Pill>
                </div>
                <div className="agent">
                  on <span className="desktop">agent</span>
                  <Pill icon={e.client}>{e.client}</Pill>
                  <span className="desktop">running on</span>
                  <Pill icon={e.os}>{e.os}</Pill>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="webhook-fade" />
    </div>
  );
}
export default function App() {
  return (
    <div>
      <section id="developer-experience">
        <h1>
          First-class <br />
          developer experience
        </h1>
        <p className="intro">
          We are a team of engineers who love building tools for other
          engineers.
          <br className="desktop-break" /> Our goal is to create the email
          platform we've always wished we had — one that <em>just works</em>.
        </p>
        <div className="cards">
          <article className="card">
            <TestDemo />
            <div className="description">
              <Icon name="Test mode" />
              <h2>Test mode</h2>
              <p>
                Simulate events and experiment with our API without the risk of
                accidentally sending real emails to real people.
              </p>
              <a href="https://resend.com/docs/dashboard/emails/send-test-emails">
                Learn more
              </a>
            </div>
          </article>
          <article className="card">
            <WebhookDemo />
            <div className="description webhook-description">
              <Icon name="Modular webhooks" />
              <h2>Modular webhooks</h2>
              <p>
                Receive real-time notifications directly to your server. Every
                time an email is delivered, opened, bounces, or a link is
                clicked.
              </p>
              <a href="https://resend.com/docs/webhooks/introduction">
                Learn more
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
