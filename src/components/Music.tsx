"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { albums, singles, collabs } from "@/data/ksi";

export default function Music() {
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
    <section id="music" className="section music-section" ref={sectionRef}>
      <div className="music-bg-img">
        <Image src="/ksi_stage.png" alt="KSI on Stage" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div className="music-overlay" />
      </div>

      <div className="section-inner">
        <div className="section-label animate-in">Discography</div>
        <h2 className="section-title animate-in">
          The <span className="gradient-text">Music</span>
        </h2>

        {/* Albums */}
        <div className="albums-grid">
          {albums.map((a, i) => (
            <div
              key={i}
              className={`album-card animate-in${a.featured ? " featured" : ""}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="album-art-block">
                <div className="album-vinyl">{a.icon}</div>
                <div className="album-year">{a.year}</div>
              </div>
              <div className="album-info">
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <div className={`album-badge${a.featured ? " gold" : ""}`}>{a.badge}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Singles */}
        <h3 className="singles-title animate-in">
          Notable <span className="gradient-text">Singles</span>
        </h3>
        <div className="singles-grid">
          {singles.map((s, i) => (
            <div
              key={i}
              className="single-card animate-in"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              <div className="single-num">{s.num}</div>
              <div className="single-info">
                <strong>{s.title}</strong>
                <span>{s.info}</span>
              </div>
              <div className="single-play">▶</div>
            </div>
          ))}
        </div>

        {/* Collabs */}
        <div className="collabs-section animate-in">
          <h4>Collaborated With</h4>
          <div className="collab-tags">
            {collabs.map((c) => (
              <span key={c} className="collab-tag">{c}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
