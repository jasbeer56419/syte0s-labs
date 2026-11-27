import { useRef } from "react";

// Wrap a button in <Magnetic> and it gets gently pulled toward the mouse.
export default function Magnetic({ children, strength = 0.35 }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    // distance of the mouse from the button's centre, scaled down by `strength`
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = () => {
    ref.current.style.transform = "translate(0, 0)";
  };

  return (
    <span ref={ref} className="magnetic" onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </span>
  );
}