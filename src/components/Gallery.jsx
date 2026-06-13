"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const IMAGES = [
  { url: "https://dishaforindia.org/wp-content/uploads/2023/05/2-1.jpg", tag: "Youth & Careers" },
  { url: "https://dishaforindia.org/wp-content/uploads/2023/05/1-2.jpg", tag: "Youth & Careers" },
  { url: "https://dishaforindia.org/wp-content/uploads/2023/05/3-1.jpg", tag: "Youth & Careers" },
  { url: "https://dishaforindia.org/wp-content/uploads/2023/04/disha-1.jpg", tag: "Plantation" },
  { url: "https://dishaforindia.org/wp-content/uploads/2023/04/disha-2.jpg", tag: "Plantation" },
  { url: "https://dishaforindia.org/wp-content/uploads/2023/04/disha-3.jpg", tag: "Plantation" },
  { url: "https://dishaforindia.org/wp-content/uploads/2021/08/gallery-2-5.jpg", tag: "Launch" },
  { url: "https://dishaforindia.org/wp-content/uploads/2021/08/gallery-2-4.jpg", tag: "Launch" },
  { url: "https://dishaforindia.org/wp-content/uploads/2021/08/gallery-2-3.jpg", tag: "Launch" },
  { url: "https://dishaforindia.org/wp-content/uploads/2021/08/gallery-2-2.jpg", tag: "Launch" }
];

const CATEGORIES = ["All", "Launch", "Plantation", "Youth & Careers"];

export default function Gallery({ activeFilterTag = "All", onFilterTagChange }) {
  const [index, setIndex] = useState(-1);
  const [images, setImages] = useState(IMAGES);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        if (supabase) {
          const { data, error } = await supabase
            .from("gallery")
            .select("*")
            .order("created_at", { ascending: true });
          
          if (!error && data && data.length > 0) {
            setImages(data.map((img) => ({ url: img.url, tag: img.tag })));
          }
        }
      } catch (err) {
        console.error("Error fetching gallery from Supabase:", err);
      }
    };

    fetchImages();
  }, []);

  const filteredImages = activeFilterTag === "All"
    ? images
    : images.filter((img) => img.tag === activeFilterTag);

  const openLightbox = (idx) => setIndex(idx);
  const closeLightbox = () => setIndex(-1);

  const prevImage = (e) => {
    e.stopPropagation();
    setIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setIndex((prev) => (prev + 1) % filteredImages.length);
  };

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <div className="section-title-wrap">
          <span className="section-subtitle">Visual Highlights</span>
          <h2 className="section-title">Photo Gallery</h2>
        </div>

        {/* Gallery Filter Buttons */}
        <div className="events-filter-controls" style={{ marginBottom: "40px" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeFilterTag === cat ? "active" : ""}`}
              onClick={() => onFilterTagChange && onFilterTagChange(cat)}
            >
              {cat === "Launch" ? "Launch 2021" : cat === "Plantation" ? "Green Drives" : cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredImages.map((img, idx) => (
            <div 
              key={idx} 
              className="gallery-item glass-panel animate-fade"
              onClick={() => openLightbox(idx)}
            >
              <img src={img.url} alt={`Disha for India gallery ${idx + 1}`} className="gallery-img" />
              <div className="gallery-hover-overlay">
                <span className="plus-icon">&#43;</span>
                <span className="hover-label">{img.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay */}
      {index !== -1 && filteredImages.length > 0 && (
        <div className="lightbox-overlay modal-backdrop-blur" onClick={closeLightbox}>
          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close Lightbox">
            &times;
          </button>
          
          <button className="lightbox-arrow prev" onClick={prevImage} aria-label="Previous Image">
            &#10094;
          </button>
          
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img 
              src={filteredImages[index].url} 
              alt={`Disha for India gallery fullsize ${index + 1}`} 
              className="lightbox-main-img animate-fade"
            />
            <div className="lightbox-counter">
              {filteredImages[index].tag} • {index + 1} / {filteredImages.length}
            </div>
          </div>

          <button className="lightbox-arrow next" onClick={nextImage} aria-label="Next Image">
            &#10095;
          </button>
        </div>
      )}
    </section>
  );
}
