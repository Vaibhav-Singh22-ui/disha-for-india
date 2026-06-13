"use client";

import Events from "@/components/Events";
import { useRouter } from "next/navigation";

export default function EventsListPage() {
  const router = useRouter();

  const handleOpenRSVP = (event) => {
    const slug = event.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    router.push(`/events/rsvp/${slug}`);
  };

  const handleViewGallery = (tag) => {
    router.push(`/gallery?filter=${tag}`);
  };

  return (
    <main style={{ paddingTop: "120px", paddingBottom: "60px" }}>
      <div className="container" style={{ margin: "40px auto 10px", textAlign: "center" }}>
        <h1 className="section-title">Events &amp; Summits</h1>
        <p style={{ maxWidth: "600px", margin: "20px auto 0", color: "var(--text-secondary)", lineHeight: "1.6" }}>
          Explore our upcoming capacity-building seminars, green plantation programs, and past milestone launches.
        </p>
      </div>
      <Events onOpenRSVP={handleOpenRSVP} onViewGallery={handleViewGallery} />
    </main>
  );
}
