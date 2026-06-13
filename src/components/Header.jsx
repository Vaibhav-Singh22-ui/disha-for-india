"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <div className="header-top">
        <div className="container header-top-content">
          <div className="header-contact-info">
            <span className="contact-item">
              <svg className="icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
              </svg>
              <a href="mailto:inaggarwal76@gmail.com">inaggarwal76@gmail.com</a>
            </span>
            <span className="contact-item">
              <svg className="icon" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
              </svg>
              <a href="tel:+91-9888877722">+91-9888877722</a>
            </span>
          </div>
          <div className="header-top-right">
            <a 
              href="https://goo.gl/maps/MbtzonMSbep3VnDH8" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="map-link-btn"
            >
              Visit Map
            </a>
            <div className="social-links">
              <a href="https://twitter.com/dishaforindia" target="_blank" rel="noopener noreferrer" className="social-twitter" aria-label="Twitter">
                <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="https://www.facebook.com/dishaforindia/" target="_blank" rel="noopener noreferrer" className="social-facebook" aria-label="Facebook">
                <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/indudishaforindia/" target="_blank" rel="noopener noreferrer" className="social-linkedin" aria-label="LinkedIn">
                <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a href="https://www.instagram.com/indusanjayaggarwal/" target="_blank" rel="noopener noreferrer" className="social-instagram" aria-label="Instagram">
                <svg style={{ width: "16px", height: "16px" }} fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="container header-main-content">
          <Link href="/" className="logo-link">
            <img
              src={
                theme === "dark"
                  ? "https://dishaforindia.org/wp-content/themes/dishaforindia/assets/images/logo-light.png"
                  : "https://dishaforindia.org/wp-content/themes/dishaforindia/assets/images/logo-dark.png"
              }
              alt="Disha For India Logo"
              className="logo-img"
            />
          </Link>

          <nav className="desktop-nav">
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/initiatives">Our Work</Link></li>
              <li><Link href="/events">Events</Link></li>
              <li><Link href="/testimonials">Testimonials</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>

          <div className="header-actions">
            <button 
              className="theme-toggle" 
              onClick={toggleTheme} 
              aria-label="Toggle Theme"
              style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              {theme === "dark" ? (
                /* Sun SVG icon */
                <svg style={{ width: "18px", height: "18px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5"></circle>
                  <line x1="12" y1="1" x2="12" y2="3"></line>
                  <line x1="12" y1="21" x2="12" y2="23"></line>
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                  <line x1="1" y1="12" x2="3" y2="12"></line>
                  <line x1="21" y1="12" x2="23" y2="12"></line>
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
              ) : (
                /* Moon SVG icon */
                <svg style={{ width: "18px", height: "18px" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
              )}
            </button>
            <Link href="/volunteer" className="btn-primary desktop-cta">
              Create an Impact
            </Link>
            <Link href="/donate" className="btn-secondary desktop-cta" style={{ border: "2px solid var(--accent-orange)", color: "var(--accent-orange)", padding: "10px 22px", fontSize: "0.85rem" }}>
              Donate
            </Link>
            <button 
              className="mobile-menu-toggle" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Mobile Menu"
            >
              <span className={`bar ${mobileMenuOpen ? "open" : ""}`}></span>
              <span className={`bar ${mobileMenuOpen ? "open" : ""}`}></span>
              <span className={`bar ${mobileMenuOpen ? "open" : ""}`}></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-menu-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <nav className="mobile-nav">
          <ul>
            <li><Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
            <li><Link href="/about" onClick={() => setMobileMenuOpen(false)}>About Us</Link></li>
            <li><Link href="/initiatives" onClick={() => setMobileMenuOpen(false)}>Our Work</Link></li>
            <li><Link href="/events" onClick={() => setMobileMenuOpen(false)}>Events</Link></li>
            <li><Link href="/testimonials" onClick={() => setMobileMenuOpen(false)}>Testimonials</Link></li>
            <li><Link href="/gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</Link></li>
            <li><Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link></li>
            <li className="mobile-cta-li" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <Link 
                href="/volunteer" 
                className="btn-primary" 
                onClick={() => setMobileMenuOpen(false)}
              >
                Create an Impact
              </Link>
              <Link 
                href="/donate" 
                className="btn-secondary" 
                style={{ border: "2px solid var(--accent-orange)", color: "var(--accent-orange)", textAlign: "center" }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Donate Support
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
