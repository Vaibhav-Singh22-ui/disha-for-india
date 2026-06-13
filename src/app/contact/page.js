"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.subject && formData.message) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <main style={{ paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container">
        <div className="section-title-wrap" style={{ marginBottom: "50px" }}>
          <span className="section-subtitle">Get In Touch</span>
          <h1 className="section-title">Contact Us</h1>
        </div>

        <div className="profile-grid glass-panel" style={{ padding: "40px" }}>
          {/* Contact Details & Info */}
          <div style={{ textAlign: "left" }}>
            <h2 style={{ fontSize: "1.8rem", fontWeight: "800", marginBottom: "15px" }}>Connect With Us</h2>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.6", marginBottom: "30px", fontSize: "1rem" }}>
              Whether you want to learn more about our workshops, explore CSR partnerships, or support us in another way, we would love to hear from you.
            </p>

            <ul style={{ display: "flex", flexDirection: "column", gap: "25px" }}>
              <li style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                <span style={{ color: "var(--accent-orange)", background: "rgba(255,94,54,0.1)", padding: "10px", borderRadius: "50%", display: "flex" }}>
                  <svg style={{ width: "20px", height: "20px" }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                  </svg>
                </span>
                <div>
                  <span style={{ color: "var(--text-secondary)", display: "block", fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase" }}>Email Address</span>
                  <strong style={{ fontSize: "1.1rem" }}><a href="mailto:inaggarwal76@gmail.com">inaggarwal76@gmail.com</a></strong>
                </div>
              </li>

              <li style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                <span style={{ color: "var(--accent-orange)", background: "rgba(255,94,54,0.1)", padding: "10px", borderRadius: "50%", display: "flex" }}>
                  <svg style={{ width: "20px", height: "20px" }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
                  </svg>
                </span>
                <div>
                  <span style={{ color: "var(--text-secondary)", display: "block", fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase" }}>Phone Number</span>
                  <strong style={{ fontSize: "1.1rem" }}><a href="tel:+91-9888877722">+91-9888877722</a></strong>
                </div>
              </li>

              <li style={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
                <span style={{ color: "var(--accent-orange)", background: "rgba(255,94,54,0.1)", padding: "10px", borderRadius: "50%", display: "flex" }}>
                  <svg style={{ width: "20px", height: "20px" }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
                  </svg>
                </span>
                <div>
                  <span style={{ color: "var(--text-secondary)", display: "block", fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase" }}>Our Office</span>
                  <strong style={{ fontSize: "1.1rem", color: "#fff" }}>Disha Foundation Office, Punjab, India</strong>
                </div>
              </li>
            </ul>

            <div style={{ marginTop: "40px" }}>
              <a 
                href="https://goo.gl/maps/MbtzonMSbep3VnDH8" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-primary"
                style={{ textDecoration: "none" }}
              >
                🗺️ View Google Maps Location
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-panel" style={{ padding: "30px", borderRadius: "20px", background: "rgba(255,255,255,0.01)" }}>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="volunteer-form">
                <h3 style={{ fontSize: "1.4rem", fontWeight: "700", marginBottom: "20px" }}>Send a Message</h3>
                
                <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                  <div className="form-group">
                    <label htmlFor="con-name">Full Name *</label>
                    <input
                      type="text"
                      id="con-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your Name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="con-email">Email Address *</label>
                    <input
                      type="email"
                      id="con-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Your Email"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="con-sub">Subject *</label>
                    <input
                      type="text"
                      id="con-sub"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Message Subject"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="con-msg">Message *</label>
                    <textarea
                      id="con-msg"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="How can we help you?"
                      rows={4}
                      required
                    ></textarea>
                  </div>
                </div>

                <button type="submit" className="btn-primary full-width mt-4">
                  Send Message
                </button>
              </form>
            ) : (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div className="success-checkmark-box">
                  <div className="checkmark-circle">
                    <span className="checkmark-icon">✓</span>
                  </div>
                </div>
                <h3 style={{ fontSize: "1.6rem", fontWeight: "800", margin: "15px 0 10px" }}>Message Sent!</h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: "1.5", fontSize: "0.95rem" }}>
                  Thank you for reaching out. A team coordinator will review your query and reply to you shortly.
                </p>
                <button className="btn-secondary mt-4" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
