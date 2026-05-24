"use client";
import { useEffect, useState } from "react";

export default function Loader() {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setTimeout(() => setHidden(true), 2000);
    return () => clearTimeout(t);
  }, []);

  if (!mounted) return null;

  return (
    <div className={`loader${hidden ? " hidden" : ""}`}>
      <div className="loader-logo">KSI</div>
      <div className="loader-bar-wrap">
        <div className="loader-bar" />
      </div>
      <p className="loader-text">Loading the Empire...</p>
    </div>
  );
}
