import { useEffect, useState } from "react";
import { company } from "../data.js";
import Particles from "./Particles.jsx";
import Magnetic from "./Magnetic.jsx";


const words = ["websites", "SaaS platforms", "AI solutions", "mobile apps", "cloud systems"];

const chips = [
  { label: "Websites", cls: "c1" },
  { label: "SaaS", cls: "c2" },
  { label: "AI / ML", cls: "c3" },
  { label: "Cloud", cls: "c4" },
  { label: "Mobile Apps", cls: "c5" },
];

export default function Hero() {
  // i = which word of the list is showing right now
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <span className="orb o1" />
        <span className="orb o2" />
        <Particles />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{company.location} · Software company</p>

          <h1>
            <span className="line"><span style={{ "--n": 0 }}>We build</span></span>
            <span className="line">
              <span style={{ "--n": 1 }}>
                {/* key={i} makes React replay the animation every time the word changes */}
                <em key={i} className="swap">{words[i]}</em>
              </span>
            </span>
            <span className="line"><span style={{ "--n": 2 }}>that feel <b>extraordinary.</b></span></span>
          </h1>

          <p className="lead">
            {company.name} is your startup tech partner. We turn ideas into elegant,
            scalable digital products for ambitious brands.
          </p>
          <div className="hero-actions">
            <Magnetic><a href="#contact" className="btn">Start a project</a></Magnetic>
            <Magnetic><a href="#services" className="btn btn-ghost">Explore services</a></Magnetic>
          </div>
          <p className="tagline">Innovate <i>◆</i> Develop <i>◆</i> Elevate</p>
        </div>

        {/* Decorative orbit: rotating rings, the company logo in the middle, floating labels */}
        <div className="orbit">
          <span className="ring r3" aria-hidden="true"><i /></span>
          <span className="ring r2" aria-hidden="true"><i /></span>
          <span className="ring r1" aria-hidden="true"><i /></span>

          <div className="core">
            <span className="core-beam" aria-hidden="true" />
            <span className="core-face">
              <img src="/logo-mark.png" alt="Syteos Labs logo" />
            </span>
          </div>

          {chips.map((c) => (
            <span key={c.label} className={`chip ${c.cls}`} aria-hidden="true">{c.label}</span>
          ))}
        </div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll down"><i /></a>
    </section>
  );
}
