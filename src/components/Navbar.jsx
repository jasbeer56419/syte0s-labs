import { useEffect, useState } from "react";
import { company, navLinks } from "../data.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);        // is the mobile menu shown?
  const [hidden, setHidden] = useState(false);    // is the bar slid out of view?
  const [scrolled, setScrolled] = useState(false);// have we left the very top?
  const [active, setActive] = useState("");       // which section is on screen

  // Hide the bar when scrolling down, show it when scrolling up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > last && y > 200);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the menu link of the section currently in the middle of the screen
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" } // a thin band across the middle of the screen
    );
    navLinks.forEach((l) => {
      const el = document.getElementById(l.href.slice(1)); // "#about" -> "about"
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const cls = ["navbar", scrolled && "scrolled", hidden && !open && "is-hidden"]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={cls}>
      <div className="container nav-inner">
        <a href="#top" className="logo">
          <span className="logo-mark">S</span>
          {company.name}
        </a>

        <nav className={open ? "nav-links open" : "nav-links"}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href.slice(1) ? "active" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-small" onClick={() => setOpen(false)}>
            Get in touch
          </a>
        </nav>

        <button
          className="menu-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
