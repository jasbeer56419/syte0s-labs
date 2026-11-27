import { services } from "../data.js";
import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";
import Icon from "./Icon.jsx";

export default function Services() {
  return (
    <section id="services" className="section section-alt">
      <div className="container">
        <Reveal>
          <p className="eyebrow">What we do</p>
          <h2>Services</h2>
        </Reveal>
        <div className="card-grid">
          {/* Reveal handles the fade-in, Tilt handles the 3D mouse effect */}
          {services.map((s, i) => (
            <Reveal key={s.num} delay={i * 100} className="card-wrap">
              <Tilt as="article" className="card">
                <div className="card-top">
                  <span className="card-num">{s.num}</span>
                  <span className="card-icon"><Icon name={s.icon} /></span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Tilt>
            </Reveal>
          ))}

          {/* The last card is a gold call-to-action that fills the grid */}
          <Reveal delay={services.length * 100} className="card-wrap">
            <Tilt as="article" className="card card-cta">
              <div className="card-top">
                <span className="card-num">+</span>
                <span className="card-icon"><Icon name="arrow" /></span>
              </div>
              <h3>Something else in mind?</h3>
              <p>Tell us about your idea and we'll help shape it into a product.</p>
              <a href="#contact" className="cta-link">Start a project <Icon name="arrow" /></a>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
