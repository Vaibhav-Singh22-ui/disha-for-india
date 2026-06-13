"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const ROLE_IMPACT_MAP = {
  Teacher: {
    unit: "children classes",
    multiplier: 4,
    emoji: "📚",
    desc: "By teaching, you will directly improve the academic and language skills of underprivileged children.",
  },
  Doctor: {
    unit: "medical checkups",
    multiplier: 5,
    emoji: "🩺",
    desc: "By offering medical expertise, you will run health assessments and identify critical illnesses early.",
  },
  Counselor: {
    unit: "mental support calls",
    multiplier: 3,
    emoji: "🧠",
    desc: "By providing guidance, you will counsel students going through exam stress and mental fatigue.",
  },
  Trainers: {
    unit: "vocational skill sessions",
    multiplier: 2,
    emoji: "💼",
    desc: "By training youth in professional soft skills, you will double their employment chances.",
  },
  "Life Coach": {
    unit: "self-reliance mentorships",
    multiplier: 2,
    emoji: "⭐",
    desc: "By coaching youth, you will build their confidence and help them outline actionable goals.",
  },
  Photographers: {
    unit: "edited event captures",
    multiplier: 15,
    emoji: "📷",
    desc: "By documenting campaigns, your visuals will raise awareness and capture donors' hearts.",
  },
  Videographers: {
    unit: "promotional video edits",
    multiplier: 1,
    emoji: "🎥",
    desc: "By making video narratives, you will help tell powerful stories of people whose lives we touch.",
  },
};

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    contribution: "Teacher",
    hours: "4",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateImpact = () => {
    const role = formData.contribution;
    const hours = parseInt(formData.hours) || 2;
    const details = ROLE_IMPACT_MAP[role];
    if (!details) return null;

    const monthlyImpact = hours * details.multiplier;
    return {
      monthly: monthlyImpact,
      yearly: monthlyImpact * 12,
      unit: details.unit,
      emoji: details.emoji,
      desc: details.desc,
    };
  };

  const impact = calculateImpact();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.subject) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }
    setErrorMsg("");
    
    try {
      if (supabase) {
        const { error } = await supabase.from("volunteers").insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subject: formData.subject,
            contribution: formData.contribution,
            hours: parseInt(formData.hours) || 4,
            message: formData.message,
          },
        ]);

        if (error) {
          setErrorMsg(`Failed to submit application: ${error.message}`);
          return;
        }
      }
      setIsSubmitted(true);
    } catch (err) {
      setErrorMsg("An unexpected connection error occurred. Please try again.");
      console.error(err);
    }
  };

  return (
    <main style={{ paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "700px" }}>
        <div className="section-title-wrap" style={{ marginBottom: "40px" }}>
          <span className="section-subtitle">Make A Difference</span>
          <h1 className="section-title">Join As A Volunteer</h1>
        </div>

        <div className="glass-panel" style={{ padding: "40px", borderRadius: "24px" }}>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="volunteer-form">
              <p style={{ color: "var(--text-secondary)", lineHeight: "1.6", marginBottom: "35px", fontSize: "1rem", textAlign: "center" }}>
                "Everyone has the power to create an impact." Connect your time and expertise with children, youth, and educators.
              </p>

              {errorMsg && <div className="form-error-banner">{errorMsg}</div>}

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="vol-name">Full Name *</label>
                  <input
                    type="text"
                    id="vol-name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="vol-email">Email Address *</label>
                  <input
                    type="email"
                    id="vol-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="vol-phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="vol-phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Phone Number"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="vol-subject">Subject *</label>
                  <input
                    type="text"
                    id="vol-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="E.g., Volunteering request"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="vol-contrib">Area of Interest *</label>
                  <select
                    id="vol-contrib"
                    name="contribution"
                    value={formData.contribution}
                    onChange={handleInputChange}
                  >
                    <option value="Teacher">📚 Teacher</option>
                    <option value="Doctor">🩺 Doctor</option>
                    <option value="Counselor">🧠 Counselor</option>
                    <option value="Trainers">💼 Trainers</option>
                    <option value="Life Coach">⭐ Life Coach</option>
                    <option value="Photographers">📷 Photographers</option>
                    <option value="Videographers">🎥 Videographers</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="vol-hours">Hours per Month *</label>
                  <select
                    id="vol-hours"
                    name="hours"
                    value={formData.hours}
                    onChange={handleInputChange}
                  >
                    <option value="2">2 Hours</option>
                    <option value="3">3 Hours</option>
                    <option value="4">4 Hours</option>
                    <option value="5">5 Hours</option>
                    <option value="6">6 Hours</option>
                    <option value="8">8 Hours</option>
                    <option value="10">10 Hours</option>
                  </select>
                </div>
              </div>

              <div className="form-group full-width mt-3">
                <label htmlFor="vol-msg">Write a Message</label>
                <textarea
                  id="vol-msg"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="How would you like to contribute?"
                  rows={3}
                ></textarea>
              </div>

              {/* Dynamic Live Impact Estimator Box */}
              {impact && (
                <div className="live-impact-estimator-box">
                  <div className="estimator-header">
                    <span className="estimator-emoji">{impact.emoji}</span>
                    <h4>Estimated Monthly Social Impact</h4>
                  </div>
                  <p className="estimator-main-message">
                    By committing <strong className="gradient-text">{formData.hours} hours</strong>, you will deliver approx{" "}
                    <strong className="gradient-text">{impact.monthly} {impact.unit}</strong> per month! 
                    (That's <strong className="gradient-text">{impact.yearly} {impact.unit}</strong> per year!)
                  </p>
                  <p className="estimator-description">{impact.desc}</p>
                </div>
              )}

              <button type="submit" className="btn-primary full-width mt-4">
                Submit Application &amp; Join Us
              </button>
            </form>
          ) : (
            <div className="success-dashboard animate-fade">
              <div className="success-checkmark-box">
                <div className="checkmark-circle">
                  <span className="checkmark-icon">✓</span>
                </div>
              </div>
              
              <h2 className="success-title">Welcome, {formData.name}!</h2>
              <p className="success-intro">
                You are now on the path to making a difference. We have registered your application.
              </p>

              <div className="success-stats-card">
                <h3>YOUR COMMITTED ANNUAL CONTRIBUTION</h3>
                <div className="success-stat-item">
                  <span className="item-label">Hours Committed:</span>
                  <span className="item-val">{parseInt(formData.hours) * 12} hrs / year</span>
                </div>
                <div className="success-stat-item">
                  <span className="item-label">Estimated Social Impact:</span>
                  <span className="item-val gradient-text">
                    {impact.yearly} {impact.unit}
                  </span>
                </div>
              </div>

              <div className="success-checklist">
                <h3>Onboarding Status</h3>
                <ul>
                  <li className="checked">✓ Profile submission received</li>
                  <li className="pending">⏳ Call scheduling (Our team will email you at {formData.email})</li>
                  <li className="pending">⏳ Interactive training session</li>
                </ul>
              </div>

              <button 
                className="btn-primary mt-4" 
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    contribution: "Teacher",
                    hours: "4",
                    message: "",
                  });
                }}
              >
                Apply for Another Role
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
