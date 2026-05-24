"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const ROLES = ["YouTuber", "Rapper", "Boxer", "Entrepreneur", "Judge", "Co-Founder"];
const BADGES = ["🎮 Gaming", "🎤 Music", "🥊 Boxing", "💧 Prime", "👥 Sidemen", "📺 TV Judge"];

function useTypewriter(words: string[], speed = 90, pause = 1600) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < word.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === word.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    }

    setDisplay(word.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

export default function Hero() {
  const particlesRef = useRef<HTMLDivElement>(null);
  const role = useTypewriter(ROLES);

  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;
    for (let i = 0; i < 80; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "%";
      p.style.top = 100 + Math.random() * 20 + "%";
      p.style.animationDelay = Math.random() * 8 + "s";
      p.style.animationDuration = 6 + Math.random() * 8 + "s";
      const size = Math.random() * 3 + 1.5;
      p.style.width = p.style.height = size + "px";
      if (Math.random() > 0.7) {
        p.style.background = "hsl(42, 100%, 65%)";
      }
      container.appendChild(p);
    }
  }, []);

  return (
    <section id="hero" className="hero">
      <div className="hero-bg-particles" ref={particlesRef} />
      <div className="hero-scanlines" />

      {/* Content */}
      <div className="hero-content">
        <div className="hero-tag">
          Born June 19, 1993 · London, UK
        </div>

        <h1 className="hero-title">
          <span className="glitch" data-text="KSI">KSI</span>
        </h1>

        <div className="hero-roles-typewriter">
          The&nbsp;
          <span className="typewriter-role">{role}</span>
          <span className="typewriter-cursor" />
        </div>

        <p className="hero-subtitle">
          Olajide Olayinka Williams &quot;JJ&quot; Olatunji
        </p>

        <div className="hero-badges">
          {BADGES.map((b) => (
            <span key={b} className="badge">{b}</span>
          ))}
        </div>

        <div className="hero-cta">
          <a href="#about" className="btn-primary">Explore KSI</a>
          <a href="#music" className="btn-ghost">Latest Music</a>
        </div>
      </div>

      {/* Image */}
      <div className="hero-image-wrap">
        <div className="hero-orbit">
          <div className="hero-orbit-dot" />
        </div>
        <div className="hero-orbit-2">
          <div className="hero-orbit-dot-2" />
        </div>
        <div className="hero-glow-ring" />
        <div className="hero-glow-ring-2" />
        <Image
          src="/ksi_hero.png"
          alt="KSI – Rapper, Boxer and YouTuber"
          width={560}
          height={560}
          className="hero-img"
          priority
        />
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-mouse">
          <div className="scroll-mouse-dot" />
        </div>
      </div>
    </section>
  );
}
