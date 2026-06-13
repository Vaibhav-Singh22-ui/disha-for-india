"use client";

import Link from "next/link";

const INITIATIVES = [
  {
    title: "Emotional Wellness & Healthcare",
    slug: "emotional-wellness",
    desc: "Nurturing mental resilience and bodily health. We offer counseling, mindfulness training, life coaching, and community health camps.",
    color: "var(--accent-gold)",
    thumbnail: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-2.jpg",
  },
  {
    title: "Ignite (Academics)",
    slug: "ignite-academics",
    desc: "Reforming classrooms by educating the educators. We spark innovation in students and train teachers in progressive pedagogy.",
    color: "var(--accent-orange)",
    thumbnail: "https://dishaforindia.org/wp-content/uploads/2021/08/faq-box-1-1.jpg",
  },
  {
    title: "Entrepreneurship Development",
    slug: "entrepreneurship",
    desc: "Turning job seekers into job creators. We guide youth through market analysis, business models, funding, and startup incubation.",
    color: "var(--accent-orange)",
    thumbnail: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-1-1.jpg",
  },
  {
    title: "Financial Literacy",
    slug: "financial-literacy",
    desc: "Demystifying savings, budgeting, and investment strategies. Empowering families to make wise fiscal decisions and utilize state benefits.",
    color: "var(--accent-gold)",
    thumbnail: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-1.jpg",
  },
  {
    title: "Clean & Green India",
    slug: "clean-green",
    desc: "Nurturing ecological accountability. We conduct tree plantations, local clean-ups, waste recycling programs, and solar advocacy campaigns.",
    color: "#10b981",
    thumbnail: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-3.jpg",
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-title-wrap">
          <span className="section-subtitle">Our Work Areas</span>
          <h2 className="section-title">Envisioning a Better India</h2>
        </div>

        <div className="services-grid">
          {INITIATIVES.map((item, index) => (
            <Link 
              key={index} 
              href={`/initiatives/${item.slug}`} 
              className="service-card glass-panel" 
              style={{ 
                "--hover-accent": item.color,
                padding: "0",
                borderRadius: "20px",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                textDecoration: "none"
              }}
            >
              {/* Card Image Header */}
              <div style={{ height: "180px", overflow: "hidden", position: "relative" }}>
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  className="service-card-image" 
                />
                <div style={{ position: "absolute", bottom: "10px", left: "15px", background: "rgba(8,13,26,0.85)", color: "#fff", padding: "4px 10px", borderRadius: "10px", fontSize: "0.75rem", fontWeight: "700", border: "1px solid var(--border-color)" }}>
                  Initiative
                </div>
              </div>

              {/* Card Content */}
              <div style={{ padding: "25px 25px 30px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <h3 className="service-card-title" style={{ fontSize: "1.25rem", margin: "0" }}>{item.title}</h3>
                <p className="service-card-desc" style={{ fontSize: "0.9rem", lineHeight: "1.5", margin: "10px 0 20px" }}>{item.desc}</p>
                <div className="service-card-footer" style={{ marginTop: "auto" }}>
                  <span className="learn-more-text" style={{ color: item.color, fontSize: "0.9rem", fontWeight: "600", display: "inline-flex", alignItems: "center", gap: "5px" }}>
                    Read More <span className="arrow">&rarr;</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
