import { useState } from "react";
import { company } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  // One object holds all three form fields
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  // Updates only the field that changed (name, email or message)
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Opens the visitor's email app with the message already filled in
  
    // Opens Gmail's compose window in a new tab, already addressed to us and filled in
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${company.email}&su=${subject}&body=${body}`;
    window.open(url, "_blank", "noopener");
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container contact-grid">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Let's build something together</h2>
          <p className="lead small">
            Tell us about your project and we'll get back to you.
          </p>
          <ul className="contact-list">
            <li><span>Location</span>{company.location}</li>
            <li>
              <span>Email</span>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            {company.phone && (
              <li><span>Phone</span>{company.phone}</li>
            )}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form className="form" onSubmit={handleSubmit}>
            <label>
              Name
              <input name="name" value={form.name} onChange={handleChange} required />
            </label>
            <label>
              Email
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </label>
            <label>
              Message
              <textarea name="message" rows="4" value={form.message} onChange={handleChange} required />
            </label>
            <button type="submit" className="btn">Send message</button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}