"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Gallery from "@/components/Gallery";

function GalleryPageContent() {
  const searchParams = useSearchParams();
  const filterParam = searchParams.get("filter");
  const [filterTag, setFilterTag] = useState("All");

  useEffect(() => {
    if (filterParam) {
      // Map short tag parameters to full gallery tags
      if (filterParam === "Launch") {
        setFilterTag("Launch");
      } else if (filterParam === "Plantation") {
        setFilterTag("Plantation");
      } else {
        setFilterTag(filterParam);
      }
    }
  }, [filterParam]);

  return (
    <main style={{ paddingTop: "120px", paddingBottom: "60px" }}>
      <div className="container" style={{ margin: "40px auto 10px", textAlign: "center" }}>
        <h1 className="section-title">Disha In Action</h1>
        <p style={{ maxWidth: "600px", margin: "20px auto 0", color: "var(--text-secondary)", lineHeight: "1.6" }}>
          Browse through our visual gallery capturing our training sessions, environmental initiatives, and healthcare checkups.
        </p>
      </div>
      <Gallery activeFilterTag={filterTag} onFilterTagChange={setFilterTag} />
    </main>
  );
}

export default function GalleryPage() {
  return (
    <Suspense fallback={
      <main style={{ paddingTop: "150px", paddingBottom: "100px", textAlign: "center" }}>
        <div className="container">
          <h3>Loading Photo Gallery...</h3>
        </div>
      </main>
    }>
      <GalleryPageContent />
    </Suspense>
  );
}
