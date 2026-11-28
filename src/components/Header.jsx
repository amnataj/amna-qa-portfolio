import { useState } from "react";
import { profile } from "../data/content";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#bug-log", label: "Bug log" },
  { href: "#environment", label: "Environment" },
  { href: "#coverage", label: "Coverage" },
  { href: "#contact", label: "Contact" },
];

const currentTheme = () =>
  document.documentElement.dataset.theme ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

export default function Header() {
  const [theme, setTheme] = useState(currentTheme);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage unavailable */ }
    setTheme(next);
  };

  return (
    <header className="site-header">
      <div className="wrap">
        <a className="name" href="#top">{profile.name}</a>
        <nav className="site-nav" aria-label="Sections">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="header-end">
          <span className="status-tag">{profile.statusTag}</span>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggle}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
