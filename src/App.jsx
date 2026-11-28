import { useLayoutEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TestCases from "./components/TestCases";
import BugLog from "./components/BugLog";
import Environment from "./components/Environment";
import Coverage from "./components/Coverage";
import OtherWork from "./components/OtherWork";
import Footer from "./components/Footer";

const REVEAL = ".block-head, .block-desc, .case, .bug, .env-group, .cov-row, .other-card, .foot-head, .foot-links";

export default function App() {
  // Fade-and-rise sections as they scroll into view (skipped for reduced motion)
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll(REVEAL)];
    els.forEach((el) => {
      const i = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--d", `${Math.min(i, 5) * 70}ms`);
      el.classList.add("reveal");
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <TestCases />
        <BugLog />
        <Environment />
        <Coverage />
        <OtherWork />
      </main>
      <Footer />
    </>
  );
}
