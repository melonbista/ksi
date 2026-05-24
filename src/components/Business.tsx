"use client";
import { useEffect, useRef } from "react";
import { businesses } from "@/data/ksi";

export default function Business() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".animate-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="business" className="section business-section" ref={sectionRef}>
      <div className="section-inner">
        <div className="section-label animate-in">Entrepreneur</div>
        <h2 className="section-title animate-in">
          The <span className="gradient-text">Empire</span>
        </h2>
        <div className="business-grid">
          {businesses.map((b, i) => (
            <div
              key={i}
              className="biz-card animate-in"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="biz-icon-wrap">{b.icon}</div>
              <h3>{b.name}</h3>
              <p>{b.desc}</p>
              <div className="biz-tag">{b.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
