import Reveal from "./Reveal.jsx";

export default function CtaBand() {
  return (
    <section className="cta">
      <Reveal className="container cta-inner">
        <h2>
          Have an idea? Let's make it <em>extraordinary</em>.
        </h2>
        <a href="#contact" className="btn btn-gold">Start a project</a>
      </Reveal>
    </section>
  );
}