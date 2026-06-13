"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const EVENTS_DATA = {
  upcoming: [
    {
      title: "Education Career Fair",
      desc: "Empowering students to find their vocational direction. Workshops, speaker sessions, and career counseling guides.",
      date: "Oct 18, 2026",
      location: "New Delhi Auditorium",
      image: "https://dishaforindia.org/wp-content/uploads/2021/08/faq-box-1-1.jpg",
      actionText: "RSVP & Register",
    },
    {
      title: "Youth Entrepreneurship Summit",
      desc: "Incubating business ideas from local visionaries. Learn pitching, business plans, and network with mentors.",
      date: "Nov 05, 2026",
      location: "Chandigarh Innovation Hub",
      image: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-2.jpg",
      actionText: "Secure Spot",
    }
  ],
  past: [
    {
      title: "Disha For India Trust Launch",
      desc: "Marking our pledge to skill over 5 lakh youth. Celebrated our inaugural training drive and laid the groundwork for wellness campaigns.",
      date: "Aug 15, 2021",
      location: "Ludhiana Campus",
      image: "https://dishaforindia.org/wp-content/uploads/2021/08/gallery-2-5.jpg",
      actionText: "View Gallery",
    },
    {
      title: "Clean & Green Plantation Drive",
      desc: "Planted over 5,000 native saplings in urban zones, advocating for clean energy and proper waste collection.",
      date: "Jun 05, 2024",
      location: "Punjab Green Belts",
      image: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-3.jpg",
      actionText: "Read Summary",
    }
  ]
};

export default function Events({ onOpenRSVP, onViewGallery }) {
  const [activeFilter, setActiveFilter] = useState("upcoming");
  const [selectedPastEvent, setSelectedPastEvent] = useState(null);
  const [events, setEvents] = useState(EVENTS_DATA);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        if (supabase) {
          const { data, error } = await supabase
            .from("events")
            .select("*")
            .order("created_at", { ascending: true });
          
          if (!error && data && data.length > 0) {
            const upcoming = data
              .filter((e) => e.status === "upcoming")
              .map((e) => ({
                id: e.id,
                title: e.title,
                desc: e.desc,
                date: e.date,
                location: e.location,
                image: e.image,
                actionText: e.action_text || "RSVP & Register",
              }));
            const past = data
              .filter((e) => e.status === "past")
              .map((e) => ({
                id: e.id,
                title: e.title,
                desc: e.desc,
                date: e.date,
                location: e.location,
                image: e.image,
                actionText: e.action_text || "Read Summary",
              }));
            setEvents({ upcoming, past });
          }
        }
      } catch (err) {
        console.error("Error fetching events from Supabase:", err);
      }
    };

    fetchEvents();
  }, []);

  const handleActionClick = (event) => {
    if (activeFilter === "upcoming") {
      onOpenRSVP(event);
    } else {
      if (event.actionText === "View Gallery") {
        onViewGallery("Launch");
      } else {
        setSelectedPastEvent(event);
      }
    }
  };

  return (
    <section id="events" className="events-section">
      <div className="container">
        <div className="section-title-wrap">
          <span className="section-subtitle">Events & Highlights</span>
          <h2 className="section-title">Making Waves in Communities</h2>
        </div>

        {/* Filter Tabs */}
        <div className="events-filter-controls">
          <button 
            className={`filter-btn ${activeFilter === "upcoming" ? "active" : ""}`}
            onClick={() => setActiveFilter("upcoming")}
          >
            Upcoming Events
          </button>
          <button 
            className={`filter-btn ${activeFilter === "past" ? "active" : ""}`}
            onClick={() => setActiveFilter("past")}
          >
            Past Events
          </button>
        </div>

        {/* Events Grid */}
        <div className="events-grid">
          {events[activeFilter].map((event, index) => (
            <div key={index} className="event-card glass-panel animate-slide">
              <div className="event-img-container">
                <img src={event.image} alt={event.title} className="event-card-img" />
                <span className="event-date-badge">{event.date}</span>
              </div>
              <div className="event-info-box">
                <span className="event-loc-tag">📍 {event.location}</span>
                <h3 className="event-card-title">{event.title}</h3>
                <p className="event-card-desc">{event.desc}</p>
                <div className="event-card-footer">
                  <button className="event-action-btn" onClick={() => handleActionClick(event)}>
                    {event.actionText} <span className="arrow">&rarr;</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Local Past Event Summary Modal */}
      {selectedPastEvent && (
        <div className="volunteer-modal-overlay modal-backdrop-blur" onClick={() => setSelectedPastEvent(null)}>
          <div className="volunteer-modal-content glass-panel animate-fade" onClick={(e) => e.stopPropagation()} style={{ maxWidth: "500px" }}>
            <button className="modal-close-btn" onClick={() => setSelectedPastEvent(null)}>&times;</button>
            <h2 className="modal-title-main" style={{ fontSize: "1.6rem" }}>{selectedPastEvent.title} Recap</h2>
            <p className="modal-subtitle-main" style={{ color: "var(--accent-gold)" }}>{selectedPastEvent.date} • {selectedPastEvent.location}</p>
            <div className="modal-header-divider"></div>
            
            <img src={selectedPastEvent.image} alt={selectedPastEvent.title} style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "12px", marginBottom: "20px" }} />
            
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.6", fontSize: "0.95rem", marginBottom: "20px" }}>
              {selectedPastEvent.title === "Clean & Green Plantation Drive" ? (
                "On World Environment Day 2024, our volunteer force planted over 5,000 native saplings in key urban zones across Punjab. We advocated for clean energy, zero-waste trash collection, and set up 15 local green maintenance committees to guarantee sapling survival. Over 200 volunteers contributed to the drive's immense success."
              ) : (
                "On August 15, 2021, we marked our official launch of the Disha For India Trust. The event celebrated our inaugural training drive and laid the groundwork for our healthcare and educational campaigns. We hosted 12 guest speakers, 30+ regional coordinators, and initialized our first digital lab project to bridge the digital divide."
              )}
            </p>
            
            <div className="success-stats-card" style={{ padding: "15px", marginBottom: "0" }}>
              <h3 style={{ fontSize: "0.8rem", letterSpacing: "1px" }}>EVENT METRICS</h3>
              <div className="success-stat-item">
                <span className="item-label">Impact Metric:</span>
                <span className="item-val gradient-text">{selectedPastEvent.title === "Clean & Green Plantation Drive" ? "5,000+ Saplings" : "5 Lakh Target Set"}</span>
              </div>
              <div className="success-stat-item">
                <span className="item-label">Volunteers Present:</span>
                <span className="item-val">{selectedPastEvent.title === "Clean & Green Plantation Drive" ? "200+" : "75+"}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
