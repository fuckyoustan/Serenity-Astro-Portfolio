import React, { useRef, useState, useEffect } from "react";
import wordmark from "./wordmark.json";

function Wordmark() {
  const svg = useRef(null),
    frame = useRef(null),
    pending = useRef(null);
  const [point, setPoint] = useState({ x: 188.5, y: 40.5 }),
    [active, setActive] = useState(false),
    [visible, setVisible] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(box.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);
  function move(e) {
    pending.current = { x: e.clientX, y: e.clientY };
    if (frame.current === null)
      frame.current = requestAnimationFrame(() => {
        frame.current = null;
        const p = svg.current.createSVGPoint();
        p.x = pending.current.x;
        p.y = pending.current.y;
        const next = p.matrixTransform(svg.current.getScreenCTM().inverse());
        setPoint({ x: next.x, y: next.y });
        setActive(true);
      });
  }
  function leave() {
    cancelAnimationFrame(frame.current);
    frame.current = null;
    setActive(false);
  }
  const spread =
    0.6 * Math.hypot((point.x - 188.5) / 188.5, (point.y - 40.5) / 40.5);
  const line = {
    d: wordmark,
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  return (
    <div
      className={`wordmark ${visible ? "visible" : ""}`}
      ref={box}
      onMouseMove={move}
      onMouseLeave={leave}
      aria-hidden="true"
    >
      <svg viewBox="0 0 377 81" className="base">
        <path d={wordmark} fill="rgba(255,255,255,.05)" />
      </svg>
      <svg
        ref={svg}
        viewBox="0 0 377 81"
        className={`glow ${active ? "active" : ""}`}
      >
        <defs>
          <radialGradient
            id="cursor-glow"
            cx={point.x}
            cy={point.y}
            r="70"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" />
            <stop offset="10%" stopColor="rgba(255,255,255,.5)" />
            <stop offset="100%" stopColor="rgba(255,255,255,.04)" />
          </radialGradient>
          <radialGradient
            id="cursor-wash"
            cx={point.x}
            cy={point.y}
            r="280"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="white" />
            <stop offset="10%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          <filter
            id="glow-filter"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="2" result="blur1" />
            <feGaussianBlur stdDeviation="25" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="ambient" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="17" />
          </filter>
          <filter
            id="aberration"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <mask id="cursor-mask">
            <rect
              x="-120"
              y="-120"
              width="617"
              height="321"
              fill="url(#cursor-glow)"
            />
          </mask>
        </defs>
        <g filter="url(#ambient)">
          <path
            {...line}
            mask="url(#cursor-mask)"
            stroke="rgba(255,255,255,.4)"
            strokeWidth="2"
          />
        </g>
        <g filter="url(#glow-filter)">
          <path {...line} stroke="url(#cursor-glow)" strokeWidth=".2" />
        </g>
        <g filter="url(#glow-filter)">
          <path {...line} stroke="url(#cursor-wash)" strokeWidth=".4" />
        </g>
        <g filter="url(#aberration)">
          {["rgba(255,0,0,.4)", "rgba(0,100,255,.4)", "rgba(0,255,0,.2)"].map(
            (color, i) => (
              <path
                key={color}
                {...line}
                mask="url(#cursor-mask)"
                stroke={color}
                strokeWidth={3 * spread}
                transform={`translate(${(i === 0 ? -2 : 2) * spread},${(i === 0 ? -1 : 1) * spread})`}
              />
            ),
          )}
        </g>
      </svg>
    </div>
  );
}
export default function App() {
  return (
    <div>
      <section className="closing-cta" aria-labelledby="cta-title">
        <h2 id="cta-title">
          Email reimagined.
          <br />
          Available today.
        </h2>
        <div className="actions">
          <a className="get-started" href="https://resend.com/signup">
            Get started
            <span>
              <svg fill="none" width="14" height="14" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M9.20705 4.29295C8.81652 3.90243 8.18351 3.90243 7.79298 4.29295C7.40246 4.68348 7.40246 5.31649 7.79298 5.70702L13.3788 11.2929C13.7694 11.6834 13.7694 12.3166 13.3788 12.7071L7.79298 18.293C7.40246 18.6835 7.40246 19.3165 7.79298 19.707C8.18351 20.0975 8.81652 20.0975 9.20705 19.707L16.207 12.707C16.5976 12.3165 16.5976 11.6835 16.207 11.293L9.20705 4.29295Z"
                />
              </svg>
            </span>
          </a>
        </div>
        <Wordmark />
      </section>
    </div>
  );
}
