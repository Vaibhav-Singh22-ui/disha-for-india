"use client";

import ProfileCard from "@/components/ProfileCard";

export default function FounderPage() {
  return (
    <main style={{ paddingTop: "120px", paddingBottom: "60px" }}>
      <div className="container" style={{ margin: "40px auto 20px", textAlign: "center" }}>
        <h1 className="section-title">Founder Profile</h1>
        <p style={{ maxWidth: "600px", margin: "20px auto 0", color: "var(--text-secondary)", lineHeight: "1.6" }}>
          Meet the visionary leader guiding Disha For India's wellness and community empowerment goals.
        </p>
      </div>
      <ProfileCard />
    </main>
  );
}
