import React from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

const SERVICE_DETAILS = {
  "emotional-wellness": {
    title: "Emotional Wellness & Healthcare",
    emoji: "🩺",
    banner: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-2.jpg",
    subtitle: "Nurturing Mental Resilience and Physical Well-being",
    philosophy: "A healthy mind in a healthy body forms the baseline of any progressive society. We believe in resolving emotional barriers and health issues at the root to let human potential flourish.",
    programs: [
      { name: "Mindfulness and Yoga Camps", desc: "Weekly guided stress management sessions held in public schools and corporate sectors." },
      { name: "One-on-One Counseling", desc: "Confidential therapy sessions for youth addressing exam pressure, career anxiety, and home stress." },
      { name: "Free Medical & Eye Checkups", desc: "Regular medical checkup drives in rural and underserved areas, supplying free diagnostic assessments and essential medicines." }
    ],
    metrics: [
      { label: "Beneficiaries Served", value: "10,000+" },
      { label: "Qualified Counselors", value: "25+" },
      { label: "Diagnostic Camps Run", value: "120+" }
    ],
    volunteerRole: "Doctors, clinical psychologists, counseling students, and yoga instructors are welcome to lead medical camps and wellness webinars."
  },
  "ignite-academics": {
    title: "Ignite (Academics)",
    emoji: "⚡",
    banner: "https://dishaforindia.org/wp-content/uploads/2021/08/faq-box-1-1.jpg",
    subtitle: "Empowering Educators and Sparking Curiosity in Students",
    philosophy: "Transformation in education starts with the teacher. Ignite focuses on bringing modern active learning pedagogical strategies and critical thinking skills into classroom structures.",
    programs: [
      { name: "Teacher Training Academy", desc: "Workshops teaching interactive, activity-based pedagogies and emotional quotient management in education." },
      { name: "Student Innovation Incubator", desc: "Supporting science fairs, logic clubs, and coding workshops in schools to stimulate scientific inquiry." },
      { name: "Remedial Coaching Circles", desc: "After-school tutoring support focusing on foundational math, science, and english literacy for struggling kids." }
    ],
    metrics: [
      { label: "Schools Enrolled", value: "500+" },
      { label: "Educators Trained", value: "2,500+" },
      { label: "Student Scholarships", value: "350+" }
    ],
    volunteerRole: "School teachers, academic mentors, and subject matter experts can help design learning curriculums or tutor students directly."
  },
  "entrepreneurship": {
    title: "Entrepreneurship Development",
    emoji: "💼",
    banner: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-1-1.jpg",
    subtitle: "Incubating Startups and Creating a Self-Reliant Nation",
    philosophy: "We strive to shift the youth mindset from seeking jobs to creating opportunities. Through mentorship and skill development, we empower young founders to build scalable, sustainable businesses.",
    programs: [
      { name: "Disha Pitch Fest", desc: "A platform for young founders to pitch ideas to early-stage angel investors and incubation professionals." },
      { name: "Vocational Soft Skills", desc: "Intensive training in sales pitch creation, professional writing, negotiation, and corporate communications." },
      { name: "Business Model Bootcamp", desc: "Step-by-step coaching on financial planning, market research, product-market fit, and tax registration." }
    ],
    metrics: [
      { label: "Startups Launched", value: "45+" },
      { label: "Youth Skilled", value: "100,000+" },
      { label: "Capital Raised (Mock)", value: "₹2.5 Cr+" }
    ],
    volunteerRole: "Entrepreneurs, industry mentors, tax experts, and software developers can guide youth or host webinars on scaling startups."
  },
  "financial-literacy": {
    title: "Financial Literacy",
    emoji: "🪙",
    banner: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-1.jpg",
    subtitle: "Empowering Households with Financial Wisdom",
    philosophy: "True freedom comes from financial self-reliance. We teach families the fundamentals of savings, budgeting, avoiding predatory debt trap networks, and leveraging govt pension plans.",
    programs: [
      { name: "Rural Savings Campaigns", desc: "Helping self-help groups and rural women open bank accounts, setup micro-savings accounts, and secure insurance." },
      { name: "Youth Budgeting Workshops", desc: "Seminars on interest accumulation, mutual funds, personal taxation, and banking safety." },
      { name: "Pension Scheme Registration", desc: "Assisting elderly and agricultural laborers to enroll in state pension and health insurance schemes." }
    ],
    metrics: [
      { label: "Accounts Activated", value: "5,000+" },
      { label: "Families Guided", value: "12,000+" },
      { label: "Micro-loans Assisted", value: "400+" }
    ],
    volunteerRole: "Bank professionals, chartered accountants, and finance graduates can host workshops or build simplified guides."
  },
  "clean-green": {
    title: "Clean & Green India",
    emoji: "🌱",
    banner: "https://dishaforindia.org/wp-content/uploads/2021/08/slider-2-3.jpg",
    subtitle: "Inspiring Ecological Accountability in Communities",
    philosophy: "Protecting the ecosystem is not an option; it is our duty to the future. Clean & Green drives grassroot actions for tree plantation, solar power adoption, and green energy utilization.",
    programs: [
      { name: "Native Tree Plantation Drives", desc: "Reforestation efforts in barren public parks and urban belts using local, hardy species." },
      { name: "Zero-Waste Training camps", desc: "Teaching neighborhoods wet/dry garbage segregation, home composting methods, and plastic recycling." },
      { name: "Solar Panel Promotion", desc: "Educating housing societies and rural micro-enterprises on off-grid solar installation schemes." }
    ],
    metrics: [
      { label: "Trees Planted", value: "25,000+" },
      { label: "Cleanups Conducted", value: "180+" },
      { label: "Solar Installs Supported", value: "85+" }
    ],
    volunteerRole: "Ecologists, environmental activists, solar enthusiasts, and community organizers can manage local plantation drives."
  }
};

