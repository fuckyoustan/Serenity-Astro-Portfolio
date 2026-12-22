import React, { useRef, useState } from "react";
import paths from "./icons.json";
const tabs = [
  {
    label: "Intuitive analytics",
    image:
      "https://assets.21st.dev/42nd/studio/edb8f13767dd4d1eec18e1befd0ce76e6e197734181031b29cfc35631e6595aa/metrics.webp",
    alt: "Overview",
  },
  {
    label: "Full visibility",
    image:
      "https://assets.21st.dev/42nd/studio/edb8f13767dd4d1eec18e1befd0ce76e6e197734181031b29cfc35631e6595aa/emails.webp",
    alt: "Emails",
  },
  {
    label: "Domain authentication",
    image:
      "https://assets.21st.dev/42nd/studio/edb8f13767dd4d1eec18e1befd0ce76e6e197734181031b29cfc35631e6595aa/domain.avif",
    alt: "Domains",
  },
];
export default function App() {
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(0);
  const refs = useRef([]);
  function navigate(e, index) {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % 3;
    else if (e.key === "ArrowLeft") next = (index + 2) % 3;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 2;
    else return;
    e.preventDefault();
    setFocused(next);
    refs.current[next].focus();
  }
  return (
    <section className="control-section" aria-labelledby="control-heading">
      <video
        className="control-globe"
        autoPlay
        loop
        muted
        playsInline
        width="170"
        height="170"
        poster="https://assets.21st.dev/42nd/studio/edb8f13767dd4d1eec18e1befd0ce76e6e197734181031b29cfc35631e6595aa/globe.jpg"
        src="https://assets.21st.dev/42nd/studio/edb8f13767dd4d1eec18e1befd0ce76e6e197734181031b29cfc35631e6595aa/globe.mp4"
      />
      <h2 id="control-heading">Everything in your control</h2>
      <p>
        All the features you need to manage your email sending, troubleshoot
        with
        <br /> detailed logs, and protect your domain reputation – without the
        friction.
      </p>
      <div className="tabs" role="tablist" aria-label="Dashboard features">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => (refs.current[i] = el)}
            type="button"
            id={`tab-${i}`}
            role="tab"
            aria-selected={active === i}
            aria-controls="dashboard-panel"
            tabIndex={focused === i ? 0 : -1}
            onFocus={() => setFocused(i)}
            onKeyDown={(e) => navigate(e, i)}
            onClick={() => setActive(i)}
          >
            <span className="border-motion" aria-hidden="true" />
            <span className="tab-background" aria-hidden="true" />
            <span className="tab-content">
              <span className="icon">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path fill="currentColor" d={paths[i]} />
                </svg>
                <span className="icon-tint" />
              </span>
              <span className="tab-title">{tab.label}</span>
            </span>
          </button>
        ))}
      </div>
      <div
        id="dashboard-panel"
        className="dashboard-panel"
        role="tabpanel"
        tabIndex="0"
        aria-labelledby={`tab-${active}`}
      >
        <div className="panel-enter" key={active}>
          <img
            width="1232"
            height="657"
            src={tabs[active].image}
            alt={`Resend Dashboard - ${tabs[active].alt}`}
          />
        </div>
      </div>
    </section>
  );
}
