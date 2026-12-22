import React, { useEffect, useRef, useState, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import cards from "./cards.json";
import glossary from "./glossary.json";

function Term({ children }) {
  const trigger = useRef(null),
    popup = useRef(null),
    timer = useRef(null);
  const [open, setOpen] = useState(false),
    [position, setPosition] = useState({ left: 0, top: 0 });
  function show() {
    clearTimeout(timer.current);
    popup.current?.getAnimations().forEach((a) => a.cancel());
    setOpen(true);
  }
  function hide() {
    clearTimeout(timer.current);
    popup.current?.animate(
      [
        { opacity: 1, translate: "0 0" },
        { opacity: 0, translate: "0 4px" },
      ],
      { duration: 200, easing: "cubic-bezier(0,0,.2,1)", fill: "forwards" },
    );
    timer.current = setTimeout(() => setOpen(false), 200);
  }
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const b = trigger.current.getBoundingClientRect(),
        p = popup.current.getBoundingClientRect();
      setPosition({
        left: Math.max(
          6,
          Math.min(
            innerWidth - p.width - 6,
            b.left + b.width / 2 - p.width / 2,
          ),
        ),
        top: b.top - p.height - 6,
      });
    };
    place();
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    const esc = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
      window.removeEventListener("keydown", esc);
    };
  }, [open]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const id = "definition-" + children.replaceAll(" ", "-");
  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-describedby={open ? id : undefined}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(false)}
      >
        {children}
      </button>
      {open &&
        createPortal(
          <div
            ref={popup}
            id={id}
            role="tooltip"
            className="tooltip"
            style={position}
            onMouseEnter={() => clearTimeout(timer.current)}
            onMouseLeave={hide}
          >
            {glossary[children]}
          </div>,
          document.body,
        )}
    </>
  );
}
function Feature({ card }) {
  const ref = useRef(null),
    [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <article ref={ref} className={"feature " + (visible ? "visible" : "")}>
      <div className="feature-heading">
        <span
          className="icon"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: card.svg }}
        />
        <h3>{card.title}</h3>
      </div>
      <p>
        {card.body
          .split(/(\{\{.*?\}\})/g)
          .map((s, i) =>
            s.startsWith("{{") ? <Term key={i}>{s.slice(2, -2)}</Term> : s,
          )}
      </p>
    </article>
  );
}
export default function App() {
  return (
    <div>
      <section
        className="deliverability"
        aria-labelledby="deliverability-title"
      >
        <div className="edge-light" aria-hidden="true" />
        <div className="glow" aria-hidden="true" />
        <div className="shade" aria-hidden="true" />
        <h2 id="deliverability-title">Reach humans, not spam folders</h2>
        <div className="features">
          {cards.map((card) => (
            <Feature card={card} key={card.title} />
          ))}
        </div>
      </section>
    </div>
  );
}
