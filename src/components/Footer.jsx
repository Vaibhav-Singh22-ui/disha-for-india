"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="footer-section">
      <div className="container footer-top-grid">
        {/* Col 1: Branding */}
        <div className="footer-col branding-col">
          <img 
            src="https://dishaforindia.org/wp-content/themes/dishaforindia/assets/images/logo-light.png" 
            alt="Disha For India Logo" 
            className="footer-logo"
          />
          <p className="footer-about-text">
            DISHA FOR INDIA FOUNDATION AND EDUCATIONAL TRUST. We empower academicians, 
            students, and local communities to lead healthy, happy, and wealthy lives.
          </p>
          <div className="footer-social-icons">
            <a href="https://twitter.com/dishaforindia" target="_blank" rel="noopener noreferrer" className="social-icon-box social-twitter" aria-label="Twitter">
              <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/dishaforindia/" target="_blank" rel="noopener noreferrer" className="social-icon-box social-facebook" aria-label="Facebook">
              <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/indudishaforindia/" target="_blank" rel="noopener noreferrer" className="social-icon-box social-linkedin" aria-label="LinkedIn">
              <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/indusanjayaggarwal/" target="_blank" rel="noopener noreferrer" className="social-icon-box social-instagram" aria-label="Instagram">
              <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div className="footer-col links-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links-list">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/initiatives">Our Initiatives</Link></li>
            <li><Link href="/events">Upcoming Events</Link></li>
            <li><Link href="/testimonials">Testimonials</Link></li>
            <li><Link href="/gallery">Photo Gallery</Link></li>
          </ul>
        </div>

        {/* Col 3: Contact Info */}
        <div className="footer-col contact-col">
          <h3 className="footer-heading">Contact Details</h3>
          <ul className="footer-contact-list">
            <li>
              <span className="contact-icon" style={{ color: "var(--accent-orange)" }}>
                <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                </svg>
              </span>
              <a href="mailto:inaggarwal76@gmail.com">inaggarwal76@gmail.com</a>
            </li>
            <li>
              <span className="contact-icon" style={{ color: "var(--accent-orange)" }}>
                <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
                </svg>
              </span>
              <a href="tel:+91-9888877722">+91-9888877722</a>
            </li>
            <li>
              <span className="contact-icon" style={{ color: "var(--accent-orange)" }}>
                <svg style={{ width: "16px", height: "16px", marginTop: "3px" }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
                </svg>
              </span>
              <span>
                DISHA FOUNDATION,<br />
                Punjab, India.
              </span>
            </li>
            <li className="mt-3">
              <a 
                href="https://goo.gl/maps/MbtzonMSbep3VnDH8" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="map-btn-link"
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <svg style={{ width: "16px", height: "16px", marginRight: "6px" }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM3.707 3.293A1 1 0 002 4v10a1 1 0 00.293.707L6 18.414V5.586L3.707 3.293zM17.707 5.293L14 1.586v12.828l2.293 2.293A1 1 0 0018 16V6a1 1 0 00-.293-.707z" clipRule="evenodd"></path>
                </svg>
                View on Google Maps
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Newsletter */}
        <div className="footer-col newsletter-col">
          <h3 className="footer-heading">Join Our Mission</h3>
          <p className="newsletter-text">
            Subscribe to our newsletter to receive updates on upcoming events and community initiatives.
          </p>

          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email Address"
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-submit-btn">
                Subscribe
              </button>
            </form>
          ) : (
            <div className="newsletter-success-box">
              ✓ Thank you! You have subscribed successfully.
            </div>
          )}

          <div className="footer-cta-box mt-4" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link href="/volunteer" className="btn-primary" style={{ textAlign: "center" }}>
              Volunteer Registration
            </Link>
            <Link href="/donate" className="btn-secondary" style={{ border: "2px solid var(--accent-orange)", color: "var(--accent-orange)", textAlign: "center" }}>
              Support Our Cause (Donate)
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="container footer-bottom-content">
          <p>© 2026 Disha For India Foundation and Educational Trust. All Rights Reserved.</p>
          <p>Designed with ❤️ for social impact.</p>
        </div>
      </div>
    </footer>
  );
}
