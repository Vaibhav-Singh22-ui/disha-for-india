"use client";

import { useState } from "react";

const DETAILS = {
  vision: {
    title: "VISION",
    text: "To improve employability quotient, skill quotient for improving society, to develop self aware Healthy , Happy and Wealthy Society.",
    quote: "Empowering minds, directing potentials, and transforming futures.",
    icon: (
      <svg style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
      </svg>
    ),
  },
  mission: {
    title: "MISSION",
    text: "Skill over 5 lakh youth to be employable and coach them to become Entrepreneurs. Ignite fire among academicians to transform education and empower academicians and students to live healthy, happy and wealthy lives.",
    quote: "Building the foundations of a self-reliant, skilled India.",
    icon: (
      <svg style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
      </svg>
    ),
  },
  passion: {
    title: "PASSION",
    text: "Live by our thoughts and values everyday and to ignite spark in people to live a Beautiful Life.",
    quote: "Infusing energy and guidance into lives every single day.",
    icon: (
      <svg style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
      </svg>
    ),
  },
};

export default function AboutUs() {
  const [activeTab, setActiveTab] = useState("vision");

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-grid">
          {/* Left Column: Premium Floating Image */}
          <div className="about-image-column">
            <div className="about-image-wrapper animate-float">
              <div className="image-backdrop-gradient"></div>
              <img
                src="https://dishaforindia.org/wp-content/uploads/2021/08/profile.png"
                alt="Disha for India Vision and Mission"
                className="about-main-img"
              />
            </div>
          </div>

          {/* Right Column: Tabbed Content */}
          <div className="about-content-column">
            <div className="block-title-left">
              <span className="section-subtitle">Who We Are</span>
              <h2 className="section-title-alt">Disha For India Foundation</h2>
              <p className="about-main-intro-text">
                "Education is the most powerful weapon which can be used to change the world." - Nelson Mandela. 
                Our endeavor is to create a positive and powerful impact in the world with Self Development Programs.
              </p>
            </div>

            {/* Tab Controls */}
            <div className="about-tabs-controls glass-panel">
              {Object.keys(DETAILS).map((key) => (
                <button
                  key={key}
                  className={`about-tab-btn ${activeTab === key ? "active" : ""}`}
                  onClick={() => setActiveTab(key)}
                >
                  <span className="tab-icon">{DETAILS[key].icon}</span>
                  <span className="tab-name">{DETAILS[key].title}</span>
                </button>
              ))}
            </div>

            {/* Active Tab Content Card */}
            <div className="about-tab-content-wrapper">
              <div className="about-tab-card glass-panel animate-fade">
                <h3 className="tab-card-title">
                  <span className="tab-card-accent-line"></span>
                  {DETAILS[activeTab].title}
                </h3>
                <p className="tab-card-quote">"{DETAILS[activeTab].quote}"</p>
                <p className="tab-card-body">{DETAILS[activeTab].text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
