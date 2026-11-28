import { profile } from "../data/content";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#bug-log", label: "Bug log" },
  { href: "#environment", label: "Environment" },
  { href: "#coverage", label: "Coverage" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="name" href="#top">{profile.name}</a>
        <nav className="site-nav" aria-label="Sections">
          {links.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <span className="status-tag">{profile.statusTag}</span>
      </div>
    </header>
  );
}
