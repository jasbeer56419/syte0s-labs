import { useEffect, useRef } from "react";

// A trail of tiny gold sparks that falls behind the mouse.
// The animation loop only runs while there are sparks on screen, so it costs nothing when idle.
export default function CursorTrail() {
  const ref = useRef(null);

  useEffect(() => {
    // Only for devices with a real mouse
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const sparks = [];
    let w = 0, h = 0, raf = 0, lastX = 0, lastY = 0;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter"; // overlapping sparks glow brighter
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vy += 0.02; // slowly drift downward
        s.life -= 0.025;                         // fade out
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 207, 154, ${s.life * 0.8})`;
        ctx.fill();
      }
      raf = sparks.length ? requestAnimationFrame(loop) : 0; // stop when nothing is left
    };

    const onMove = (e) => {
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX; lastY = e.clientY;
      const n = Math.min(3, 1 + Math.floor(dist / 25)); // faster mouse = more sparks
      for (let i = 0; i < n; i++) {
        sparks.push({
          x: e.clientX, y: e.clientY,
          vx: (Math.random() - 0.5) * 1.2, vy: (Math.random() - 0.5) * 1.2 - 0.2,
          size: Math.random() * 2.2 + 0.8, life: 1,
        });
      }
      if (sparks.length > 140) sparks.splice(0, sparks.length - 140);
      if (!raf) raf = requestAnimationFrame(loop); // restart the loop if it had stopped
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} className="cursor-trail" aria-hidden="true" />;
}