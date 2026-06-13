"use client";

import HeroSlider from "@/components/HeroSlider";
import Services from "@/components/Services";
import AboutUs from "@/components/AboutUs";
import VideoSection from "@/components/VideoSection";
import Events from "@/components/Events";
import StatsCounter from "@/components/StatsCounter";
import Testimonials from "@/components/Testimonials";
import ProfileCard from "@/components/ProfileCard";
import Gallery from "@/components/Gallery";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const handleOpenRSVP = (event) => {
    const slug = event.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    router.push(`/events/rsvp/${slug}`);
  };

  const handleViewGallery = (tag) => {
    router.push(`/gallery?filter=${tag}`);
  };

  return (
    <main>
      <HeroSlider />
      <Services />
      <AboutUs />
      <VideoSection />
      <Events onOpenRSVP={handleOpenRSVP} onViewGallery={handleViewGallery} />
      <StatsCounter />
      <Testimonials />
      <ProfileCard />
      <Gallery />
    </main>
  );
}
