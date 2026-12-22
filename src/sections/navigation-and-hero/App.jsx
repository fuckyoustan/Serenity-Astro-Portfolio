import React, { useState, useRef, useEffect } from "react";
import { Application } from "@splinetool/runtime";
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
export default function NavigationAndHero({
  workHref = "/work",
  aboutHref = "/about",
  writingHref = "/writing",
  contactHref = "/contact",
  email = "fckyoustan666@gmail.com",
  name = "Stan",
  handle = "@fuckyoustan",
  introduction = "I’m Stan, a self-taught developer and university student from Indonesia. I build open-source Magisk and KernelSU modules that tune Android at the system level.",
}) {
  const [mobile, setMobile] = useState(false),
    [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const key = (e) => {
      if (e.key === "Escape") {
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
    >
      <header
        className={(scrolled ? "solid " : "") + (mobile ? "mobile-open" : "")}
      >
        <div className="header-inner">
          <a href="/" aria-label={`${name}, home`} className="brand">
            {name}
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href={workHref}>Work</a>
            <a href={aboutHref}>About</a>
            <a href={writingHref}>Writing</a>
            <a href={contactHref}>Contact</a>
          </nav>
          <div className="account">
            <a href={`mailto:${email}`} className="button small">
              Email {name}
            </a>
          </div>
          <button
            className="mobile-toggle"
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-controls="personal-mobile-menu"
            aria-expanded={mobile}
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? "×" : "☰"}
          </button>
        </div>
        {mobile && (
          <nav id="personal-mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
            <a className="mobile-item" href={workHref} onClick={() => setMobile(false)}>Work</a>
            <a className="mobile-item" href={aboutHref} onClick={() => setMobile(false)}>About</a>
            <a className="mobile-item" href={writingHref} onClick={() => setMobile(false)}>Writing</a>
            <a className="mobile-item" href={contactHref} onClick={() => setMobile(false)}>Contact</a>
            <a className="mobile-item" href={`mailto:${email}`} onClick={() => setMobile(false)}>Email {name}</a>
          </nav>
        )}
      </header>
      <div className="hero">
        <img
          src="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/bg-hero.jpg"
          className="floor"
          alt=""
          width="1920"
          height="1080"
          fetchPriority="high"
        />
        <section className="hero-container">
          <div className="hero-row">
            <div className="mobile-cube">
              <video
                autoPlay
                loop
                muted
                playsInline
                width="225"
                height="225"
                src="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/cube.mp4"
                poster="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/cube-fallback.jpg"
              />
            </div>
            <div className="hero-copy">
              <p className="eyebrow">{handle}</p>
              <h1>
                Android
                <br />
                modules
              </h1>
              <p>
                {introduction}
              </p>
              <div className="actions">
                <a className="button" href={workHref}>
                  See my modules
                </a>
                <a href={`mailto:${email}`} className="documentation">
                  Write to me
                </a>
              </div>
            </div>
            <Cube />
            <img
              src="https://assets.21st.dev/42nd/studio/b32084595c673c7bfe1e9c7b85c476c285fd885be2dc3bcb3705b925194624e8/assets/bg-light.avif"
              className="light-ray"
              alt=""
              width="1920"
              height="1080"
            />
          </div>
        </section>
      </div>
      <div className="section-end" />
    </div>
  );
}
