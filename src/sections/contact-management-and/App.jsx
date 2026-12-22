const features = [
  {
    title: "Contact management",
    image: "audience.avif",
    alt: "Audiences Screenshot",
    description:
      "Import your list in minutes, regardless the size of your audience. Get full visibility of each contact and their personal attributes.",
    href: "https://resend.com/features/audiences",
  },
  {
    title: "Broadcast analytics",
    image: "analytics.webp",
    alt: "Illustration",
    description:
      "Unlock powerful insights and understand exactly how your audience is interacting with your broadcast emails.",
    href: "https://resend.com/features/broadcasts",
  },
];
const iconPaths = [
  "M11.996 9.5a2.78 2.78 0 0 1 2.778 2.777l-.014.285a2.775 2.775 0 0 1-2.679 2.489c2.432.037 4.567 1.663 5.81 4.11.324.636-.177 1.339-.89 1.339H6.991l-.13-.008c-.642-.08-1.063-.735-.76-1.33 1.244-2.45 3.38-4.076 5.814-4.111l-.202-.01a2.779 2.779 0 0 1 .283-5.541m0 7.55c-.727 0-1.47.234-2.158.7-.363.244-.157.75.28.75h3.755c.438 0 .644-.506.281-.75-.688-.466-1.431-.7-2.158-.7M7.944 9.055q.173 0 .343.012c.392.03.522.51.297.832a4.2 4.2 0 0 0-.543 1.088.1.1 0 0 1-.097.068c-.686 0-1.44.289-2.137.91-.22.197-.067.535.227.535h1.333c.266 0 .482.21.526.472q.064.37.187.715c.133.37-.116.813-.51.813H3.438c-.703 0-1.204-.683-.909-1.32 1.153-2.483 3.147-4.125 5.415-4.125m8.558 0c2.268 0 4.263 1.642 5.415 4.125.295.636-.207 1.32-.908 1.32H16.43c-.393 0-.642-.443-.51-.813a4 4 0 0 0 .188-.715c.044-.263.26-.472.526-.472h1.777c.294 0 .447-.338.228-.534-.698-.622-1.45-.911-2.137-.911h-.052a.64.64 0 0 1-.607-.38 4 4 0 0 0-.4-.738c-.207-.305-.101-.751.263-.814a4.7 4.7 0 0 1 .796-.068m-4.506 2.112a1.111 1.111 0 1 0 .002 2.222 1.111 1.111 0 0 0-.002-2.222M7.56 3.5a2.778 2.778 0 0 1 .283 5.541l-.283.015a2.78 2.78 0 0 1-2.764-2.494l-.015-.285A2.78 2.78 0 0 1 7.56 3.5m8.881 0a2.78 2.78 0 0 1 2.779 2.777l-.015.285a2.78 2.78 0 0 1-2.764 2.494l-.283-.015a2.779 2.779 0 0 1 .283-5.541M7.56 5.167a1.111 1.111 0 1 0 0 2.222 1.111 1.111 0 0 0 0-2.222m8.881 0a1.111 1.111 0 1 0 .002 2.222 1.111 1.111 0 0 0-.002-2.222",
  "M3 3a1 1 0 0 1 1 1v15a1 1 0 0 0 1 1h15a1 1 0 1 1 0 2H5a3 3 0 0 1-3-3V4a1 1 0 0 1 1-1m15.729 4.364a1 1 0 0 1 1.543 1.272l-5.043 6.124c-1.38 1.676-4.029 1.376-5-.566l-.255-.511a1 1 0 0 0-1.663-.194l-.542.652a1.001 1.001 0 0 1-1.538-1.282l.543-.65c1.385-1.662 4.02-1.356 4.988.58l.257.51a1 1 0 0 0 1.666.19z",
];

function FeatureCard({ feature, index }) {
  return (
    <article className={`feature-card feature-${index}`}>
      <span className="border-glint" aria-hidden="true" />
      <span className="border-fade" aria-hidden="true" />
      <div className="illustration">
        <div className="image-inset">
          <img
            src={`https://assets.21st.dev/42nd/studio/5afce02932d8c7025d9aed9a07801436af1ee6487d3de6ea93d3db7b44e91fcd/assets/${feature.image}`}
            alt={feature.alt}
            width="722"
            height="308"
          />
        </div>
        <div className="image-fade" aria-hidden="true" />
      </div>
      <div className="feature-copy">
        <svg
          aria-hidden="true"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path fill="currentColor" d={iconPaths[index]} />
        </svg>
        <h2>{feature.title}</h2>
        <p>{feature.description}</p>
        <a href={feature.href} aria-label={`Learn more about ${feature.title}`}>
          Learn more
        </a>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <div>
      <section className="contact-section" aria-labelledby="section-title">
        <h1 id="section-title">Go beyond editing</h1>
        <p className="intro">
          Group and control your contacts in a simple and intuitive way.{" "}
          <br className="desktop-break" /> Straightforward analytics and
          reporting tools that will help you send better emails.
        </p>
        <div className="feature-grid">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
