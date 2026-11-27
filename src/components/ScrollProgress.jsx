import { useEffect, useState } from "react";

// 1) a gold line at the top that fills as you scroll
// 2) a "back to top" button that appears after you scroll down
// 3) feeds the scroll position to the hero so its background can drift (parallax)
export default function ScrollProgress() {
  const [progress, setProgress] = useState(0); // 0 = top, 1 = bottom
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setShowTop(window.scrollY > 600);
      // only update the hero while it is on screen (cheaper)
      if (hero && window.scrollY < window.innerHeight * 1.5) {
        hero.style.setProperty("--sy", window.scrollY);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <button
        className={showTop ? "to-top show" : "to-top"}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}
