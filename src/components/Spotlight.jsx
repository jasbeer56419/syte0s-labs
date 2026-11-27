import { useEffect, useRef } from "react";

// A soft gold glow that follows the mouse around the page.
export default function Spotlight() {
  const ref = useRef(null);

  useEffect(() => {
    // Phones and tablets have no mouse, so skip it there
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const el = ref.current;
    let frame;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      // requestAnimationFrame keeps the movement smooth
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
        el.style.opacity = 1;
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="spotlight" aria-hidden="true" />;
}