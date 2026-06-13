"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const CAMPAIGNS = {
  "Child Education": {
    label: "📚 Sponsor Child Education",
    desc: "Provides schooling supplies, books, uniforms, and educational tutors for children.",
    multiplierText: (val) => {
      if (val < 25) return `Sponsors school notebooks and basic stationary kits for ${Math.floor(val / 5)} children.`;
      if (val < 60) return `Sponsors a school uniform, study bag, and shoes for 1 child.`;
      if (val < 120) return `Sponsors tuition fees and study materials for 1 child for a full quarter (3 months).`;
      return `Sponsors the entire education cost of 1 child for a full academic year!`;
    }
  },
  "Healthcare Camps": {
    label: "🩺 Support Medical Camps",
    desc: "Funds free medical assessments, diagnostic kits, and essential medicines in rural zones.",
    multiplierText: (val) => {
      if (val < 25) return `Provides critical diagnostic health kits (glucose/BP checks) for ${Math.floor(val / 5)} rural patients.`;
      if (val < 60) return `Funds general diagnostic services and essential pharmacy kits for ${Math.floor(val / 4)} patients.`;
      if (val < 120) return `Covers logistics and doctor fees for running a primary care clinic session for 1 day.`;
      return `Sponsors a full eye-diagnostic camp testing 40+ patients and supplying free glasses.`;
    }
  },
  "Green India": {
    label: "🌱 Clean & Green India",
    desc: "Supports native tree plantations, trash collections, and solar advocacy drives.",
    multiplierText: (val) => {
      const trees = Math.floor(val / 4);
      if (val < 25) return `Plants and nurtures ${trees} native tree saplings for their critical first year.`;
      if (val < 60) return `Plants ${trees} saplings and funds zero-waste awareness toolkits for 5 families.`;
      if (val < 120) return `Supports planting ${trees} saplings and funds trash clean-up tools for an entire street volunteer crew.`;
      return `Plants ${trees} saplings and sponsors solar power information kits for 15 agricultural shops.`;
    }
  }
};

const PRESETS = [15, 35, 75, 150];

