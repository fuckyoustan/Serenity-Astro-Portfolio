import { useEffect, useRef } from "react";
import testimonials from "./testimonials.json";
function Testimonial({ item }) {
  const [name, role] = item.person.split("\n");
  return (
    <li className="card">
      <blockquote>
        <span className="quote">{item.quote}</span>
        <div className="author">
          <div className="portraits">
            {item.images.map((image, i) => (
              <div
                className={i ? "portrait person" : "portrait"}
                key={image.alt}
              >
                <img
                  src={
                    "https://assets.21st.dev/42nd/studio/58ef3cf97e249b3567694713b07b425d06a62ccc9841dfbf73dff112ed0650f4/assets/" +
                    image.src.split("/").pop()
                  }
                  alt={image.alt}
                  draggable="false"
                />
              </div>
            ))}
          </div>
          <span className="byline">
            <span className="name">{name}</span>
            <span>{role}</span>
          </span>
        </div>
      </blockquote>
    </li>
  );
}
export default function App() {
  const track = useRef(null),
    row = useRef(null);
  const state = useRef({
    hover: false,
    drag: false,
    x: -232,
    velocity: 0,
    lastX: 0,
    lastTime: 0,
  });
  useEffect(() => {
    let frame,
      previous = performance.now();
    const tick = (now) => {
      const s = state.current,
        dt = Math.min(now - previous, 50);
      previous = now;
      const period = track.current.querySelector("ul").offsetWidth + 32;
      if (!s.drag) {
        if (!s.hover) s.x -= (period / 180000) * dt;
        if (Math.abs(s.velocity) > 0.01) {
          const decay = Math.exp(-dt / 750);
          s.x += s.velocity * 750 * (1 - decay);
          s.velocity *= decay;
        }
      }
      const wrapped = (((s.x % period) + period) % period) - period;
      track.current.style.transform = `translateX(${wrapped}px)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  const start = (e) => {
    if (e.button !== 0) return;
    const s = state.current;
    s.drag = true;
    s.velocity = 0;
    s.lastX = e.clientX;
    s.lastTime = performance.now();
    row.current.setPointerCapture(e.pointerId);
    row.current.classList.add("dragging");
  };
  const move = (e) => {
    const s = state.current;
    if (!s.drag) return;
    let now = performance.now(),
      delta = e.clientX - s.lastX;
    s.x += delta;
    s.velocity = delta / Math.max(1, now - s.lastTime);
    s.lastX = e.clientX;
    s.lastTime = now;
  };
  const end = (e) => {
    const s = state.current;
    if (!s.drag) return;
    s.drag = false;
    if (performance.now() - s.lastTime > 100) s.velocity = 0;
    else s.velocity *= 800 / 750;
    row.current.classList.remove("dragging");
    if (row.current.hasPointerCapture(e.pointerId))
      row.current.releasePointerCapture(e.pointerId);
    s.hover =
      e.clientY >= row.current.getBoundingClientRect().top &&
      e.clientY <= row.current.getBoundingClientRect().bottom;
  };
  return (
    <div>
      <section className="testimonials" aria-labelledby="testimonial-title">
        <h2 id="testimonial-title">Beyond expectations</h2>
        <p className="intro">
          Resend is driving remarkable developer experiences that enable success{" "}
          <br />
          stories, empower businesses, and fuel growth across industries and
          individuals.
        </p>
        <div
          className="marquee"
          ref={row}
          onPointerEnter={() => (state.current.hover = true)}
          onPointerLeave={() => (state.current.hover = false)}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
        >
          <div className="track" ref={track}>
            {[0, 1, 2].map((copy) => (
              <ul key={copy} aria-hidden={copy !== 1}>
                {testimonials.map((item) => (
                  <Testimonial item={item} key={item.person} />
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
