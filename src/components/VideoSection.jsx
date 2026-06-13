"use client";

import { useState } from "react";

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="video-section-wrapper">
      {/* Background Video */}
      <div className="video-bg-container">
        <video 
          className="video-bg-el" 
          autoPlay 
          loop 
          muted 
          playsInline 
          poster="https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-2.jpg"
        >
          <source src="https://dishaforindia.org/wp-content/themes/dishaforindia/assets/images/gallery/MyVideo.mp4" type="video/mp4" />
          <source src="https://dishaforindia.org/wp-content/themes/dishaforindia/assets/images/gallery/MyVideo.webm" type="video/webm" />
        </video>
        <div className="video-bg-overlay"></div>
      </div>

      {/* Content overlay */}
      <div className="container video-content-container">
        <div className="video-content-box animate-fade">
          <div className="video-tag-box">
            <span className="star-icon">✨</span>
            <span className="video-tag-text">Help Other People</span>
          </div>
          <h2 className="video-heading">
            Our fingerprints on the<br />
            lives we touch never fade.
          </h2>
          <div className="video-actions">
            <a href="#about" className="btn-primary">
              Explore Our Cause
            </a>
            <button 
              className="play-pulse-btn" 
              onClick={() => setIsPlaying(true)}
              aria-label="Play Video"
            >
              <span className="play-icon">&#9658;</span>
              <span className="pulse-ring ring-1"></span>
              <span className="pulse-ring ring-2"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Pop-up Video Player Modal */}
      {isPlaying && (
        <div className="video-player-modal modal-backdrop-blur">
          <div className="video-player-container glass-panel">
            <button 
              className="video-close-btn" 
              onClick={() => setIsPlaying(false)}
              aria-label="Close Player"
            >
              &times;
            </button>
            <div className="video-wrapper">
              <video controls autoPlay className="full-video-el">
                <source src="https://dishaforindia.org/wp-content/themes/dishaforindia/assets/images/gallery/MyVideo.mp4" type="video/mp4" />
                <source src="https://dishaforindia.org/wp-content/themes/dishaforindia/assets/images/gallery/MyVideo.webm" type="video/webm" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
