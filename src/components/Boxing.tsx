"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { fights } from "@/data/ksi";

const wins = fights.filter((f) => f.type === "win").length;
const draws = fights.filter((f) => f.type === "draw").length;
const losses = fights.filter((f) => f.type === "loss").length;

export default function Boxing() {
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
    <section id="boxing" className="section boxing-section" ref={sectionRef}>
      <div className="boxing-bg">
        <Image src="/ksi_boxing.png" alt="KSI Boxing" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div className="boxing-overlay" />
      </div>

      <div className="section-inner">
        <div className="section-label animate-in">In The Ring</div>
        <h2 className="section-title animate-in">
          The <span className="gradient-text">Fighter</span>
        </h2>

        {/* Record */}
        <div className="boxing-record animate-in">
          <div className="record-stat wins">
            <div className="record-num">{wins}</div>
            <div className="record-label">Wins</div>
          </div>
          <div className="record-stat draws">
            <div className="record-num">{draws}</div>
            <div className="record-label">Draws</div>
          </div>
          <div className="record-stat losses">
            <div className="record-num">{losses}</div>
            <div className="record-label">Losses</div>
          </div>
          <div className="record-stat" style={{ flex: 2 }}>
            <div className="record-num" style={{ fontSize: "1.4rem", fontFamily: "Outfit, sans-serif", fontWeight: 600, color: "var(--text-muted)", lineHeight: 1.5 }}>
              KSI sparked a global influencer boxing revolution — turning YouTube beef into sold-out arenas and millions of PPV buys.
            </div>
          </div>
        </div>

        {/* Fight Cards */}
        <div className="fights-grid">
          {fights.map((f, i) => (
            <div
              key={i}
              className={`fight-card animate-in${f.featured ? " featured-fight" : ""}`}
              style={{ transitionDelay: `${i * 0.07}s` }}
            >
              <div className="fight-year">{f.year}</div>
              <div className="fight-vs">{f.vs}</div>
              <div className={`fight-result ${f.type}`}>{f.result}</div>
              <div className="fight-note">{f.note}</div>
            </div>
          ))}
        </div>

        {/* Misfits Banner */}
        <div className="misfits-banner animate-in">
          <div className="misfits-icon">🥊</div>
          <div>
            <h3>Misfits Boxing</h3>
            <p>
              KSI is a co-founder of Misfits Boxing — the leading influencer boxing promotion that
              has redefined combat sports for a new generation. Events are watched by millions globally.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
