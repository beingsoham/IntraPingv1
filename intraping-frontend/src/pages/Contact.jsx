import { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <>
      <Navbar />

      <div className="contact-container">

        {/* ── HERO ── */}
        <div className="contact-hero">
          <span className="contact-hero-label">// contact.intraping</span>
          <h1>
            Get in touch.
            <em>// we'd love to hear from you</em>
          </h1>
          <p>
            Have a question, suggestion, or just want to say hi?
            Drop us a message and we'll get back to you.
          </p>
        </div>

        {/* ── BODY ── */}
        <div className="contact-body">

          {/* LEFT — email info */}
          <div className="contact-info">
            <span className="contact-info-label">// reach us directly</span>

            <a className="contact-email-card" href="mailto:intraping07@gmail.com">
              <div className="contact-email-icon">
                <Mail size={20} strokeWidth={1.5} />
              </div>
              <div>
                <div className="contact-email-title">Email us</div>
                <div className="contact-email-addr">intraping07@gmail.com</div>
              </div>
              <ArrowRight size={16} strokeWidth={1.5} className="contact-email-arrow" />
            </a>

            <p className="contact-info-note">
              We're a small team of students. We try to respond within 24–48 hours.
            </p>
          </div>

          {/* RIGHT — form */}
          <div className="contact-form-wrap">
            <span className="contact-info-label">// send a message</span>

            {sent ? (
              <div className="contact-success">
                <div className="contact-success-icon">✓</div>
                <h3>Message received.</h3>
                <p>Thanks for reaching out. We'll get back to you soon.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="What's on your mind?"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="contact-submit">
                  Send message
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}