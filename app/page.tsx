"use client";
import { useEffect, useRef, useState } from "react";
import { useSolar, TOPICS, type Topic } from "@/app/SolarContext";
import type { HoveredPlanet } from "@/app/SolarCanvas";

// ─── Custom Cursor ────────────────────────────────────────────────────────────
function CustomCursor({ isHovering }: { isHovering: boolean }) {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + "px";
        dotRef.current.style.top  = e.clientY + "px";
      }
      if (ringRef.current) {
        ringRef.current.style.left = e.clientX + "px";
        ringRef.current.style.top  = e.clientY + "px";
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div ref={dotRef}  className={`cursor-dot  ${isHovering ? "hovering" : ""}`} />
      <div ref={ringRef} className={`cursor-ring ${isHovering ? "hovering" : ""}`} />
    </>
  );
}

// ─── Homepage ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const { heroVisible, setActiveTopic } = useSolar();
  const [loading,  setLoading]  = useState(true);
  const [hovered,  setHovered]  = useState<HoveredPlanet>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onHover = (e: Event) => setHovered((e as CustomEvent).detail);
    window.addEventListener("planet-hover", onHover);
    return () => window.removeEventListener("planet-hover", onHover);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="ib-root">
      <div className="vignette" />

      {/* Cursor — always rendered at root, never inside hero-fade */}
      <CustomCursor isHovering={!!hovered} />

      {/* Tooltip — only visible during orbit mode (heroVisible) */}
      {hovered && heroVisible && (
        <div
          className="tooltip"
          style={{
            left: mousePos.x + 20,
            top:  mousePos.y - 20,
            borderColor: hovered.topic.color + "40",
          }}
        >
          <div className="tooltip-label" style={{ color: hovered.topic.color }}>
            IB Physics — Topic
          </div>
          <div className="tooltip-name">{hovered.topic.name}</div>
          <div className="tooltip-sub">{hovered.topic.sub}</div>
        </div>
      )}

      {/*
        hero-layer: always pointer-events: none (set in CSS).
        hero-fade--in:  pointer-events: auto  → entire block is interactive.
        hero-fade--out: pointer-events: none  → entire block is dead, nothing inside
                        can receive clicks — no child has pointer-events: auto in CSS.
      */}
      <div className={`hero-layer hero-fade ${heroVisible ? "hero-fade--in" : "hero-fade--out"}`}>
        <nav className="nav">
          <div className="nav-logo">IB<span> Physics</span></div>
          <ul className="nav-links">
            {["Topics", "Practicals", "About"].map(l => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
          <button className="btn-outline">Start Learning</button>
        </nav>

        <div className="hero-text">
          <div className="hero-eyebrow">
            <div className="eyebrow-line" />
            IB Diploma Programme
          </div>
          <h1 className="hero-heading">
            The universe<br />is your <span className="hero-gradient">textbook</span>
          </h1>
          <p className="hero-body">
            Navigate the cosmos to explore every IB Physics topic. Each planet holds a world of
            knowledge — from Newtonian mechanics to quantum phenomena.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Explore Topics</button>
            <button className="btn-ghost">Watch demo →</button>
          </div>
        </div>

        <div className="legend">
          {TOPICS.map(t => (
            <div key={t.name} className="legend-item" onClick={() => setActiveTopic(t as Topic)}>
              <div className="legend-dot" style={{ background: t.color }} />
              {t.name}
            </div>
          ))}
        </div>
      </div>

      {/* Loading screen */}
      <div className={`loading-screen ${loading ? "visible" : ""}`}>
        <div className="loading-label">Initialising universe</div>
        <div className="loading-bar-track">
          <div className="loading-bar-fill" />
        </div>
      </div>
    </div>
  );
}