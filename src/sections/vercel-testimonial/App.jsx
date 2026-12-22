const assets =
  "https://assets.21st.dev/42nd/studio/807f13de978ec123a307ed0c9155b7b8bda69bb2fde61896a17a1b79a90f2bf0/assets/";

export default function App() {
  return (
    <div>
      <section className="testimonial" aria-label="Vercel testimonial">
        <div className="top-line" aria-hidden="true" />
        <div className="top-glow" aria-hidden="true" />
        <div className="vercel-badge">
          <img
            src={`${assets}vercel.svg`}
            width="40"
            height="40"
            alt="Vercel"
          />
        </div>
        <blockquote>
          <span>
            Resend is transforming email for developers. Simple interface, easy
            integrations, handy templates. What else could we ask for.
          </span>
        </blockquote>
        <div className="author">
          <span className="avatar">
            <img src={`${assets}guillermo-rauch.webp`} alt="Guillermo Rauch" />
          </span>
          <div>
            <p className="author-name">Guillermo Rauch</p>
            <p className="author-role">CEO at Vercel</p>
          </div>
        </div>
        <a
          className="documentation-link"
          href="https://resend.com/docs/send-with-nextjs"
        >
          <span className="link-light" aria-hidden="true" />
          <span>Send with Next.js</span>
          <svg
            aria-hidden="true"
            fill="none"
            height="14"
            viewBox="0 0 24 24"
            width="14"
          >
            <path
              fill="currentColor"
              d="M9.20705 4.29295C8.81652 3.90243 8.18351 3.90243 7.79298 4.29295C7.40246 4.68348 7.40246 5.31649 7.79298 5.70702L13.3788 11.2929C13.7694 11.6834 13.7694 12.3166 13.3788 12.7071L7.79298 18.293C7.40246 18.6835 7.40246 19.3165 7.79298 19.707C8.18351 20.0975 8.81652 20.0975 9.20705 19.707L16.207 12.707C16.5976 12.3165 16.5976 11.6835 16.207 11.293L9.20705 4.29295Z"
            />
          </svg>
        </a>
      </section>
    </div>
  );
}
