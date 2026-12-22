import React, { useState, useEffect, useRef } from "react";
const asset =
  "https://assets.21st.dev/42nd/studio/0178e390ba6b46b5091c1d287352729c00a592f5852cf4cae657a2b9b1b76a39/assets/";
const clipboardIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path
      d="M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v5H9z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);
function Svg({ html, ...props }) {
  return <span {...props} dangerouslySetInnerHTML={{ __html: html }} />;
}
function keyboard(e, items, index, select) {
  let n;
  if (e.key === "ArrowRight") n = (index + 1) % items.length;
  if (e.key === "ArrowLeft") n = (index - 1 + items.length) % items.length;
  if (e.key === "Home") n = 0;
  if (e.key === "End") n = items.length - 1;
  if (n !== undefined) {
    e.preventDefault();
    select(n);
    e.currentTarget.parentElement.children[n].focus();
  }
}
export default function App() {
  const [data, setData] = useState([]),
    [language, setLanguage] = useState(0),
    [variant, setVariant] = useState(0),
    [copied, setCopied] = useState(false);
  const video = useRef(null);
  const timer = useRef();
  useEffect(() => {
    fetch(
      "https://assets.21st.dev/42nd/studio/0178e390ba6b46b5091c1d287352729c00a592f5852cf4cae657a2b9b1b76a39/examples.json",
    )
      .then((r) => r.json())
      .then(setData);
  }, []);
  if (!data.length) return <div />;
  let group = data[language],
    example = group.variants[variant];
  const chooseLanguage = (i) => {
    setLanguage(i);
    setVariant(0);
    setCopied(false);
  };
  const chooseVariant = (i) => {
    setVariant(i);
    setCopied(false);
  };
  async function copy() {
    const el = document.createElement("div");
    el.innerHTML = example.code;
    const code = [...el.children]
      .map((line) => {
        line.firstElementChild?.remove();
        return line.textContent.replace(/\n$/, "");
      })
      .join("\n");
    await navigator.clipboard.writeText(code);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }
  return (
    <div>
      <section id="integrate">
        <video
          ref={video}
          autoPlay
          muted
          playsInline
          width="170"
          height="170"
          poster={asset + "3d-integrate-night-fallback.jpg"}
          src={asset + "3d-integrate-night.mp4"}
        />
        <h2>
          Integrate <span>tonight</span>
        </h2>
        <p>
          A simple, elegant interface so you can start sending emails in
          minutes. It fits right into your code with SDKs for your favorite
          programming languages.
        </p>
        <div className="examples">
          <div className="language-scroll">
            <div
              className="languages"
              role="tablist"
              aria-label="Programming language"
            >
              {data.map((item, i) => (
                <button
                  key={item.name}
                  role="tab"
                  aria-selected={i === language}
                  tabIndex={i === language ? 0 : -1}
                  onClick={() => chooseLanguage(i)}
                  onKeyDown={(e) => keyboard(e, data, language, chooseLanguage)}
                >
                  <Svg className="language-icon" html={item.icon} />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="code-card">
            <div className="shine top" />
            <div className="shine bottom" />
            <header>
              <div className="frameworks" role="tablist" aria-label="Framework">
                {group.variants.map((item, i) => (
                  <button
                    key={item.name}
                    role="tab"
                    title={item.name}
                    aria-selected={i === variant}
                    tabIndex={i === variant ? 0 : -1}
                    onClick={() => chooseVariant(i)}
                    onKeyDown={(e) =>
                      keyboard(e, group.variants, variant, chooseVariant)
                    }
                  >
                    <Svg className="framework-icon" html={item.icon} />
                    {item.name}
                  </button>
                ))}
              </div>
              <div className="copy-wrap">
                <button
                  className="copy"
                  aria-label="Copy to clipboard"
                  onClick={copy}
                >
                  {copied ? <span className="check">✓</span> : clipboardIcon}
                </button>
                <span className="tooltip" role="tooltip">
                  {copied ? "Copied" : "Copy to clipboard"}
                </span>
              </div>
            </header>
            <div role="tabpanel" tabIndex="0" className="panel">
              <div className="code-scroll" key={language + "-" + variant}>
                <pre dangerouslySetInnerHTML={{ __html: example.code }} />
              </div>
              <footer>
                {example.links.map((link) => (
                  <a
                    key={link.text}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Svg html={link.icon} />
                    {link.text}
                  </a>
                ))}
              </footer>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
