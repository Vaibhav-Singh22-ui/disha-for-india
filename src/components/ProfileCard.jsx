"use client";

export default function ProfileCard({ onOpenModal }) {
  return (
    <section className="profile-section">
      <div className="container">
        <div className="profile-grid glass-panel">
          {/* Left bio column */}
          <div className="profile-bio-info">
            <div className="profile-badge-box">
              <span className="profile-badge">Founder & Leader</span>
            </div>
            <h2 className="profile-name">Indu Aggarwal</h2>
            <h3 className="profile-role">Entrepreneur &amp; Emotional Wellness Coach</h3>
            
            <div className="profile-line"></div>
            
            <p className="profile-desc">
              Indu Aggarwal is enriching lives by being a <strong>Leading Light</strong> and touching thousands 
              of lives through her holistic Training and Health awareness programs.
            </p>
            <p className="profile-desc">
              To pursue her passion of creating a meaningful impact, she transitioned from a 
              lucrative corporate career to establish her organizations: 
              <strong> "DISHA FOR SUCCESS"</strong> and <strong>"DISHA FOR INDIA FOUNDATION AND EDUCATIONAL TRUST."</strong>
            </p>
            
            <div className="profile-quote-block">
              <span className="quote-icon">“</span>
              <p>We make the difference by empowering people to live self-aware, healthy, happy, and wealthy lives.</p>
            </div>

            <div className="profile-actions">
              <button className="btn-primary" onClick={onOpenModal}>
                Collaborate with Indu
              </button>
              <a href="#about" className="btn-secondary ml-3">
                Our Foundation
              </a>
            </div>
          </div>

          {/* Right image column */}
          <div className="profile-image-box">
            <div className="profile-img-frame">
              <div className="frame-ring ring-orange"></div>
              <div className="frame-ring ring-gold"></div>
              <img 
                src="https://dishaforindia.org/wp-content/uploads/2021/08/profile.jpg" 
                alt="Indu Aggarwal - Founder of Disha For India" 
                className="profile-avatar-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
