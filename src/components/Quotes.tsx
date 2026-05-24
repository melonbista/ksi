"use client";
import { useEffect, useRef } from "react";
import { quotes } from "@/data/ksi";

export default function Quotes() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".animate-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Double quotes for infinite loop illusion
  const allQuotes = [...quotes, ...quotes];

  return (
    <section id="quotes" className="section quotes-section" ref={sectionRef}>
      <div className="section-inner" style={{ paddingLeft: 0, paddingRight: 0, maxWidth: "100%" }}>
        <div style={{ padding: "0 32px", maxWidth: 1200, margin: "0 auto" }}>
          <div className="section-label animate-in">Words</div>
          <h2 className="section-title animate-in" style={{ marginBottom: 48 }}>
            In His Own <span className="gradient-text">Words</span>
          </h2>
        </div>

        <div style={{ overflow: "hidden", width: "100%", maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)" }}>
          <div className="quotes-track">
            {allQuotes.map((q, i) => (
              <div key={i} className="quote-card glass-card">
                <p className="quote-text">{q.text}</p>
                <div className="quote-source">— {q.source}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
