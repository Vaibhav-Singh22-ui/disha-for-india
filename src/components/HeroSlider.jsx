"use client";

import { useState, useEffect, useRef } from "react";

const SLIDES = [
  {
    image: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-1.jpg",
    title: "Disha For India",
    subtitle: "DISHA FOR INDIA FOUNDATION AND EDUCATIONAL TRUST",
    tagline: "WE EMPOWER | WE MAKE THE DIFFERENCE",
  },
  {
    image: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-1-1.jpg",
    title: "Shape a Better Future",
    subtitle: "DISHA FOR INDIA FOUNDATION AND EDUCATIONAL TRUST",
    tagline: "COACHING AND EMPOWERING GENERATIONS",
  },
  {
    image: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-2.jpg",
    title: "Ignite the Passion Within",
    subtitle: "DISHA FOR INDIA FOUNDATION AND EDUCATIONAL TRUST",
    tagline: "BUILDING SKILLS, IMPROVING LIVES",
  },
  {
    image: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-3.jpg",
    title: "Create Lasting Impact",
    subtitle: "DISHA FOR INDIA FOUNDATION AND EDUCATIONAL TRUST",
    tagline: "EVERY VOICE MATTERS, EVERY HAND HELPS",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const startSlider = () => {
    stopSlider();
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
  };

  const stopSlider = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startSlider();
    return () => stopSlider();
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
    startSlider();
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    startSlider();
  };

  const selectSlide = (index) => {
    setCurrent(index);
    startSlider();
  };

  return (
    <section id="home" className="hero-slider-section">
      <div className="hero-slides-container">
        {SLIDES.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === current ? "active" : ""}`}
            style={{ backgroundImage: `linear-gradient(rgba(10, 15, 29, 0.5), rgba(10, 15, 29, 0.7)), url(${slide.image})` }}
          >
            <div className="container hero-content-wrapper">
              <div className="hero-content">
                <span className="hero-tagline animate-text-tag">{slide.tagline}</span>
                <h1 className="hero-title animate-text-title">{slide.title}</h1>
                <p className="hero-subtitle animate-text-sub">{slide.subtitle}</p>
                <div className="hero-buttons animate-text-btn">
                  <a href="#about" className="btn-primary">
                    Learn About Us
                  </a>
                  <a href="#services" className="btn-secondary ml-3" style={{ border: "2px solid #fff", color: "#fff" }}>
                    Our Initiatives
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="slider-arrow prev" onClick={prevSlide} aria-label="Previous Slide">
        &#10094;
      </button>
      <button className="slider-arrow next" onClick={nextSlide} aria-label="Next Slide">
        &#10095;
      </button>

      <div className="slider-pagination">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            className={`pagination-dot ${index === current ? "active" : ""}`}
            onClick={() => selectSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
}
