"use client";
import { useEffect, useRef } from "react";
import { ytMilestones } from "@/data/ksi";

const YT_CHANNEL = "https://www.youtube.com/@KSI";

const CHANNEL_HIGHLIGHTS = [
  {
    icon: "🎮",
    title: "Gaming Origins",
    desc: "Started with FIFA commentary in 2009. Built the foundation of a digital empire from his bedroom.",
    link: YT_CHANNEL,
  },
  {
    icon: "😂",
    title: "Comedy & Challenges",
    desc: "Reaction videos, challenges, and sketches that grew his audience into the tens of millions.",
    link: YT_CHANNEL,
  },
  {
    icon: "🥊",
    title: "Boxing Vlogs",
    desc: "Behind-the-scenes training camps, fight-week content, and post-fight reactions with millions of views.",
    link: YT_CHANNEL,
  },
  {
    icon: "🎤",
    title: "Music Videos",
    desc: "Official music videos including Thick of It, Holiday, and All Over the Place attracting global streams.",
    link: YT_CHANNEL,
  },
];

export default function YouTube() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.08 }
    );
    sectionRef.current
      ?.querySelectorAll(".animate-in, .animate-scale")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="youtube" className="section youtube-section" ref={sectionRef}>
      <div className="section-inner">
        <div className="section-label animate-in">Creator</div>
        <h2 className="section-title animate-in">
          The <span className="gradient-text">Channel</span>
        </h2>

        {/* Big Subscriber Count */}
        <div className="yt-main-stat animate-scale">
          <div className="yt-subs">40M+</div>
          <div className="yt-subs-label">YouTube Subscribers · Main Channel</div>
          <a
            href={YT_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            className="yt-subscribe-btn"
          >
            ▶ Visit Channel
          </a>
        </div>

        {/* Content categories */}
        <div className="yt-highlights-grid">
          {CHANNEL_HIGHLIGHTS.map((h, i) => (
            <a
              key={i}
              href={h.link}
              target="_blank"
              rel="noopener noreferrer"
              className="yt-highlight-card animate-in"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="yt-highlight-icon">{h.icon}</div>
              <div className="yt-highlight-info">
                <h4>{h.title}</h4>
                <p>{h.desc}</p>
              </div>
              <div className="yt-ext-arrow">↗</div>
            </a>
          ))}
        </div>

        {/* Milestones */}
        <div className="yt-milestones">
          {ytMilestones.map((m, i) => (
            <div
              key={i}
              className="yt-milestone animate-in"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="yt-milestone-icon">{m.icon}</div>
              <div className="yt-milestone-val">{m.val}</div>
              <div className="yt-milestone-label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
