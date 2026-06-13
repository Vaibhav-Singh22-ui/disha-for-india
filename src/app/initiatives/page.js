"use client";

import Services from "@/components/Services";

export default function InitiativesListPage() {
  return (
    <main style={{ paddingTop: "120px", paddingBottom: "60px" }}>
      <div className="container" style={{ margin: "40px auto 10px", textAlign: "center" }}>
        <h1 className="section-title">Our Key Initiatives</h1>
        <p style={{ maxWidth: "600px", margin: "20px auto 0", color: "var(--text-secondary)", lineHeight: "1.6" }}>
          We focus on providing structural, emotional, educational, financial, and ecological improvements within our local communities.
        </p>
      </div>
      <Services />
    </main>
  );
}
