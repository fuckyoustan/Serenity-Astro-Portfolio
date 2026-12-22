import { useState, useRef } from "react";
import templates from "./templates.json";

function Icon({ type }) {
  const shapes = {
    desktop: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M9 21h6m-3-4v4" />
      </>
    ),
    mobile: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M11 18h2" />
      </>
    ),
    moon: <path d="M20 15.5A9 9 0 0 1 8.5 4 9 9 0 1 0 20 15.5Z" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
  };
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes[type]}
    </svg>
  );
}
function Toggle({ label, checked, onChange, types }) {
  return (
    <button
      className="toggle"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
    >
      {types.map((t, i) => (
        <span key={t} className={Number(checked) === i ? "chosen" : ""}>
          <Icon type={t} />
        </span>
      ))}
    </button>
  );
}
const Chevron = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <path d="m9 5 7 7-7 7" />
  </svg>
);
export default function App() {
  const [tab, setTab] = useState(0),
    [mobile, setMobile] = useState(false),
    [light, setLight] = useState(false);
  const pre = useRef(null);
  const t = templates[tab];
  function changeTab(i) {
    setTab(i);
    if (pre.current) {
      pre.current.scrollTop = 0;
      pre.current.scrollLeft = 0;
    }
  }
  return (
    <div>
      <section className="react-section">
        <video
          className="react-video"
          width="170"
          height="170"
          autoPlay
          loop
          muted
          playsInline
          poster="https://assets.21st.dev/42nd/studio/e1606f437e4edc2f200d2b12937c8b1a4c6c1ab214133a8cf401c91f01ade807/assets/react.jpg"
          src="https://assets.21st.dev/42nd/studio/e1606f437e4edc2f200d2b12937c8b1a4c6c1ab214133a8cf401c91f01ade807/assets/react.mp4"
        />
        <h1>Develop emails using React</h1>
        <p className="intro">
          Create beautiful templates without having to deal with &lt;table&gt;
          layouts and HTML.
          <br className="desktop-break" /> Powered by react-email, our open
          source component library.
        </p>
        <div className="actions">
          <a className="primary" href="https://resend.com/signup">
            Get started <Chevron />
          </a>
          <a className="docs" href="https://react.email/docs">
            Check the docs <Chevron />
          </a>
        </div>
        <div className="editor">
          <header className="toolbar">
            <div className="traffic">
              <i />
              <i />
              <i />
            </div>
            <div className="toggles">
              <Toggle
                label="Email view mode"
                checked={mobile}
                onChange={setMobile}
                types={["desktop", "mobile"]}
              />
              <Toggle
                label="Email appearance mode"
                checked={light}
                onChange={setLight}
                types={["moon", "sun"]}
              />
            </div>
          </header>
          <div className="editor-body">
            <aside>
              <div role="tablist" aria-orientation="vertical">
                {templates.map((item, i) => (
                  <button
                    key={item.name}
                    role="tab"
                    aria-selected={tab === i}
                    tabIndex={tab === i ? 0 : -1}
                    onKeyDown={(e) => {
                      if (
                        ["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)
                      ) {
                        e.preventDefault();
                        let n =
                          e.key === "Home"
                            ? 0
                            : e.key === "End"
                              ? 3
                              : (i + (e.key === "ArrowDown" ? 1 : 3)) % 4;
                        changeTab(n);
                        e.currentTarget.parentElement.children[n].focus();
                      }
                    }}
                    onClick={() => changeTab(i)}
                  >
                    <span aria-hidden="true" className="ts-icon">
                      <b>TS</b>
                    </span>
                    {item.name}
                  </button>
                ))}
              </div>
            </aside>
            <div role="tabpanel" aria-label={t.name} className="panes">
              <pre
                ref={pre}
                className="code"
                dangerouslySetInnerHTML={{ __html: t.codeHTML }}
              />
              <div className="email-area">
                <div
                  className={`email ${mobile ? "mobile" : ""} ${light ? "light" : ""}`}
                >
                  <div
                    className="email-content"
                    dangerouslySetInnerHTML={{ __html: t.email }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
