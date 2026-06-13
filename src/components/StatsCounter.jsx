"use client";

import { useEffect, useState, useRef } from "react";

const STATS = [
  { label: "Healthcare Support", target: 10000, suffix: "+" },
  { label: "Schools Covered", target: 500, suffix: "+" },
  { label: "People Trained", target: 100000, suffix: "+" },
  { label: "Financial Literacy", target: 5000, suffix: "+" },
  { label: "Development Programs", target: 5000, suffix: "+" },
];

function SingleCounter({ target, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasStarted.current) {
          hasStarted.current = true;
          let startTime = null;

          const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * target));
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, [target, duration]);

  return (
    <span ref={elementRef} className="stat-number">
      {count.toLocaleString()}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((stat, index) => (
            <div key={index} className="stat-card glass-panel animate-slide">
              <div className="stat-number-box">
                <SingleCounter target={stat.target} />
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <div className="stat-bar" style={{ animationDelay: `${index * 0.1}s` }}></div>
              <p className="stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
