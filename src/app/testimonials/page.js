"use client";

import Testimonials from "@/components/Testimonials";

export default function TestimonialsPage() {
  return (
    <main style={{ paddingTop: "120px", paddingBottom: "60px" }}>
      <div className="container" style={{ margin: "40px auto 10px", textAlign: "center" }}>
        <h1 className="section-title">What People Say</h1>
        <p style={{ maxWidth: "600px", margin: "20px auto 0", color: "var(--text-secondary)", lineHeight: "1.6" }}>
          Read reviews and testimonials from volunteers, workshop attendees, and local community leaders who have been impacted by our trust.
        </p>
      </div>
      <Testimonials />
    </main>
  );
}
