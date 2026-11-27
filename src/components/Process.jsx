import { steps } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">How we work</p>
          <h2>From idea to launch</h2>
        </Reveal>
        <ol className="steps">
          {steps.map((step, i) => (
            <Reveal key={step.title} as="li" delay={i * 100} className="step">
              <span className="step-number">{String(i + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}