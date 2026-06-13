"use client";

import { useRouter } from "next/navigation";
import EventRSVPModal from "@/components/EventRSVPModal";

export default function EventRSVPPageContent({ eventData }) {
  const router = useRouter();

  const handleClose = () => {
    router.push("/events");
  };

  return (
    <EventRSVPModal 
      isOpen={true} 
      onClose={handleClose} 
      selectedEvent={eventData} 
    />
  );
}
