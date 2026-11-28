import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#bug-log", label: "Bug log" },
  { href: "#environment", label: "Environment" },
  { href: "#coverage", label: "Coverage" },
  { href: "#contact", label: "Contact" },
];
// Every section in page order, so "Other work" doesn't leave Coverage highlighted.
const sectionIds = ["projects", "bug-log", "environment", "coverage", "other-work", "contact"];

const currentTheme = () =>
  document.documentElement.dataset.theme ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

export default function Header() {
  const [theme, setTheme] = useState(currentTheme);
  const [active, setActive] = useState(null);
  const barRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
      }
      const atBottom = max > 0 && window.scrollY >= max - 60;
      let current = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      if (atBottom) current = "contact";
      setActive(current);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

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
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href.slice(1) ? "location" : undefined}
            >
              {l.label}
            </a>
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
      <div className="progress" ref={barRef} aria-hidden="true" />
    </header>
  );
}
