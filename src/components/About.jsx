import { company, pillars } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <p className="eyebrow">About us</p>
            <h2>A tech lab focused on products that last</h2>
          </Reveal>
          <Reveal delay={120} className="about-text">
            <p>
              {company.legalName} is a software company based in {company.location}. We
              help startups and enterprises turn ideas into reliable, scalable digital
              products.
            </p>
          
          <p>
  From a first website to a full SaaS platform, an AI-powered product or a mobile app,
  we work as an extension of your team, focused on what actually moves your business forward.
</p>
          </Reveal>
        </div>

        <div className="pillars">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 120} className="pillar">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}