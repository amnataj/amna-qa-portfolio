import { useEffect, useState } from "react";
import { bugLog, testRun } from "../data/content";

const STEP_MS = 650;
const LOOP_PAUSE_MS = 4500;

// Steps: 0 = command typed, 1..n = result lines, n+1 = summary
const TOTAL = testRun.lines.length + 2;

export default function TestRun() {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [step, setStep] = useState(reduced ? TOTAL : 0);

  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(
      () => setStep((s) => (s >= TOTAL ? 0 : s + 1)),
      step >= TOTAL ? LOOP_PAUSE_MS : STEP_MS
    );
    return () => clearTimeout(t);
  }, [step, reduced]);

  return (
    <div className="terminal" aria-hidden="true">
      <div className="terminal-bar">
        <span className="dot" /><span className="dot" /><span className="dot" />
        <span className="terminal-title">sample run</span>
      </div>
      <div className="terminal-body">
        <div className="t-line cmd">
          <span className="prompt">$</span> {testRun.command}
        </div>
        {testRun.lines.map((l, i) => (
          <div key={l.text} className={`t-line ${l.status}`} hidden={step < i + 1}>
            <span className="mark">{l.status === "pass" ? "✓" : "✗"}</span> {l.text}
          </div>
        ))}
        <div className="t-line summary" hidden={step < TOTAL}>
          {bugLog.length} defects logged and documented
          <span className="caret" />
        </div>
      </div>
    </div>
  );
}
