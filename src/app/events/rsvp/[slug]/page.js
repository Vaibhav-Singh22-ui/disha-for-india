import EventRSVPPageContent from "@/components/EventRSVPPageContent";
import Link from "next/link";

const EVENTS_MAP = {
  "education-career-fair": {
    title: "Education Career Fair",
    date: "Oct 18, 2026",
    location: "New Delhi Auditorium"
  },
  "youth-entrepreneurship-summit": {
    title: "Youth Entrepreneurship Summit",
    date: "Nov 05, 2026",
    location: "Chandigarh Innovation Hub"
  }
};

export function generateStaticParams() {
  return [
    { slug: "education-career-fair" },
    { slug: "youth-entrepreneurship-summit" }
  ];
}

export default async function EventRSVPPage({ params }) {
  const { slug } = await params;
  const eventData = EVENTS_MAP[slug];

  if (!eventData) {
    return (
      <main style={{ paddingTop: "150px", paddingBottom: "100px", textAlign: "center" }}>
        <div className="container">
          <h2>Event Not Found</h2>
          <Link href="/events" className="btn-primary mt-3">Back to Events</Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container" style={{ margin: "20px auto 10px", textAlign: "center" }}>
        <h1 className="section-title">Event Ticket Pass</h1>
      </div>
      
      <div style={{ display: "flex", justifyContent: "center", padding: "0 20px" }}>
        <div className="glass-panel animate-slide" style={{ width: "100%", maxWidth: "600px", padding: "40px", borderRadius: "24px", position: "relative" }}>
          <EventRSVPPageContent eventData={eventData} />
        </div>
      </div>
    </main>
  );
}
