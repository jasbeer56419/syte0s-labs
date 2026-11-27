import { company, navLinks, services } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" aria-hidden="true" />

      <div className="container">
        <div className="footer-top">
          {/* Column 1: brand */}
          <Reveal className="footer-brandcol">
            <a href="#top" className="footer-logo">
              <span className="footer-logo-disc">
                {/* if the logo file is missing, hide the disc instead of showing a broken icon */}
                <img
                  src="/logo-mark.png"
                  alt=""
                  onError={(e) => { e.currentTarget.parentElement.style.display = "none"; }}
                />
              </span>
              <span>{company.name}</span>
            </a>
            <p className="footer-about">
              {company.legalName} is a software company based in {company.location}. We build
              websites, apps and SaaS platforms for startups and growing businesses.
            </p>
            <p className="footer-tagline">Innovate <i>◆</i> Develop <i>◆</i> Elevate</p>
          </Reveal>

          {/* Column 2: page links */}
          <Reveal delay={100}>
            <h4>Explore</h4>
            <ul>
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </Reveal>

          {/* Column 3: services (read from data.js, so it always matches the Services section) */}
          <Reveal delay={200}>
            <h4>Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.num}><a href="#services">{s.title}</a></li>
              ))}
            </ul>
          </Reveal>

          {/* Column 4: contact */}
          <Reveal delay={300}>
            <h4>Get in touch</h4>
            <ul>
              <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
              <li><span className="footer-plain">{company.location}</span></li>
              {company.phone && <li><span className="footer-plain">{company.phone}</span></li>}
            </ul>
            <a href="#contact" className="btn btn-small footer-btn">Start a project</a>
          </Reveal>
        </div>

        {/* Giant outlined brand name with a slow shine */}
        <div className="footer-wordmark" aria-hidden="true">{company.name}</div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</span>
          <span>Crafted with care in {company.location}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
