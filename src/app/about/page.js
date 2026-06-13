"use client";

import AboutUs from "@/components/AboutUs";

export default function AboutPage() {
  return (
    <main style={{ paddingTop: "120px" }}>
      <div className="container" style={{ margin: "40px auto 20px", textAlign: "center" }}>
        <h1 className="section-title">About Our Trust</h1>
        <p style={{ maxWidth: "600px", margin: "20px auto 0", color: "var(--text-secondary)", lineHeight: "1.6" }}>
          Disha For India Foundation and Educational Trust is committed to community upliftment, educational reforms, and individual wellness counseling.
        </p>
      </div>
      <AboutUs />
    </main>
  );
}
