"use client";
import { useEffect, useRef } from "react";
import { stats, socials } from "@/data/ksi";

const CONFETTI_COLORS = [
  "#a855f7", "#d8b4fe", "#fbbf24", "#fde68a",
  "#f472b6", "#60a5fa", "#34d399", "#fff",
];

function spawnConfetti(x: number, y: number) {
  for (let i = 0; i < 24; i++) {
    const el = document.createElement("div");
    el.className = "confetti-piece";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    el.style.transform = `translate(${(Math.random() - 0.5) * 120}px, ${-Math.random() * 80}px)`;
    el.style.animationDuration = 0.8 + Math.random() * 0.5 + "s";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1400);
  }
}

function useCountUp(ref: React.RefObject<HTMLElement | null>, target: number) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const duration = 2000;
        const start = performance.now();
        const isDecimal = target % 1 !== 0;
        const animate = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 4);
          const val = eased * target;
          el.textContent = isDecimal ? val.toFixed(1) : Math.round(val).toString();
          if (t < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, target]);
}

function StatCard({
  value, suffix, label, icon, index,
}: {
  value: number;
  suffix: string;
  label: string;
  icon: string;
  index: number;
}) {
  const numRef = useRef<HTMLSpanElement>(null);
  useCountUp(numRef as React.RefObject<HTMLElement>, value);

  const handleClick = (e: React.MouseEvent) => {
    const card = e.currentTarget as HTMLElement;
    card.classList.remove("clicked");
    void card.offsetWidth;
    card.classList.add("clicked");
    spawnConfetti(e.clientX, e.clientY);
    setTimeout(() => card.classList.remove("clicked"), 500);
  };

  return (
    <div
      className="stat-card animate-in"
      style={{ transitionDelay: `${index * 0.09}s` }}
      onClick={handleClick}
    >
      <div className="stat-icon">{icon}</div>
      <div className="stat-number-wrap">
        <span ref={numRef} className="stat-number">0</span>
        <span className="stat-suffix">{suffix}</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function Stats() {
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
    <section id="stats" className="section stats-section" ref={sectionRef}>
      <div className="section-inner">
        <div className="section-label animate-in">By The Numbers</div>
        <h2 className="section-title animate-in">
          The <span className="gradient-text">Impact</span>
        </h2>
        <p className="animate-in" style={{ color: "var(--text-muted)", fontSize: "0.9rem", marginTop: -40, marginBottom: 48, letterSpacing: 1 }}>
          💡 Click any stat for a celebration
        </p>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <StatCard
              key={i}
              value={s.value}
              suffix={s.suffix}
              label={s.label}
              icon={s.icon}
              index={i}
            />
          ))}
        </div>

        {/* Socials */}
        <div className="social-links animate-in">
          <h3 className="social-links-title">
            Follow <span className="gradient-text">KSI</span>
          </h3>
          <div className="social-grid">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-card social-${s.id}`}
                aria-label={`KSI ${s.label}`}
              >
                <div className="social-icon">{s.icon}</div>
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
