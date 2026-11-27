import { useEffect, useRef } from "react";

// Replaces the normal mouse pointer with a gold dot + a ring that follows it smoothly.
// The ring grows when you hover a link, button or card.
export default function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    // Only for devices with a real mouse (not phones/tablets)
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    document.body.classList.add("has-cursor");

    let x = 0, y = 0, rx = 0, ry = 0, raf;

    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      dot.current.style.opacity = 1;
      ring.current.style.opacity = 1;
    };
    // the ring chases the dot: each frame it moves 15% of the remaining distance
    const loop = () => {
      rx += (x - rx) * 0.15;
      ry += (y - ry) * 0.15;
      ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onOver = (e) => {
      const hot = e.target.closest("a, button, input, textarea, .tilt");
      ring.current.classList.toggle("is-active", Boolean(hot));
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    loop();
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}