export default function DonatePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    campaign: "Child Education",
    amount: "35",
    paymentMethod: "card",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    upiId: "",
  });

  const [isPaid, setIsPaid] = useState(false);
  const [receiptNumber, setReceiptNumber] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePresetClick = (val) => {
    setFormData((prev) => ({ ...prev, amount: val.toString() }));
  };

  const handlePay = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.amount) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }
    setErrorMsg("");

    // Generate random 80G tax receipt number
    const newReceipt = "DFI-80G-" + Math.floor(100000 + Math.random() * 900000);

    try {
      if (supabase) {
        const { error } = await supabase.from("donations").insert([
          {
            name: formData.name,
            email: formData.email,
            campaign: formData.campaign,
            amount: parseFloat(formData.amount),
            payment_method: formData.paymentMethod,
            receipt_number: newReceipt,
          },
        ]);

        if (error) {
          setErrorMsg(`Failed to register donation: ${error.message}`);
          return;
        }
      }

      setReceiptNumber(newReceipt);
      setIsPaid(true);
    } catch (err) {
      setErrorMsg("An unexpected connection error occurred. Please try again.");
      console.error(err);
    }
  };

  const currentAmount = parseFloat(formData.amount) || 0;
  const impactMessage = CAMPAIGNS[formData.campaign]?.multiplierText(currentAmount) || "";

  return (
    <main style={{ paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "650px" }}>
        <div className="section-title-wrap" style={{ marginBottom: "40px" }}>
          <span className="section-subtitle">Empower Communities</span>
          <h1 className="section-title">Support Our Cause</h1>
        </div>

        <div className="glass-panel" style={{ padding: "40px", borderRadius: "24px" }}>
          {!isPaid ? (
            <form onSubmit={handlePay} className="volunteer-form">
              <p style={{ color: "var(--text-secondary)", lineHeight: "1.6", marginBottom: "35px", fontSize: "1rem", textAlign: "center" }}>
                Your financial support drives education, healthcare, ecological drives, and vocational programs. Make a secure, tax-deductible contribution.
              </p>

              {errorMsg && <div className="form-error-banner" style={{ marginBottom: "20px" }}>{errorMsg}</div>}

              <div className="form-group">
                <label>Select Cause *</label>
                <select 
                  name="campaign" 
                  value={formData.campaign} 
                  onChange={handleInputChange}
                  style={{ marginBottom: "15px" }}
                >
                  {Object.keys(CAMPAIGNS).map((key) => (
                    <option key={key} value={key}>{CAMPAIGNS[key].label}</option>
                  ))}
                </select>
              </div>

              {/* Donation Amount selector */}
              <div className="form-group" style={{ marginBottom: "15px" }}>
                <label>Donation Amount (USD) *</label>
                <div style={{ display: "flex", gap: "10px", margin: "5px 0 10px" }}>
                  {PRESETS.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => handlePresetClick(val)}
                      style={{
                        flex: 1,
                        padding: "10px",
                        borderRadius: "10px",
                        border: formData.amount === val.toString() ? "2px solid var(--accent-orange)" : "1px solid var(--border-color)",
                        background: formData.amount === val.toString() ? "rgba(255, 94, 54, 0.1)" : "rgba(255, 255, 255, 0.02)",
                        color: "#fff",
                        cursor: "pointer",
                        fontFamily: "var(--font-heading)",
                        fontWeight: "700"
                      }}
                    >
                      ${val}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  name="amount"
                  min="5"
                  value={formData.amount}
                  onChange={handleInputChange}
                  placeholder="Enter custom amount (Min $5)"
                  required
                />
              </div>

              {/* Live Impact Estimator Box */}
              {currentAmount > 0 && (
                <div className="live-impact-estimator-box" style={{ marginTop: "5px", marginBottom: "20px", borderColor: "var(--accent-orange)" }}>
                  <div className="estimator-header">
                    <span className="estimator-emoji">✨</span>
                    <h4 style={{ color: "var(--accent-orange)" }}>Your Social Impact Estimation</h4>
                  </div>
                  <p className="estimator-main-message" style={{ fontSize: "0.95rem" }}>
                    A contribution of <strong className="gradient-text">${currentAmount}</strong> will:
                  </p>
                  <p className="estimator-description" style={{ color: "#fff", fontWeight: "600", fontSize: "0.9rem" }}>
                    {impactMessage}
                  </p>
                </div>
              )}

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="don-name">Full Name *</label>
                  <input
                    type="text"
                    id="don-name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="don-email">Email Address *</label>
                  <input
                    type="email"
                    id="don-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Your Email"
                    required
                  />
                </div>
              </div>

              {/* Payment options */}
              <div style={{ marginTop: "20px" }}>
                <label style={{ fontSize: "0.85rem", fontWeight: "700", color: "var(--text-secondary)", display: "block", marginBottom: "8px" }}>Payment Details</label>
                
                <div style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem", cursor: "pointer" }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === "card"}
                      onChange={handleInputChange}
                    />
                    <span>💳 Credit/Debit Card</span>
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.9rem", cursor: "pointer" }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === "upi"}
                      onChange={handleInputChange}
                    />
                    <span>📱 UPI Payment</span>
                  </label>
                </div>

                {formData.paymentMethod === "card" ? (
                  <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "15px", borderRadius: "12px", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="Card Number (4111 2222 3333 4444)"
                      maxLength="19"
                      required
                    />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                      <input
                        type="text"
                        name="cardExpiry"
                        value={formData.cardExpiry}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        maxLength="5"
                        required
                      />
                      <input
                        type="password"
                        name="cardCvv"
                        value={formData.cardCvv}
                        onChange={handleInputChange}
                        placeholder="CVV"
                        maxLength="3"
                        required
                      />
                    </div>
                  </div>
                ) : (
                  <div style={{ background: "rgba(255,255,255,0.01)", border: "1px solid var(--border-color)", padding: "15px", borderRadius: "12px" }}>
                    <input
                      type="text"
                      name="upiId"
                      value={formData.upiId}
                      onChange={handleInputChange}
                      placeholder="Enter UPI ID (e.g. user@okhdfcbank)"
                      required
                    />
                    <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)", display: "block", marginTop: "8px" }}>
                      Supports GPay, PhonePe, Paytm, and BHIM UPI transfers.
                    </span>
                  </div>
                )}
              </div>

              <button type="submit" className="btn-primary full-width mt-4">
                Process Secure Donation of ${currentAmount}
              </button>
            </form>
          ) : (
            <div className="success-dashboard animate-fade">
              <div className="success-checkmark-box">
                <div className="checkmark-circle">
                  <span className="checkmark-icon">✓</span>
                </div>
              </div>
              
              <h2 className="success-title">Thank You for Your Support!</h2>
              <p className="success-intro">
                We received your gift of <strong>${formData.amount}</strong> to support <strong>{CAMPAIGNS[formData.campaign]?.label}</strong>.
              </p>

              {/* Official Donation Receipt Visual */}
              <div 
                style={{
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "16px",
                  padding: "20px",
                  textAlign: "left",
                  fontSize: "0.85rem",
                  lineHeight: "1.5",
                  marginBottom: "25px",
                  position: "relative"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "15px", borderBottom: "1px solid var(--border-color)", paddingBottom: "10px" }}>
                  <strong>TAX EXEMPTION RECEIPT</strong>
                  <span style={{ fontFamily: "monospace", color: "var(--accent-gold)" }}>{receiptNumber}</span>
                </div>
                
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "15px" }}>
                  <div>
                    <span style={{ color: "var(--text-secondary)", display: "block" }}>Donor Name:</span>
                    <strong>{formData.name}</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-secondary)", display: "block" }}>Donation Date:</span>
                    <strong>{new Date().toLocaleDateString()}</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-secondary)", display: "block" }}>Amount Donated:</span>
                    <strong style={{ fontSize: "1rem", color: "var(--accent-orange)" }}>${formData.amount}.00 USD</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-secondary)", display: "block" }}>Fund Allocation:</span>
                    <strong>{formData.campaign}</strong>
                  </div>
                </div>

                <div style={{ background: "rgba(245, 176, 65, 0.05)", padding: "10px", borderRadius: "8px", border: "1px dashed rgba(245,176,65,0.2)" }}>
                  <span style={{ display: "block", fontWeight: "700", fontSize: "0.8rem", color: "var(--accent-gold)", marginBottom: "4px" }}>
                    Section 80G Tax Exemption Eligible
                  </span>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", margin: 0 }}>
                    Disha For India Foundation and Educational Trust is a registered charity. Tax benefits are available under Section 80G of the Income Tax Act. A formal receipt certificate has been emailed to {formData.email}.
                  </p>
                </div>
              </div>

              <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
                <button className="btn-primary" onClick={() => window.print()}>
                  Download PDF Receipt
                </button>
                <button 
                  className="btn-secondary" 
                  onClick={() => {
                    setIsPaid(false);
                    setFormData({
                      name: "",
                      email: "",
                      campaign: "Child Education",
                      amount: "35",
                      paymentMethod: "card",
                      cardNumber: "",
                      cardExpiry: "",
                      cardCvv: "",
                      upiId: "",
                    });
                  }}
                >
                  Make Another Gift
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
