import React from "react";
import "./style.css";

const groups = [
  [
    "Features",
    [
      ["Automations", "features/automations"],
      ["Audiences", "features/audiences"],
      ["Broadcasts", "features/broadcasts"],
      ["Inbound", "features/inbound"],
      ["Templates", "features/templates"],
      ["Webhooks", "features/webhooks"],
      ["Dedicated IPs", "features/dedicated-ips"],
    ],
  ],
  [
    "Resources",
    [
      ["Changelog", "changelog"],
      ["Pricing", "pricing"],
      ["Enterprise", "enterprise"],
      ["Security", "security"],
      ["SOC 2", "security/soc-2"],
      ["GDPR", "security/gdpr"],
      ["Brand", "brand"],
    ],
  ],
  [
    "Company",
    [
      ["About", "about"],
      ["Blog", "blog"],
      ["Careers", "careers"],
      ["Clubs", "clubs"],
      ["Customers", "customers"],
      ["Humans", "humans"],
      ["Philosophy", "philosophy"],
    ],
  ],
  [
    "Help",
    [
      ["Support", "support"],
      ["Status", "status"],
      ["Migrate", "migrate"],
      ["Knowledge base", "docs/knowledge-base/introduction"],
      ["Legal policies", "legal"],
    ],
  ],
  [
    "Community",
    [
      ["Events", "events"],
      ["Insiders", "insiders"],
      ["Open source", "open-source"],
      ["Wallpapers", "wallpapers"],
    ],
  ],
];
const socials = [
  ["x", "X", "https://x.com/resend"],
  ["github", "GitHub", "https://github.com/resend"],
  ["linkedin", "LinkedIn", "https://linkedin.com/company/resend"],
  [
    "youtube",
    "Youtube",
    "https://www.youtube.com/channel/UC0FkhoSz2kYqHVBk4L0QYIg",
  ],
];
const url = (path) => `https://resend.com/${path}`;

export function Footer() {
  return (
    <section className="footer-section" aria-label="Footer">
      <div className="top-line" aria-hidden="true" />
      <div className="top-glow" aria-hidden="true" />
      <footer className="footer">
        <div className="contact">
          <p className="address">
            2261 Market Street #5039
            <br />
            San Francisco, CA 94114
          </p>
          <div className="socials">
            {socials.map(([id, label, href]) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
              >
                <img
                  src={`https://assets.21st.dev/42nd/studio/78d14d3c4ab2dcd1cf3d83a94a0b55a1f7d619a1a5bbc12653b4eb842ac6a76e/assets/footer-${id}.svg`}
                  alt={label}
                  width="32"
                  height="32"
                />
              </a>
            ))}
          </div>
          <a className="status" href={url("status")}>
            <span className="status-surface" aria-hidden="true" />
            <span className="status-shine" aria-hidden="true" />
            <span className="status-dot" aria-hidden="true">
              <span />
            </span>
            <span>All systems operational</span>
          </a>
        </div>
        <nav className="columns" aria-label="Footer navigation">
          {groups.map(([title, links]) => (
            <div className="column" key={title}>
              <p className="column-title">{title}</p>
              <ul>
                {links.map(([label, path]) => (
                  <li key={path}>
                    <a href={url(path)}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </footer>
    </section>
  );
}
export default function App() {
  return <Footer />;
}
