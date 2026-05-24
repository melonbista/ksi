"use client";
import { useEffect, useRef, useState } from "react";

const TICKER_ITEMS = [
  "🔥 KSI — 40M+ YouTube Subscribers",
  "🥊 Professional Boxer — 7 Fights",
  "🎵 All Over the Place — UK #1 Album",
  "💧 Prime Hydration — $1.2B in Sales",
  "🏆 Britain's Got Talent Judge 2025",
  "🎤 Thick of It — UK #6 feat. Trippie Redd",
  "👥 Co-Founder of the Sidemen",
  "🥊 Misfits Boxing Co-Founder",
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      if (navRef.current) {
        navRef.current.classList.toggle("scrolled", window.scrollY > 60);
      }
      // Track active section
      const sections = ["hero", "about", "music", "youtube", "boxing", "business", "stats"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleToggle = () => {
    setMenuOpen((v) => !v);
  };

  const closeMenu = () => setMenuOpen(false);

  const tickerDouble = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      {/* Ticker */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          {tickerDouble.map((item, i) => (
            <span key={i} className="ticker-item">{item}</span>
          ))}
        </div>
      </div>

      {/* Navbar */}
      <nav ref={navRef} className="navbar">
        <div className="nav-brand">
          <a href="#hero" className="brand-ksi">KSI</a>
        </div>
        <ul className={`nav-links${menuOpen ? " open" : ""}`} id="nav-links">
          {["about", "music", "youtube", "boxing", "business", "stats"].map((s) => (
            <li key={s}>
              <a
                href={`#${s}`}
                className={`nav-link${active === s ? " active" : ""}`}
                onClick={closeMenu}
              >
                {s === "youtube" ? "YouTube" : s.charAt(0).toUpperCase() + s.slice(1)}
              </a>
            </li>
          ))}
          <li>
            <a href="https://www.youtube.com/@KSI" target="_blank" rel="noopener noreferrer" className="nav-cta" onClick={closeMenu}>
              Subscribe
            </a>
          </li>
        </ul>
        <button
          ref={toggleRef}
          className={`menu-toggle${menuOpen ? " open" : ""}`}
          onClick={handleToggle}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>
    </>
  );
}
