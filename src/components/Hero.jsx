import { hero, profile } from "../data/content";
import TestRun from "./TestRun";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <p className="kicker">
          {profile.role} — {profile.affiliation}
        </p>
        <h1>{hero.headline}</h1>
        <p className="lede">{hero.sub}</p>
        <div className="hero-actions">
          <a className="btn primary" href="#projects">View projects</a>
          <a className="btn ghost" href="#contact">Get in touch</a>
        </div>
        <TestRun />
      </div>
    </section>
  );
}