// Generates static params for compilation
export function generateStaticParams() {
  return [
    { slug: "emotional-wellness" },
    { slug: "ignite-academics" },
    { slug: "entrepreneurship" },
    { slug: "financial-literacy" },
    { slug: "clean-green" }
  ];
}

export default async function InitiativeDetailPage({ params }) {
  const { slug } = await params;
  let data = null;

  try {
    if (supabase) {
      const { data: initiative, error: initErr } = await supabase
        .from("initiatives")
        .select("id, title, emoji, banner, subtitle, philosophy, volunteer_role")
        .eq("slug", slug)
        .maybeSingle();

      if (initiative && !initErr) {
        const { data: programs } = await supabase
          .from("initiative_programs")
          .select("name, desc")
          .eq("initiative_id", initiative.id);

        const { data: metrics } = await supabase
          .from("initiative_metrics")
          .select("label, value")
          .eq("initiative_id", initiative.id);

        data = {
          title: initiative.title,
          emoji: initiative.emoji,
          banner: initiative.banner,
          subtitle: initiative.subtitle,
          philosophy: initiative.philosophy,
          volunteerRole: initiative.volunteer_role,
          programs: programs || [],
          metrics: metrics || [],
        };
      }
    }
  } catch (err) {
    console.error("Error querying initiative details from Supabase:", err);
  }

  // Fallback to local configuration
  if (!data) {
    data = SERVICE_DETAILS[slug];
  }

  if (!data) {
    return (
      <main style={{ paddingTop: "150px", paddingBottom: "100px", textAlign: "center" }}>
        <div className="container">
          <h2>Initiative Not Found</h2>
          <Link href="/initiatives" className="btn-primary mt-3">Back to Initiatives</Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: "120px", paddingBottom: "80px" }}>
      <div className="container" style={{ maxWidth: "800px" }}>
        
        {/* Banner */}
        <div style={{ position: "relative", height: "280px", borderRadius: "24px", overflow: "hidden", marginBottom: "40px" }}>
          <div 
            style={{ 
              backgroundImage: `linear-gradient(180deg, rgba(8,13,26,0.2) 0%, rgba(8,13,26,0.9) 100%), url(${data.banner})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              width: "100%",
              height: "100%"
            }}
          />
          <div style={{ position: "absolute", bottom: "30px", left: "40px" }}>
            <span style={{ fontSize: "3rem", display: "block", marginBottom: "10px" }}>{data.emoji}</span>
            <h1 className="gradient-text" style={{ fontSize: "2.4rem", fontWeight: "800", textShadow: "0 2px 8px rgba(0,0,0,0.6)", margin: "0" }}>{data.title}</h1>
          </div>
        </div>

        {/* Content */}
        <div className="glass-panel" style={{ padding: "40px", borderRadius: "24px" }}>
          <p className="modal-subtitle-main" style={{ textAlign: "left", fontSize: "1.2rem", marginBottom: "20px", color: "var(--accent-gold)" }}>
            {data.subtitle}
          </p>
          
          <p style={{ color: "var(--text-secondary)", lineHeight: "1.7", marginBottom: "30px", fontSize: "1.05rem" }}>
            {data.philosophy}
          </p>

          <div className="modal-header-divider"></div>

          {/* Core Programs list */}
          <div style={{ marginBottom: "35px" }}>
            <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span className="tab-card-accent-line" style={{ height: "18px" }}></span>
              Key Programs &amp; Interventions
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              {data.programs.map((prog, idx) => (
                <div key={idx} style={{ background: "rgba(255, 255, 255, 0.02)", border: "1px solid var(--border-color)", padding: "20px", borderRadius: "16px" }}>
                  <h4 style={{ fontWeight: "700", color: "#fff", marginBottom: "8px", fontSize: "1.1rem" }}>{prog.name}</h4>
                  <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", lineHeight: "1.5", margin: "0" }}>{prog.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights Metrics Grid */}
          <div style={{ marginBottom: "35px" }}>
            <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span className="tab-card-accent-line" style={{ height: "18px" }}></span>
              Social Impact Achievements
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "20px" }}>
              {data.metrics.map((met, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: "20px", textAlign: "center", borderRadius: "16px", background: "rgba(255,255,255,0.02)" }}>
                  <span className="gradient-text" style={{ fontSize: "2rem", fontWeight: "800", display: "block", marginBottom: "5px" }}>{met.value}</span>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: "600" }}>{met.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Volunteer Connection Callout */}
          <div className="live-impact-estimator-box" style={{ background: "rgba(255, 94, 54, 0.05)", border: "1px dashed rgba(255, 94, 54, 0.3)", margin: "30px 0 0" }}>
            <div className="estimator-header">
              <span className="estimator-emoji">🤝</span>
              <h4 style={{ color: "var(--accent-orange)" }}>How You Can Help</h4>
            </div>
            <p className="estimator-description" style={{ fontSize: "0.95rem", color: "var(--text-primary)", marginBottom: "20px", lineHeight: "1.5" }}>
              {data.volunteerRole}
            </p>
            <div style={{ display: "flex", gap: "15px" }}>
              <Link href="/volunteer" className="btn-primary">
                Sign Up to Volunteer
              </Link>
              <Link href="/donate" className="btn-secondary" style={{ border: "2px solid var(--text-primary)" }}>
                Support Financially
              </Link>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
