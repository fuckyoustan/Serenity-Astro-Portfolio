import React, { useRef, useState, useEffect } from "react";
import icons from "./icons.json";
const commands = [
  ["Text", "T", ""],
  ["Title", "H₁", "#"],
  ["Subtitle", "H₂", "##"],
  ["Heading", "H₃", "###"],
  ["Bullet list", "☷", "-"],
  ["Numbered list", "☷", "1."],
  ["Quote", "☷", ">"],
  ["Code block", "▣", "```"],
  ["Button", "▣", ""],
  ["Divider", "―", ""],
  ["Section", "▤", ""],
  ["2 columns", "▥", ""],
  ["3 columns", "▥", ""],
  ["4 columns", "▥", ""],
];
function Icon({ type }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {type === "clock" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l4 3" />
        </>
      ) : type === "people" ? (
        <>
          <circle cx="12" cy="12" r="2" />
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="6" r="2" />
          <path d="M8 20c0-6 8-6 8 0H8ZM2 13c0-5 7-5 7-1m6 0c0-4 7-4 7 1" />
        </>
      ) : (
        <>
          <path d="m9 3 10 10-9 9-8-8L12 4M6 15h10M18 18q5 5 0 5t0-5" />
        </>
      )}
    </svg>
  );
}
export default function App() {
  const editor = useRef(null),
    saved = useRef(null),
    menuRef = useRef(null);
  const [menu, setMenu] = useState(null),
    [active, setActive] = useState(0),
    [empty, setEmpty] = useState(true);
  const list = commands.filter((c) =>
    c[0].toLowerCase().includes(menu?.query.toLowerCase() || ""),
  );
  useEffect(() => {
    function outside(e) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !editor.current.contains(e.target)
      )
        setMenu(null);
    }
    document.addEventListener("mousedown", outside);
    return () => document.removeEventListener("mousedown", outside);
  }, []);
  function input() {
    let el = editor.current;
    setEmpty(!el.innerText.trim());
    let selection = window.getSelection();
    if (!selection.rangeCount) return;
    let range = selection.getRangeAt(0);
    let text = range.startContainer.textContent.slice(0, range.startOffset);
    let match = text.match(/(?:^|\s)\/([^/]*)$/);
    if (match) {
      saved.current = range.cloneRange();
      let rect = range.getBoundingClientRect();
      if (!rect.width) {
        rect = range.startContainer.parentElement.getBoundingClientRect();
      }
      setMenu({ query: match[1], x: rect.left, y: rect.bottom });
      setActive(0);
    } else setMenu(null);
  }
  function choose(c) {
    let el = editor.current;
    el.focus();
    if (saved.current) {
      let s = getSelection(),
        r = saved.current.cloneRange();
      let count = (menu?.query.length || 0) + 1;
      r.setStart(r.startContainer, Math.max(0, r.startOffset - count));
      s.removeAllRanges();
      s.addRange(r);
      document.execCommand("delete");
    }
    let name = c[0];
    if (
      ["Title", "Subtitle", "Heading", "Text", "Quote", "Code block"].includes(
        name,
      )
    )
      document.execCommand(
        "formatBlock",
        false,
        {
          Title: "h1",
          Subtitle: "h2",
          Heading: "h3",
          Text: "p",
          Quote: "blockquote",
          "Code block": "pre",
        }[name],
      );
    else if (name === "Bullet list" || name === "Numbered list")
      document.execCommand(
        name === "Bullet list" ? "insertUnorderedList" : "insertOrderedList",
      );
    else if (name === "Divider") document.execCommand("insertHorizontalRule");
    else if (name === "Button")
      document.execCommand(
        "insertHTML",
        false,
        '<p><a class="email-button" href="#">Button</a></p><p><br></p>',
      );
    else if (name.includes("columns"))
      document.execCommand(
        "insertHTML",
        false,
        `<div class="columns" style="grid-template-columns:repeat(${parseInt(name)},1fr)">${Array.from({ length: parseInt(name) }, () => "<div><p><br></p></div>").join("")}</div><p><br></p>`,
      );
    else
      document.execCommand(
        "insertHTML",
        false,
        '<div class="email-section"><p><br></p></div><p><br></p>',
      );
    setMenu(null);
    setEmpty(false);
  }
  return (
    <div>
      <section id="email-editor">
        <video
          autoPlay
          loop
          muted
          playsInline
          width="170"
          height="170"
          poster="https://assets.21st.dev/42nd/studio/9f5739d5725bca66c5674d998981d04db7f904151944087c85adc63bdcc3840e/assets/3d-broadcast-fallback.jpg"
          src="https://assets.21st.dev/42nd/studio/9f5739d5725bca66c5674d998981d04db7f904151944087c85adc63bdcc3840e/assets/3d-broadcast.mp4"
        />
        <h2>Write using a delightful editor</h2>
        <p className="description">
          A modern editor that makes it easy for anyone to write, format, and
          send emails.
          <br />
          Visually build your email and change the design by adding custom
          styles.
        </p>
        <div className="demo">
          <div className="frame">
            <i className="glow" />
            <div className="bar">
              <div className="styles">
                <Icon />
                Styles
              </div>
              <span className="newsletter">Weekly Acme Newsletter</span>
              <div className="actions">
                <span className="time">
                  <Icon type="clock" />a day ago
                </span>
                <div className="test">Test</div>
                <div className="send">Send</div>
              </div>
            </div>
            <div className="envelope">
              <div className="fields">
                <div className="field">
                  <span>From</span>
                  <span>your.name@acme.com</span>
                </div>
                <div className="field">
                  <span>To</span>
                  <span className="pill">
                    <Icon type="people" />
                    Newsletter <span>Subscribers</span>
                  </span>
                </div>
                <div className="field">
                  <span>Subject</span>
                  <span>Weekly Newsletter</span>
                </div>
              </div>
            </div>
          </div>
          <div className="paper">
            <img
              src="https://assets.21st.dev/42nd/studio/9f5739d5725bca66c5674d998981d04db7f904151944087c85adc63bdcc3840e/assets/broadcast-email-header.webp"
              alt="Full-screen image"
            />
            <div className="writing">
              <div
                ref={editor}
                className={"editor " + (empty ? "empty" : "")}
                contentEditable
                suppressContentEditableWarning
                role="textbox"
                aria-label="Email content"
                onInput={input}
                onKeyDown={(e) => {
                  if (menu) {
                    if (e.key === "Escape") {
                      e.preventDefault();
                      setMenu(null);
                    }
                    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                      e.preventDefault();
                      setActive(
                        (active +
                          (e.key === "ArrowDown" ? 1 : -1) +
                          list.length) %
                          list.length,
                      );
                    }
                    if (e.key === "Enter" && list.length) {
                      e.preventDefault();
                      choose(list[active]);
                    }
                  }
                }}
              >
                <p>
                  <br />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {menu && list.length > 0 && (
        <div
          ref={menuRef}
          className="command-menu"
          style={{
            left: Math.min(menu.x, innerWidth - 270),
            top:
              menu.y + 340 > innerHeight
                ? Math.max(8, menu.y - 350)
                : menu.y - 3,
          }}
        >
          <div className="menu-scroll">
            {list.map((c, i) => (
              <React.Fragment key={c[0]}>
                {(i === 0 || c[0] === "Button") && (
                  <div className="group-label">
                    {i === 0 ? "Text" : "Layout"}
                  </div>
                )}
                <button
                  className={active === i ? "active" : ""}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(c)}
                >
                  <span
                    aria-hidden="true"
                    className="command-icon"
                    dangerouslySetInnerHTML={{ __html: icons[c[0]] }}
                  />
                  <span>{c[0]}</span>
                  {c[2] && <kbd>{c[2]}</kbd>}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
