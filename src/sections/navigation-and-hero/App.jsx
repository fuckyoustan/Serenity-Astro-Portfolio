import React, { useState, useRef, useEffect } from "react";
import { Application } from "@splinetool/runtime";
import source from "./sourceData.json";
import icons from "./docIcons.json";
const remote = (p) => (p.startsWith("http") ? p : `https://resend.com${p}`);
function Cube() {
  const ref = useRef();
  const [desktop, setDesktop] = useState(() => window.innerWidth >= 1024);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const update = () => setDesktop(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!desktop) return;
    let disposed = false;
    let app = new Application(ref.current, {
      renderMode: "continuous",
      renderer: "webgl",
    });
    app
      .load(
        "https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/cube.splinecode",
      )
      .then(() => {
        if (!disposed) window.heroScene = app;
      })
      .catch(console.error);
    return () => {
      disposed = true;
      app.dispose();
    };
  }, [desktop]);
  return desktop ? (
    <div className="cube">
      <canvas ref={ref} aria-label="Interactive three dimensional cube" />
      <a className="spline-credit" href="https://spline.design">
        Made with Spline
      </a>
    </div>
  ) : null;
}
const assetFor = (link) => {
  const p = new URL(link.image, "https://resend.com").searchParams.get("url");
  return (
    "https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/" +
    p.split("/").pop()
  );
};
function Menu({ name }) {
  const links = source.menus[name].links;
  return (
    <div key={name} className={"dropdown-content " + name.toLowerCase()}>
      <div className="menu-links">
        {links
          .filter((x) => x.text && !x.image)
          .map((x) => (
            <a key={x.href} href={remote(x.href)}>
              {x.text}
            </a>
          ))}
      </div>
      <div className="menu-cards">
        {links
          .filter((x) => x.image)
          .map((x) => (
            <a href={remote(x.href)} className="menu-card" key={x.text}>
              <img src={assetFor(x)} alt="" />
              <span>
                {x.text.split("\n").map((t, i) => (
                  <React.Fragment key={i}>
                    {t}
                    {i === 0 && <br />}
                  </React.Fragment>
                ))}
              </span>
            </a>
          ))}
        {name === "Docs" && (
          <div className="docs-icons">
            {icons.map((x) => (
              <a
                aria-label={x.href.slice(1)}
                title={x.href.slice(1)}
                href={remote(x.href)}
                key={x.href}
                dangerouslySetInnerHTML={{ __html: x.svg }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default function App() {
  const [active, setActive] = useState(null),
    [present, setPresent] = useState(null),
    [mobile, setMobile] = useState(false),
    [scrolled, setScrolled] = useState(false);
  const timer = useRef();
  useEffect(() => {
    if (active) {
      setPresent(active);
      return;
    }
    const id = setTimeout(() => setPresent(null), 150);
    return () => clearTimeout(id);
  }, [active]);
  const open = (n) => {
    clearTimeout(timer.current);
    setActive(n);
  };
  const leave = () => {
    timer.current = setTimeout(() => setActive(null), 140);
  };
  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") {
        setActive(null);
        setMobile(false);
      }
    };
    const scroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
    };
  }, []);
  return (
    <div
      id="reconstruction"
      onPointerDown={(e) => {
        if (!e.target.closest("header")) setActive(null);
      }}
    >
      <header
        className={
          (active || scrolled ? "solid " : "") + (mobile ? "mobile-open" : "")
        }
        onMouseLeave={leave}
      >
        <div className="header-inner">
          <a
            href="https://resend.com/home"
            aria-label="Resend"
            className="brand"
            dangerouslySetInnerHTML={{ __html: source.logo }}
          />
          <div className="nav-links">
            {Object.keys(source.menus).map((n, i) => (
              <button
                key={n}
                aria-expanded={active === n}
                aria-controls="navigation-dropdown"
                onMouseEnter={() => open(n)}
                onFocus={() => open(n)}
                onClick={() => open(active === n ? null : n)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    document.querySelector(".dropdown a")?.focus();
                  }
                  if (e.key === "ArrowRight")
                    e.currentTarget.nextElementSibling?.focus();
                  if (e.key === "ArrowLeft")
                    e.currentTarget.previousElementSibling?.focus();
                }}
              >
                {n}
                <svg viewBox="0 0 24 24" width="14" height="14">
                  <path
                    d="m5 9 7 7 7-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              </button>
            ))}
            <a
              href="https://resend.com/pricing"
              onMouseEnter={() => setActive(null)}
            >
              Pricing
            </a>
          </div>
          <div className="account">
            <a href="https://resend.com/login" className="login">
              Log in
            </a>
            <a href="https://resend.com/signup" className="button small">
              Get started
            </a>
          </div>
          <button
            className="mobile-toggle"
            aria-label="menu"
            aria-expanded={mobile}
            onClick={() => {
              setMobile(!mobile);
              setActive(null);
            }}
          >
            {mobile ? "×" : "☰"}
          </button>
        </div>
        {present && (
          <nav
            id="navigation-dropdown"
            aria-label={present}
            className={
              "dropdown " +
              (["Features", "AI"].includes(present) ? "wide " : "") +
              (!active ? "closing" : "")
            }
            onMouseEnter={() => clearTimeout(timer.current)}
          >
            <Menu name={present} />
          </nav>
        )}
        {mobile && (
          <div className="mobile-menu">
            {active ? (
              <>
                <button className="mobile-back" onClick={() => setActive(null)}>
                  ← {active}
                </button>
                <Menu name={active} />
              </>
            ) : (
              <>
                <div className="mobile-account">
                  <a className="button" href="https://resend.com/signup">
                    Get started
                  </a>
                  <a href="https://resend.com/login">Log in</a>
                </div>
                {Object.keys(source.menus).map((n) => (
                  <button
                    className="mobile-item"
                    key={n}
                    onClick={() => setActive(n)}
                  >
                    {n}
                    <span>→</span>
                  </button>
                ))}
                <a className="mobile-item" href="https://resend.com/pricing">
                  Pricing
                </a>
              </>
            )}
          </div>
        )}
      </header>
      <div className="hero">
        <img
          src="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/bg-hero.jpg"
          className="floor"
          alt=""
        />
        <section className="hero-container">
          <div className="hero-row">
            <div className="mobile-cube">
              <video
                autoPlay
                loop
                muted
                playsInline
                src="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/cube.mp4"
                poster="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/cube-fallback.jpg"
              />
            </div>
            <div className="hero-copy">
              <a className="announcement" href="https://resend.com/forward">
                <span>
                  Join us at Resend Forward <b>›</b>
                </span>
              </a>
              <h1>
                Email for
                <br />
                developers
              </h1>
              <p>
                The best way to reach humans instead of spam folders. Deliver
                transactional and marketing emails at scale.
              </p>
              <div className="actions">
                <a className="button" href="https://resend.com/signup">
                  Get started
                </a>
                <a href="https://resend.com/docs" className="documentation">
                  Documentation
                </a>
              </div>
            </div>
            <Cube />
            <img
              src="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/bg-light.avif"
              className="light-ray"
              alt=""
            />
          </div>
        </section>
      </div>
      <div className="section-end" />
    </div>
  );
}
