import { useEffect, useRef, useState } from "react";

// Wrap any content in <Reveal> and it fades in once, when it scrolls into view.
export default function Reveal({ children, delay = 0, as: Tag = "div", className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);     // has it appeared yet?
  const [settled, setSettled] = useState(false); // has the entrance animation finished?

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer;
    // IntersectionObserver tells us when the element enters the screen
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect(); // stop watching after the first time
          // After the entrance finishes, remove the delay so hover effects feel instant
          timer = setTimeout(() => setSettled(true), delay + 1000);
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [delay]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: settled ? "0ms" : `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}