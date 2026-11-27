import { useRef } from "react";

// Wrap a card in <Tilt> and it leans toward the mouse in 3D, with a moving shine.
export default function Tilt({ children, className = "", as: Tag = "div", max = 12 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;  // 0 (left edge) to 1 (right edge)
    const y = (e.clientY - r.top) / r.height;  // 0 (top edge) to 1 (bottom edge)
    el.style.setProperty("--rx", `${(0.5 - y) * max}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * max}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <Tag ref={ref} className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
      <span className="glare" />
    </Tag>
  );
}