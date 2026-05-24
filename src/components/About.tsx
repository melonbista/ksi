"use client";
import { useEffect, useRef } from "react";
import { timelineData } from "@/data/ksi";

const cards = [
  {
    icon: "🌍",
    title: "Early Life",
    body: "Born in London, raised in Watford. KSI attended Berkhamsted School and discovered his passion for gaming early — a spark that would launch a digital empire watched by hundreds of millions.",
  },
  {
    icon: "📹",
    title: "YouTube Origins",
    body: "Started posting FIFA commentary in 2009. Over time, KSI evolved into vlogs, challenges, and comedy, co-founding the Sidemen and becoming one of the UK's most iconic digital creators.",
  },
  {
    icon: "📺",
    title: "Britain's Got Talent",
    body: "In 2025, KSI expanded his reach by joining as a judge on Britain's Got Talent — the UK's biggest talent show — cementing his status as a mainstream British entertainment powerhouse.",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    sectionRef.current?.querySelectorAll(".animate-in, .animate-left, .animate-scale").forEach((el) =>
      observer.observe(el)
    );
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="section about-section" ref={sectionRef}>
      <div className="section-inner">
        <div className="section-label animate-in">Who is</div>
        <h2 className="section-title animate-in">
          The <span className="gradient-text">Legend</span>
        </h2>

        <div className="about-grid">
          {cards.map((c, i) => (
            <div
              key={i}
              className="about-card glass-card animate-in"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="about-icon-wrap">{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="timeline">
          <h3 className="timeline-title animate-in">
            Career <span className="gradient-text">Timeline</span>
          </h3>
          <div className="timeline-items">
            <div className="timeline-line" />
            {timelineData.map((item, i) => (
              <div
                key={i}
                className="timeline-item animate-in"
                style={{ transitionDelay: `${i * 0.07}s` }}
              >
                <div className="timeline-dot" />
                <div className="tl-year">{item.year}</div>
                <div className="tl-content">
                  <strong>{item.title}</strong>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
