"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const TESTIMONIALS = [
  {
    name: "Jaswinder Singh",
    role: "Associated Volunteer",
    quote: "I am associated with this NGO for the last 5 years. They are doing exceptionally great work in uplifting the lives of young individuals and creating real employability changes.",
    image: "https://dishaforindia.org/wp-content/uploads/2021/08/testimonial-2-2.jpg",
  },
  {
    name: "Neeru Garg",
    role: "Education Consultant",
    quote: "I know Indu for the last 10 years and she is a very powerful personality. Her dedication to training students and mentoring wellness coach professionals is inspiring.",
    image: "https://dishaforindia.org/wp-content/uploads/2021/08/testimonial-2-3.jpg",
  },
  {
    name: "Mandeep Singh",
    role: "Workshop Attendee",
    quote: "I attended the 'Break the Limits' self-development event. It really shifted my perception about life and success, and ignited a lifelong drive within me.",
    image: "https://dishaforindia.org/wp-content/uploads/2021/08/testimonial-2-1.jpg",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [testimonials, setTestimonials] = useState(TESTIMONIALS);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        if (supabase) {
          const { data, error } = await supabase
            .from("testimonials")
            .select("*")
            .order("created_at", { ascending: true });
          
          if (!error && data && data.length > 0) {
            setTestimonials(data);
          }
        }
      } catch (err) {
        console.error("Error fetching testimonials from Supabase:", err);
      }
    };

    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (testimonials.length === 0) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container">
        <div className="section-title-wrap">
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">What They Say About Disha</h2>
        </div>

        <div className="testimonials-wrapper glass-panel">
          {/* Quote bubble content */}
          <div className="testimonial-content-slider">
            {testimonials.map((item, index) => (
              <div 
                key={index} 
                className={`testimonial-slide ${index === active ? "active" : ""}`}
              >
                <div className="quote-mark">“</div>
                <p className="testimonial-quote">{item.quote}</p>
                <h3 className="testimonial-author">{item.name}</h3>
                <span className="testimonial-role">{item.role}</span>
              </div>
            ))}
          </div>

          {/* Sync thumbnails */}
          <div className="testimonial-thumbnails">
            {testimonials.map((item, index) => (
              <button
                key={index}
                className={`thumb-btn ${index === active ? "active" : ""}`}
                onClick={() => setActive(index)}
                aria-label={`Show testimonial from ${item.name}`}
              >
                <div className="thumb-img-wrapper">
                  <img src={item.image} alt={item.name} className="thumb-img" />
                </div>
                <div className="thumb-glow-indicator"></div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
