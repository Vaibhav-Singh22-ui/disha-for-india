"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function EventRSVPModal({ isOpen, onClose, selectedEvent }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventTitle: "",
    tickets: "1",
    specialReq: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [seatNumbers, setSeatNumbers] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (selectedEvent) {
      setFormData((prev) => ({ ...prev, eventTitle: selectedEvent.title }));
    }
  }, [selectedEvent]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.eventTitle) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }
    setErrorMsg("");

    // Generate random Ticket ID and seats
    const newTicketId = "DFI-" + Math.floor(100000 + Math.random() * 900000);
    const count = parseInt(formData.tickets);
    const newSeats = Array.from({ length: count }, () => {
      const row = String.fromCharCode(65 + Math.floor(Math.random() * 8)); // A-H
      const num = Math.floor(1 + Math.random() * 25);
      return `${row}-${num}`;
    });

    try {
      if (supabase) {
        // Query event ID from events table
        let dbEventId = null;
        const { data: eventData, error: eventErr } = await supabase
          .from("events")
          .select("id")
          .eq("title", formData.eventTitle)
          .maybeSingle();

        if (eventData) {
          dbEventId = eventData.id;
        }

        // Insert RSVP
        const { error: rsvpErr } = await supabase.from("rsvps").insert([
          {
            event_id: dbEventId,
            event_title: formData.eventTitle,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            tickets: count,
            special_req: formData.specialReq,
            ticket_id: newTicketId,
            seat_numbers: newSeats,
          },
        ]);

        if (rsvpErr) {
          setErrorMsg(`Failed to confirm reservation: ${rsvpErr.message}`);
          return;
        }
      }

      setTicketId(newTicketId);
      setSeatNumbers(newSeats);
      setIsSubmitted(true);
    } catch (err) {
      setErrorMsg("An unexpected connection error occurred. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="volunteer-modal-overlay modal-backdrop-blur" onClick={onClose}>
      <div 
        className="volunteer-modal-content glass-panel animate-slide" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: isSubmitted ? "580px" : "650px" }}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close Modal">
          &times;
        </button>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="volunteer-form">
            <h2 className="modal-title-main">Confirm Your Reservation</h2>
            <p className="modal-subtitle-main">Secure your spot for the event</p>
            
            <div className="modal-header-divider"></div>

            {errorMsg && <div className="form-error-banner">{errorMsg}</div>}

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="rsvp-name">Full Name *</label>
                <input
                  type="text"
                  id="rsvp-name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="rsvp-email">Email Address *</label>
                <input
                  type="email"
                  id="rsvp-email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your Email"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="rsvp-phone">Phone Number *</label>
                <input
                  type="tel"
                  id="rsvp-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone Number"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="rsvp-tickets">Number of Tickets *</label>
                <select
                  id="rsvp-tickets"
                  name="tickets"
                  value={formData.tickets}
                  onChange={handleInputChange}
                >
                  <option value="1">1 Spot</option>
                  <option value="2">2 Spots</option>
                  <option value="3">3 Spots</option>
                  <option value="4">4 Spots</option>
                  <option value="5">5 Spots</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label htmlFor="rsvp-event">Event Selected *</label>
                <input
                  type="text"
                  id="rsvp-event"
                  name="eventTitle"
                  value={formData.eventTitle}
                  onChange={handleInputChange}
                  placeholder="Event title"
                  disabled={!!selectedEvent}
                  style={{ background: selectedEvent ? "rgba(255, 255, 255, 0.05)" : undefined, cursor: selectedEvent ? "not-allowed" : "text" }}
                  required
                />
              </div>
            </div>

            <div className="form-group full-width mt-3">
              <label htmlFor="rsvp-notes">Dietary / Accessibility Requirements</label>
              <textarea
                id="rsvp-notes"
                name="specialReq"
                value={formData.specialReq}
                onChange={handleInputChange}
                placeholder="Any special accommodations needed?"
                rows={2}
              ></textarea>
            </div>

            <button type="submit" className="btn-primary full-width mt-4">
              Book Ticket Pass
            </button>
          </form>
        ) : (
          <div className="success-dashboard animate-fade">
            <h2 className="success-title" style={{ fontSize: "1.8rem" }}>Ticket Reservation Confirmed!</h2>
            <p className="success-intro" style={{ marginBottom: "20px" }}>
              Your pass has been generated. A confirmation receipt copy was sent to {formData.email}.
            </p>

            {/* Premium Ticket Card visual layout */}
            <div 
              style={{
                background: "linear-gradient(135deg, rgba(18, 29, 58, 0.95), rgba(8, 13, 26, 0.98))",
                border: "2px solid var(--accent-orange)",
                borderRadius: "16px",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                marginBottom: "25px"
              }}
            >
              {/* Top Accent Strip */}
              <div style={{ background: "var(--accent-glow)", height: "6px" }}></div>
              
              {/* Ticket Details */}
              <div style={{ padding: "25px 25px 15px", display: "flex", justifyContent: "space-between", gap: "20px" }}>
                <div style={{ textAlign: "left", flex: 1 }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--accent-orange)", fontWeight: "800", letterSpacing: "1px", textTransform: "uppercase" }}>
                    Official Entry Pass
                  </span>
                  <h3 style={{ fontSize: "1.35rem", color: "#fff", fontWeight: "800", marginTop: "5px", marginBottom: "12px", lineHeight: "1.3" }}>
                    {formData.eventTitle}
                  </h3>
                  
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", fontSize: "0.85rem" }}>
                    <div>
                      <span style={{ color: "var(--text-secondary)", display: "block" }}>Date:</span>
                      <strong style={{ color: "#fff" }}>{selectedEvent?.date || "TBD"}</strong>
                    </div>
                    <div>
                      <span style={{ color: "var(--text-secondary)", display: "block" }}>Venue:</span>
                      <strong style={{ color: "#fff" }}>{selectedEvent?.location || "TBD"}</strong>
                    </div>
                    <div>
                      <span style={{ color: "var(--text-secondary)", display: "block" }}>Attendee:</span>
                      <strong style={{ color: "#fff" }}>{formData.name}</strong>
                    </div>
                    <div>
                      <span style={{ color: "var(--text-secondary)", display: "block" }}>Pass Count:</span>
                      <strong style={{ color: "#fff" }}>{formData.tickets} Spot{parseInt(formData.tickets) > 1 ? "s" : ""}</strong>
                    </div>
                  </div>
                </div>

                {/* QR Code section */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                  {/* Mock QR Code in CSS */}
                  <div 
                    style={{
                      background: "#fff",
                      padding: "8px",
                      borderRadius: "8px",
                      width: "90px",
                      height: "90px",
                      display: "grid",
                      gridTemplateColumns: "repeat(9, 1fr)",
                      gap: "2px"
                    }}
                  >
                    {/* Generates a complex-looking QR square mock */}
                    {Array.from({ length: 81 }).map((_, i) => (
                      <div 
                        key={i}
                        style={{
                          backgroundColor: (i % 3 === 0 || i % 7 === 2 || (i > 10 && i < 20) || (i > 50 && i % 4 === 1)) ? "#000" : "#fff"
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: "0.75rem", fontFamily: "monospace", color: "var(--text-secondary)", marginTop: "8px" }}>
                    {ticketId}
                  </span>
                </div>
              </div>

              {/* Dashed Separator Line */}
              <div 
                style={{
                  borderTop: "2px dashed var(--border-color)",
                  position: "relative",
                  margin: "10px 0"
                }}
              >
                {/* Left/Right Notch Cutouts */}
                <div style={{ width: "16px", height: "16px", background: "var(--bg-primary)", position: "absolute", left: "-8px", top: "-8px", borderRadius: "50%" }}></div>
                <div style={{ width: "16px", height: "16px", background: "var(--bg-primary)", position: "absolute", right: "-8px", top: "-8px", borderRadius: "50%" }}></div>
              </div>

              {/* Bottom ticket section */}
              <div style={{ padding: "10px 25px 25px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.8rem" }}>
                <div style={{ textAlign: "left" }}>
                  <span style={{ color: "var(--text-secondary)", display: "block" }}>Seats Assigned:</span>
                  <strong style={{ color: "var(--accent-gold)", letterSpacing: "1px" }}>{seatNumbers.join(", ")}</strong>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ color: "var(--text-secondary)", display: "block" }}>Status:</span>
                  <strong style={{ color: "#10b981" }}>✓ CONFIRMED</strong>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
              <button 
                className="btn-primary" 
                onClick={() => {
                  window.print();
                }}
              >
                Print Ticket Pass
              </button>
              <button 
                className="btn-secondary" 
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
