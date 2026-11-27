import { useEffect, useState } from "react";

// Opening screen: logo, a 0 to 100 counter and a loading line, then it slides away.
export default function Intro() {
  const [gone, setGone] = useState(false);
  const [n, setN] = useState(0); // the counter value

  useEffect(() => {
    const start = performance.now();
    const duration = 1700; // counter runs for 1.7 seconds
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1); // progress from 0 to 1
      setN(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t = setTimeout(() => setGone(true), 2900); // remove the screen after it has slid away
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, []);

  if (gone) return null;

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-logo">
        <img src="/logo-mark.png" alt="" />
      </div>
      <p className="intro-name">SYTEOS LABS</p>
      <i className="intro-bar" />
      <p className="intro-count">{String(n).padStart(3, "0")}</p>
    </div>
  );
}
